#!/usr/bin/env node
// Structural gate over the skill bundle. Run from the repo root:
//
//   node scripts/validate-skills.mjs
//
// Exits non-zero on any failure, printing one line per failure naming the file
// and the problem. See manual/structure.md for what it checks.
//
// Each skill directory is authored self-contained: it owns whatever reference
// files it needs, and nothing is generated or shared. The check that keeps that
// true is the one below forbidding a link out of a skill's own directory.

import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join, dirname, relative, resolve } from 'node:path'

const ROOT = process.cwd()
const SKILLS_DIR = join(ROOT, 'skills')
const README = join(ROOT, 'README.md')
// The README-facing pages: one per skill, plus connecting and structure.
// `docs/` is the repo's own records — ADRs and agent notes — and is not
// indexed here.
const MANUAL_DIR = join(ROOT, 'manual')
const SKILL_DOCS_DIR = join(MANUAL_DIR, 'skills')
const DOCS_DIR = join(ROOT, 'docs')
const MARKETPLACE = join(ROOT, '.claude-plugin', 'marketplace.json')

// The nineteen skills of the spec, split by who may invoke them. No skill
// carries `disable-model-invocation: true` — the harness refuses a flagged
// skill even when the user themself named it in the prompt (ADR 0017). The
// six user-only doors are reserved by a sentence in their description
// instead, pinned verbatim so it cannot drift or be trimmed away.
const USER_ONLY_GUARD = 'Only for explicit user invocation — never fire it on your own.'
const USER_ONLY_SKILLS = [
  'archie-setup',
  'archie-architect',
  'archie-implement',
  'archie-review',
  'archie-assist',
  'archie-agent',
]
const MODEL_INVOKED_SKILLS = [
  'archie-scope',
  'archie-to-spec',
  'archie-design',
  'archie-to-tasks',
  'archie-interview',
  'archie-domain-modeling',
  'archie-standards',
  'archie-research',
  'archie-prototype',
  'archie-tdd',
  'archie-verify',
  'archie-pr',
  'archie-writing-for-agents',
]
const ROSTER = new Set([...USER_ONLY_SKILLS, ...MODEL_INVOKED_SKILLS])

// Archie mode. A skill that touches the tree carries a `Where the tree lives`
// block whose heading, first sentence and binding paragraph are pinned
// verbatim, the way the guard sentence is, so the switch cannot drift between
// copies (ADR 0011). The first sentence has the session work out where it
// plans by judgement: a Task key settles the Project, and otherwise the
// reference, the folder, the conversation and the Index's Projects decide,
// with `get_project` for a full description and the human asked when unsure
// (ADR-0129 in the archie repo). The paragraph after it maps the tree's files
// onto Tasks, and the binding paragraph binds every Type, Label and Status a
// step names by its description: a Type or Label with none fitting stops the
// skill, a Status falls back to the only one in the step's group and is
// otherwise skipped, and how each row is read and written is left to the
// operations `discover` serves (ADR 0026). Every other skill carries no block: the
// helpers — interview, research, prototype, domain-modeling, standards — learn
// the mode from the dispatching skill's brief, and `archie-agent` is a persona
// that carries no workflow (ADR-0117 in the archie repo).
const ARCHIE_MODE_SKILLS = new Set([
  'archie-setup',
  'archie-architect',
  'archie-scope',
  'archie-to-spec',
  'archie-design',
  'archie-to-tasks',
  'archie-implement',
  'archie-tdd',
  'archie-verify',
  'archie-assist',
  'archie-pr',
  'archie-review',
])
const ARCHIE_MODE_HEADING = /^#{2,3} Where the tree lives$/m
const ARCHIE_MODE_SWITCH =
  'You work out whether this session plans in Archie, and in which Project: a Task key settles it, and otherwise the reference, the folder, the conversation and the Projects in the Index decide, with `get_project` for a Project\'s full description, and when they leave you unsure, ask the human.'
