# 07 — The word "Archie" is banned in skills

**Epic:** flow-names-no-tracker
**Status:** todo
**Label:** ready-for-agent
**Blocked by:** #1, #2, #4, #5, #6
**Builds:** Structure: the validator (the capitalised word "Archie" fails; the checks on Agents and on the MCP's tool names go); Structure (the manual's page on connecting a harness goes; the manual says once that another skill may keep the plan)
**Written with:** `/archie-writing-for-agents`, its `SKILL.md` and `SKILL-MECHANICS.md` read in full before the first edit, for every skill, reference and manual change in this Task. The report confirms it.

**Demoable outcome:** the validator fails when a skill names the app, and the docs describe the flow, the files and that another skill may keep the plan.

- [ ] The validator fails on the word "Archie" in a skill's body, in its frontmatter and in a reference file, each shown on a deliberately broken copy that is not committed.
- [ ] The names `/archie-*` and `.archie/`, and the installer display names, still pass.
- [ ] No skill's markdown uses the word, and the lines that used it for the bundle still say what they meant.
- [ ] No installer short description speaks of Agents or bindings.
- [ ] The validator's checks on Agents and on MCP tool names are gone, and its comments describe only what it still checks.
- [ ] The guide on connecting a harness is gone and nothing links to it.
- [ ] The manual says in one place that another installed skill may keep the plan, and what decides it.
- [ ] The README and the manual describe no Archie mode, and the bundle's name, prefix and folder are unchanged.
- [ ] The skill validator passes.
