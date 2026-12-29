# 07 — The word "Archie" is banned in skills

**Epic:** flow-names-no-tracker
**Status:** done
**Label:** ready-for-agent
**Blocked by:** #1, #2, #4, #5, #6
**Builds:** Structure: the validator (the capitalised word "Archie" fails; the checks on Agents and on the MCP's tool names go); Structure (the manual's page on connecting a harness goes; the manual says once that another skill may keep the plan)
**Written with:** `/archie-writing-for-agents`, its `SKILL.md` and `SKILL-MECHANICS.md` read in full before the first edit, for every skill, reference and manual change in this Task. The report confirms it.

**Demoable outcome:** the validator fails when a skill names the app, and the docs describe the flow, the files and that another skill may keep the plan.

- [x] The validator fails on the word "Archie" in a skill's body, in its frontmatter and in a reference file, each shown on a deliberately broken copy that is not committed.
- [x] The names `/archie-*` and `.archie/`, and the installer display names, still pass.
- [x] No skill's markdown uses the word, and the lines that used it for the bundle still say what they meant.
- [x] No installer short description speaks of Agents or bindings.
- [x] The validator's checks on Agents and on MCP tool names are gone, and its comments describe only what it still checks.
- [x] The guide on connecting a harness is gone and nothing links to it.
- [x] The manual says in one place that another installed skill may keep the plan, and what decides it.
- [x] The README and the manual describe no Archie mode, and the bundle's name, prefix and folder are unchanged.
- [x] The skill validator passes.

## Proof

_Built on:_ 7a6ec57

- The validator fails on the word "Archie" in a skill's body, in its frontmatter and in a reference file, each shown on a deliberately broken copy that is not committed. — test: `APP_NAME` in `scripts/validate-skills.mjs`, run on three broken copies: the word in the body of `archie-tdd`, the frontmatter of `archie-research` and a reference file of `archie-pr`; each fails naming the file and line
- The names `/archie-*` and `.archie/`, and the installer display names, still pass. — test: a copy with `/archie-pr` and `.archie/3` added passes, and all eighteen display names carry the word and pass
- No skill's markdown uses the word, and the lines that used it for the bundle still say what they meant. — test: `scripts/validate-skills.mjs`, passing; the four lines that used it now say "the planning router", "`/archie-architect`'s planning phase", "this flow" and "an `archie-` skill"
- No installer short description speaks of Agents or bindings. — diff: all eighteen `short_description` lines read, none speaks of either · app: not driven, a Markdown bundle has no app
- The validator's checks on Agents and on MCP tool names are gone, and its comments describe only what it still checks. — diff: `AGENT_BAN` and `STALE_MCP_TOOL` are gone from `scripts/validate-skills.mjs` with their loops and comments · app: not driven, no app
- The guide on connecting a harness is gone and nothing links to it. — test: `scripts/validate-skills.mjs` fails a link to a missing file, passing with `manual/connecting.md` deleted
- The manual says in one place that another installed skill may keep the plan, and what decides it. — diff: `manual/structure.md`, the section `Where a plan is kept` · app: not driven, no app
- The README and the manual describe no Archie mode, and the bundle's name, prefix and folder are unchanged. — diff: a search of the README and the manual finds no mode, MCP or binding, and the title, `archie-` and `.archie/` are as before · app: not driven, no app
- The skill validator passes. — test: `node scripts/validate-skills.mjs`, ok
