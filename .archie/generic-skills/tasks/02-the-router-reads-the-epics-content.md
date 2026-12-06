# 02 — The router reads the Epic's content

**Epic:** generic-skills
**Status:** done
**Label:** ready-for-agent
**Blocked by:** None — can start immediately
**Builds:** Structure (`/archie-architect` routes on the Epic's content through the files-mode table, children first, a blocked sibling refused, a skill past planning named)
**Written with:** `/archie-writing-for-agents`, its `SKILL.md` and `SKILL-MECHANICS.md` read in full before the first edit, for every skill, reference and manual change in this Task.

**Demoable outcome:** `/archie-architect` on an Archie Epic picks the planning step from what the Epic holds, whatever its Status says.

- [x] In Archie, `/archie-architect` reads the step off the Epic's body and children through the same table as files mode: no `## Decisions` routes to scope, decisions and no Spec to the Spec, an undesigned Spec to design, a designed Spec with no Tasks to slicing, Tasks to naming `/archie-implement`.
- [x] An Epic with child Epics gets its children's states named before anything else is read.
- [x] An Epic blocked by an unfinished sibling is refused, naming the sibling.
- [x] No sentence of the skill reads a Status or a `**Next:**` line to choose a step.
- [x] The user redirects the router by naming a step, in Archie as on files.
- [x] The `/archie-architect` manual page describes routing on content and names no `Next:` line.
- [x] The skill validator passes.

## Proof

_Built on:_ 013e681

- The step comes off the Epic's body and children through the files-mode table — diff: `skills/archie-architect/SKILL.md:45` reads the table (`:36-43`) through the mapping (`:22`), naming `## Decisions`, `## Spec`, `_Not yet designed._` and child Epics or Tasks · app: not driven, prose bundle with no app
- Child Epics are named before anything else — diff: `skills/archie-architect/SKILL.md:45`, with the table row at `:39` · app: not driven, prose bundle
- A blocked sibling is refused by name — diff: `skills/archie-architect/SKILL.md:45` · app: not driven, prose bundle
- No sentence reads a Status or a `Next:` line to choose a step — diff: `skills/archie-architect/SKILL.md:45` ("whatever its Status says"); the only Status sentence left is the pinned binding at `:24`, and `Next` survives only as the report's `_Next:_` at `:63` · app: not driven, prose bundle
- Redirect by naming a step, in Archie as on files — diff: `skills/archie-architect/SKILL.md:53` · app: not driven, prose bundle
- The manual page routes on content and names no `Next:` line — diff: `manual/skills/archie-architect.md:7` · app: not driven, prose bundle
- The validator passes — `node scripts/validate-skills.mjs` → ok
