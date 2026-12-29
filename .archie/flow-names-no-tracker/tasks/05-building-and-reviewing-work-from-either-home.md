# 05 — Building and reviewing work from either home

**Epic:** flow-names-no-tracker
**Status:** done
**Label:** ready-for-agent
**Blocked by:** #3
**Builds:** Contract: what the steps say (the states said by `/archie-implement`, `/archie-verify` and `/archie-assist`, the commit on a proof, the text handed to the review's sub-agents, the screenshot homes)
**Written with:** `/archie-writing-for-agents`, its `SKILL.md` and `SKILL-MECHANICS.md` read in full before the first edit, for every skill, reference and manual change in this Task. The report confirms it.

**Demoable outcome:** a Task or a leaf Epic can be built, verified, reviewed and put in a PR from the skills' own words, wherever the plan is kept.

- [x] `/archie-implement`, `/archie-tdd`, `/archie-verify`, `/archie-assist`, `/archie-pr` and `/archie-review` carry no "In Archie" sentence and name no Status group, Type, Note, Asset or MCP operation, their reference files included.
- [x] `/archie-implement` says when a Task is in progress, ready for review and done, and when the Epic is in progress and ready for review.
- [x] `/archie-verify` and `/archie-assist` say when their own Task is ready for review, and `/archie-assist` when it is in progress.
- [x] `/archie-implement` adds the commit to a Task's proof when the plan is kept outside the repo.
- [x] `/archie-review` hands its sub-agents the Spec and the Tasks as text when there is no file to point at.
- [x] `/archie-pr` names a home for screenshots with a plan in files, with a plan kept elsewhere, and on ad-hoc work.
- [x] On files, the `Status:` values written are the ones written today.
- [x] The manual pages of the six skills carry no "Archie mode" section and match what the skills now say.
- [x] The skill validator passes.

## Proof

_Built on:_ 5c84bba

- `/archie-implement`, `/archie-tdd`, `/archie-verify`, `/archie-assist`, `/archie-pr` and `/archie-review` carry no "In Archie" sentence and name no Status group, Type, Note, Asset or MCP operation, their reference files included. — diff: a search of the six skill directories for each of those words finds only the installer display names · app: not driven, a Markdown bundle has no app
- `/archie-implement` says when a Task is in progress, ready for review and done, and when the Epic is in progress and ready for review. — diff: `skills/archie-implement/SKILL.md:69,75,83,89` for the Task and `:69,83,95` for the Epic · app: not driven, no app
- `/archie-verify` and `/archie-assist` say when their own Task is ready for review, and `/archie-assist` when it is in progress. — diff: `skills/archie-verify/SKILL.md:57` and `skills/archie-assist/SKILL.md:31,63` · app: not driven, no app
- `/archie-implement` adds the commit to a Task's proof when the plan is kept outside the repo. — diff: `skills/archie-implement/SKILL.md:57` gives the rule, `:75` and `:89` apply it where the commit happens · app: not driven, no app
- `/archie-review` hands its sub-agents the Spec and the Tasks as text when there is no file to point at. — diff: `skills/archie-review/SKILL.md:55,69`, with `references/spec-review.md:3` and `references/blocker-check.md:5,9` reading either form · app: not driven, no app
- `/archie-pr` names a home for screenshots with a plan in files, with a plan kept elsewhere, and on ad-hoc work. — diff: `skills/archie-pr/references/screenshots.md:5-7` · app: not driven, no app
- On files, the `Status:` values written are the ones written today. — diff: `skills/archie-implement/SKILL.md:69,75,83,89,95` and `skills/archie-assist/SKILL.md:31,63` write `in-progress`, `ready-for-review` and `done` where they did before, and the two new states are said and not written · app: not driven, no app
- The manual pages of the six skills carry no "Archie mode" section and match what the skills now say. — diff: the section is gone from the six pages, and each body says what its skill says · app: not driven, no app
- The skill validator passes. — test: `node scripts/validate-skills.mjs`, ok