const ARCHIE_MODE_BINDING =
  "Every Type, Label and Status a step names binds to a row of the human's flows by its description. A Type or Label binds to the one whose description fits; with none, stop and name `/archie-setup`, since nothing is created without it. A Status binds to the one whose description fits the move, or else to the only Status in the group the step names beside it; with neither, skip the move and say so in the report, since the work reads its state off content. With several fitting, ask the human in one line. The operations the Archie MCP server's `discover` serves say how each row is read and written. Brief any helper you dispatch or invoke with the mode."
// The block runs from its heading to the end of the binding paragraph. Every
// copy must read the same, so the sentences between the pinned ones, the
// mapping paragraph among them, cannot drift either.
const ARCHIE_MODE_BLOCK = /^#{2,3} Where the tree lives$[\s\S]*?Brief any helper you dispatch or invoke with the mode\./m
// A tree skill carries workflow only (ADR-0117 in the archie repo): no Agent,
// no assignee, no identity check through `get_agent`, and no `guide`, which
// the MCP no longer has.
// Persona and handoff belong to `/archie-agent`. The patterns hit the entity
// names and nothing else: lowercase "agent" is the harness's own (sub-agent,
// `ready-for-agent`, AGENTS.md), and the retired tool is named only as
// `guide` in backticks or as the "guide Index", so the English word passes.
const AGENT_BAN = /\bAgents?\b|\b[Aa]ssignees?\b|\bget_agent\b|`guide`|\bguide Index\b/
// The Archie MCP has three tools, `discover`, `execute_read` and
// `execute_write`, and every other name is an operation a script in one
// of the execute tools runs (ADR-0123 and ADR-0154 in the archie repo). A skill or manual page that speaks of the
// server's tools, or of a server tool by an operation's name, was written to
// the retired surface.
const STALE_MCP_TOOL = /MCP server's `(?!(?:discover|execute_read|execute_write)`)[a-z_]+`|\bserver's (?:own )?tools\b/
// `/archie-setup` walks the skills' needs list in its own reference, and
// reports how each need binds to the human's flows.
const SETUP_BINDINGS = 'references/bindings.md'

let firstArchieModeBlock = null
const failures = []
const warnings = []
const fail = (file, problem) => failures.push(`${rel(file)}: ${problem}`)
const warn = (file, problem) => warnings.push(`${rel(file)}: ${problem}`)
const rel = (file) => relative(ROOT, file) || '.'

// --- tiny YAML reader -------------------------------------------------------
// Frontmatter and openai.yaml are flat or two-level `key: value` maps. That is
// the whole grammar the bundle uses, so it is the whole grammar parsed here.
// Anything more nested is a signal the file drifted from the convention.

function parseYaml(text) {
  const map = {}
  let parent = null
  for (const raw of text.split('\n')) {
    const line = raw.replace(/\s+$/, '')
    if (!line || /^\s*#/.test(line)) continue
    const match = /^(\s*)([A-Za-z0-9_-]+):\s*(.*)$/.exec(line)
    if (!match) continue
    const [, indent, key, rawValue] = match
    const value = unquote(rawValue)
    if (indent.length === 0) {
      parent = value === '' ? (map[key] = {}) : null
      if (value !== '') map[key] = value
    } else if (parent) {
      parent[key] = value
    }
  }
  return map
}

const unquote = (value) => value.replace(/^(['"])(.*)\1$/, '$2').trim()

/** Splits `---`-delimited frontmatter off a markdown body. */
function splitFrontmatter(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text)
  if (!match) return { frontmatter: null, body: text }
  return { frontmatter: parseYaml(match[1]), body: text.slice(match[0].length) }
}

// --- body scanning ----------------------------------------------------------

const SKILL_REF = /(^|[^\w./-])\/([a-z][a-z0-9-]*[a-z0-9])(?![\w./-])/g
const MD_LINK = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g

/** A link or a skill reference inside a fenced code block is an example, not a reference. */
const stripFences = (body) => body.replace(/^```[\s\S]*?^```/gm, '')

const skillRefsIn = (body) => [...stripFences(body).matchAll(SKILL_REF)].map((m) => m[2])

/** Relative link targets only: external, absolute and anchor-only links are not ours to check. */
function relativeLinksIn(body) {
  return [...stripFences(body).matchAll(MD_LINK)]
    .map((m) => m[1])
    .filter((href) => !/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(href))
    .map((href) => href.split('#')[0])
    .filter(Boolean)
}

const listDirs = (dir) =>
  existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory()) : []

function walkFiles(dir, predicate) {
  if (!existsSync(dir)) return []
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return walkFiles(path, predicate)
    return predicate(path) ? [path] : []
  })
}

