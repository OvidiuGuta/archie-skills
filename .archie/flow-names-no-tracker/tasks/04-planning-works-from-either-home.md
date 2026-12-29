# 04 — Planning works from either home

**Epic:** flow-names-no-tracker
**Status:** done
**Label:** ready-for-agent
**Blocked by:** #3
**Builds:** Contract: what the steps say (the states said by `/archie-scope` and `/archie-to-tasks`, the wait between a split's children, the refusal of a waiting Epic)
**Written with:** `/archie-writing-for-agents`, its `SKILL.md` and `SKILL-MECHANICS.md` read in full before the first edit, for every skill, reference and manual change in this Task. The report confirms it.

**Demoable outcome:** the five planning skills read as one flow that works the same wherever the plan is kept.

- [x] `/archie-architect`, `/archie-scope`, `/archie-to-spec`, `/archie-design` and `/archie-to-tasks` carry no "In Archie" sentence and name no Status group, Type, Note, Asset or MCP operation.
- [x] `/archie-architect` picks the step from what the Epic holds, with one table for both homes, and refuses an Epic recorded as waiting on an unfinished sibling.
- [x] `/archie-scope` says that an Epic it specifies and every child of a split are in planning, that each child waits for the one before it, and that a split's parent is in progress.
- [x] `/archie-to-tasks` says each Task it creates and the sliced Epic are ready to build.
- [x] The Spec sections, the `## Decisions` heading and the undesigned marker are written the same way as before.
- [x] On files, nothing new is written to an Epic or a Task.
- [x] The manual pages of the five skills carry no "Archie mode" section and match what the skills now say.
- [x] The skill validator passes.

## Proof

_Built on:_ e6febec

- `/archie-architect`, `/archie-scope`, `/archie-to-spec`, `/archie-design` and `/archie-to-tasks` carry no "In Archie" sentence and name no Status group, Type, Note, Asset or MCP operation. — diff: a search of the five skill directories for each of those words finds only the `## Further Notes` heading of the Spec template · app: not driven, a Markdown bundle has no app
- `/archie-architect` picks the step from what the Epic holds, with one table for both homes, and refuses an Epic recorded as waiting on an unfinished sibling. — diff: `skills/archie-architect/SKILL.md:34-45`, one table read top row first, then the refusal · app: not driven, no app
- `/archie-scope` says that an Epic it specifies and every child of a split are in planning, that each child waits for the one before it, and that a split's parent is in progress. — diff: `skills/archie-scope/SKILL.md:173` for the specified Epic and `:179` for the children, their waits and the parent · app: not driven, no app
- `/archie-to-tasks` says each Task it creates and the sliced Epic are ready to build. — diff: `skills/archie-to-tasks/SKILL.md:99` for each Task and `:113` for the Epic · app: not driven, no app
- The Spec sections, the `## Decisions` heading and the undesigned marker are written the same way as before. — diff: none of the lines that write them changed: `skills/archie-scope/SKILL.md:35`, `skills/archie-to-spec/SKILL.md:46`, `skills/archie-to-spec/references/spec-template.md` · app: not driven, no app
- On files, nothing new is written to an Epic or a Task. — diff: `skills/archie-scope/SKILL.md:173,179`, `skills/archie-to-tasks/SKILL.md:99,113` and `epic-tree.md:64` each say a state is said and not written in files · app: not driven, no app
- The manual pages of the five skills carry no "Archie mode" section and match what the skills now say. — diff: the section is gone from the five pages, and line 3 of each says what its skill says · app: not driven, no app
- The skill validator passes. — test: `node scripts/validate-skills.mjs`, ok