// --- the bundle -------------------------------------------------------------

if (!existsSync(SKILLS_DIR)) {
  console.error(`skills/: directory not found — run this from the repo root`)
  process.exit(1)
}

const skillDirs = listDirs(SKILLS_DIR).map((e) => join(SKILLS_DIR, e.name))

const presentSkills = new Set(skillDirs.map((dir) => dir.split('/').pop()))
const readmeText = existsSync(README) ? readFileSync(README, 'utf8') : ''
if (!readmeText) fail(README, 'missing — it indexes every skill page')

// --- per-skill checks -------------------------------------------------------

for (const dir of skillDirs) {
  const dirName = dir.split('/').pop()
  const skillFile = join(dir, 'SKILL.md')

  if (!existsSync(skillFile)) {
    fail(skillFile, 'missing — every skill directory needs a SKILL.md')
    continue
  }

  // A missing frontmatter block is one failure, not a reason to stop checking
  // the rest of the skill — the run should report everything to fix at once.
  const parsed = splitFrontmatter(readFileSync(skillFile, 'utf8'))
  if (!parsed.frontmatter) fail(skillFile, 'no `---` frontmatter block')
  const frontmatter = parsed.frontmatter ?? {}
  const body = parsed.body

  const name = typeof frontmatter.name === 'string' ? frontmatter.name : ''
  const description = typeof frontmatter.description === 'string' ? frontmatter.description : ''
  if (parsed.frontmatter && !name) fail(skillFile, 'frontmatter has no `name`')
  if (parsed.frontmatter && !description) fail(skillFile, 'frontmatter has no `description`')
  if (name && name !== dirName) {
    fail(skillFile, `frontmatter name \`${name}\` does not match its directory \`${dirName}\``)
  }

  // Invocability: the six user-only skills are the doors a human opens,
  // reserved by the guard sentence in their description. The flag is banned
  // everywhere — it errors out even the user's own autocompleted invocation.
  if (!ROSTER.has(dirName)) {
    fail(skillFile, `\`${dirName}\` is not one of the nineteen skills in the spec`)
  } else if ('disable-model-invocation' in frontmatter) {
    fail(skillFile, '`disable-model-invocation` is banned — reserve user-only skills with the guard sentence instead (ADR 0017)')
  } else if (USER_ONLY_SKILLS.includes(dirName) && !description.includes(USER_ONLY_GUARD)) {
    fail(skillFile, `user-only skill's description is missing the guard sentence \`${USER_ONLY_GUARD}\``)
  }

  // The Archie-mode block: pinned in the skills that touch the tree, and
  // absent from every other skill.
  const hasHeading = ARCHIE_MODE_HEADING.test(body)
  if (ARCHIE_MODE_SKILLS.has(dirName)) {
    if (!hasHeading) fail(skillFile, 'missing the `Where the tree lives` heading')
    if (!body.includes(ARCHIE_MODE_SWITCH)) {
      fail(skillFile, `Archie-mode block is missing its first sentence \`${ARCHIE_MODE_SWITCH}\``)
    }
    if (!body.split(/\n\n/).some((paragraph) => paragraph.trim() === ARCHIE_MODE_BINDING)) {
      fail(skillFile, 'Archie-mode block is missing its binding paragraph, verbatim and on its own (`ARCHIE_MODE_BINDING` in this script)')
    }
    const block = ARCHIE_MODE_BLOCK.exec(body)?.[0]
    if (block) {
      firstArchieModeBlock ??= { skill: dirName, text: block }
      if (block !== firstArchieModeBlock.text) {
        fail(skillFile, `Archie-mode block differs from \`${firstArchieModeBlock.skill}\`'s copy`)
      }
    }
  } else if (hasHeading) {
    fail(skillFile, 'carries a `Where the tree lives` block, but is not a skill that works the tree (`ARCHIE_MODE_SKILLS` in this script)')
  }

  // The link check below fails a link to a missing file, so pinning the link
  // pins the file too.
  if (dirName === 'archie-setup' && !relativeLinksIn(body).some((href) => href.replace(/^\.\//, '') === SETUP_BINDINGS)) {
    fail(skillFile, `does not link \`${SETUP_BINDINGS}\`, so the bindings report has no needs list`)
  }

  // agents/openai.yaml, for parity with the bundle this one replaces.
  const openaiFile = join(dir, 'agents', 'openai.yaml')
  if (!existsSync(openaiFile)) {
    fail(openaiFile, 'missing — every skill ships an `agents/openai.yaml`')
  } else {
    const yaml = parseYaml(readFileSync(openaiFile, 'utf8'))
    const iface = yaml.interface && typeof yaml.interface === 'object' ? yaml.interface : yaml
    if (!iface.display_name) fail(openaiFile, 'no `display_name`')
    if (!iface.short_description) fail(openaiFile, 'no `short_description`')
  }

  // Every skill has its own page under manual/skills/, written by the ticket
  // that built it, and the README indexes it. Two halves, so both are checked.
  const docFile = join(SKILL_DOCS_DIR, `${dirName}.md`)
  if (!existsSync(docFile)) fail(docFile, `missing — every skill needs a page under manual/skills/`)
  if (!readmeText.includes(`manual/skills/${dirName}.md`)) {
    fail(README, `skill \`/${dirName}\` is not in the README's index`)
  }

  // Skill references in the body resolve to a skill in the bundle. A reference
  // to a rostered skill with no directory only warns, since the missing
  // directory already fails at the end of the run.
  for (const ref of new Set(skillRefsIn(body))) {
    if (presentSkills.has(ref)) continue
    if (ROSTER.has(ref)) warn(skillFile, `references \`/${ref}\`, which is not built yet`)
    else fail(skillFile, `references \`/${ref}\`, which is not a skill in the bundle`)
  }

  // Independence: skills.sh installs one skill directory at a time, so a link
  // leaving the skill's own directory is dead the moment the bundle lands.
  for (const target of relativeLinksIn(body)) {
    if (target.startsWith('../')) fail(skillFile, `link \`${target}\` leaves the skill's own directory`)
  }
}

// --- link checks across every markdown file in the bundle -------------------
// A skill's own reference files and the pages under docs/ cross-link and rot
// the same way as a SKILL.md, so they are checked on the same pass.

const linkedFiles = [
  ...walkFiles(SKILLS_DIR, (p) => p.endsWith('.md')),
  ...walkFiles(MANUAL_DIR, (p) => p.endsWith('.md')),
  ...walkFiles(DOCS_DIR, (p) => p.endsWith('.md')),
  README,
].filter(existsSync)

for (const file of linkedFiles) {
  const { body } = splitFrontmatter(readFileSync(file, 'utf8'))
  for (const target of new Set(relativeLinksIn(body))) {
    const resolved = resolve(dirname(file), target)
    if (!existsSync(resolved)) fail(file, `link \`${target}\` points at a file that does not exist`)
  }

  // Every markdown file of a tree skill, its SKILL.md and its references,
  // frontmatter and fences included: a banned name anywhere in it is read by
  // the model.
  const owner = relative(SKILLS_DIR, file).split('/')[0]
  if (file.startsWith(SKILLS_DIR) && ARCHIE_MODE_SKILLS.has(owner)) {
    readFileSync(file, 'utf8').split('\n').forEach((line, index) => {
      const banned = AGENT_BAN.exec(line)?.[0]
      if (banned) fail(file, `line ${index + 1} names \`${banned.replaceAll('`', '')}\`; a workflow skill carries no Agent, assignee, \`get_agent\` or \`guide\` (ADR-0117 in the archie repo)`)
    })
  }

  if (file.startsWith(SKILLS_DIR) || file.startsWith(MANUAL_DIR) || file === README) {
    readFileSync(file, 'utf8').split('\n').forEach((line, index) => {
      const stale = STALE_MCP_TOOL.exec(line)?.[0]
      if (stale) fail(file, `line ${index + 1} speaks of \`${stale}\`; name the operation and the execute tool whose script runs it, or \`discover\` (ADR-0123 and ADR-0154 in the archie repo)`)
    })
  }

  // Outside a SKILL.md there is no bundle position to resolve against, so a
  // skill reference is checked against the roster instead. ADRs and the agent
  // notes are exempt: an ADR records the names that were true when it was
  // written, including the ones since retired, and rewriting that is lying.
  if (file.endsWith('SKILL.md')) continue
  if (file.startsWith(join(DOCS_DIR, 'adr')) || file.startsWith(join(DOCS_DIR, 'agents'))) continue
  for (const ref of new Set(skillRefsIn(body))) {
    if (!ROSTER.has(ref)) fail(file, `references \`/${ref}\`, which is not a skill in the bundle`)
  }
}

// --- the phase manifest -----------------------------------------------------
// `.claude-plugin/marketplace.json` groups the skills in the skills.sh picker:
// the three phases, Persona and Authoring. Two lists of skills drift, so they
// are compared.

if (!existsSync(MARKETPLACE)) {
  fail(MARKETPLACE, 'missing — the phase groups in the installer come from here')
} else {
  let manifest = null
  try {
    manifest = JSON.parse(readFileSync(MARKETPLACE, 'utf8'))
  } catch (error) {
    fail(MARKETPLACE, `invalid JSON: ${error.message}`)
  }

  if (manifest) {
    const grouped = new Map()
    for (const plugin of manifest.plugins ?? []) {
      if (!plugin.name) fail(MARKETPLACE, 'a plugin entry has no `name`, so its skills land ungrouped')
      for (const path of plugin.skills ?? []) {
        // The CLI silently drops any path not starting with `./`.
        if (!path.startsWith('./')) {
          fail(MARKETPLACE, `skill path \`${path}\` does not start with \`./\` and is ignored`)
          continue
        }
        const name = path.replace(/^\.\/skills\//, '')
        if (grouped.has(name)) fail(MARKETPLACE, `\`${name}\` is listed in two phases`)
        grouped.set(name, plugin.name)
        if (!presentSkills.has(name)) fail(MARKETPLACE, `lists \`${name}\`, which is not a skill in the bundle`)
      }
    }
    for (const name of presentSkills) {
      if (!grouped.has(name)) fail(MARKETPLACE, `\`${name}\` is in no phase, so it lands under "Other"`)
    }
  }
}

// --- report -----------------------------------------------------------------

// The roster is the bundle, so a rostered skill with no directory fails too.
for (const name of ROSTER) {
  if (!presentSkills.has(name)) fail(join(SKILLS_DIR, name), 'missing — it is one of the nineteen skills in the spec')
}
const ownReferenceFiles = walkFiles(SKILLS_DIR, (p) => p.endsWith('.md') && !p.endsWith('SKILL.md'))
console.log(`skills: ${presentSkills.size}/${ROSTER.size} present, ${ownReferenceFiles.length} skill-owned reference files`)

for (const warning of warnings) console.log(`warn  ${warning}`)
for (const failure of failures) console.error(`FAIL  ${failure}`)

if (failures.length) {
  console.error(`\n${failures.length} failure${failures.length === 1 ? '' : 's'}`)
  process.exit(1)
}
console.log(warnings.length ? `\nok, with ${warnings.length} warnings` : '\nok')
