# 02 — Setup is only about the repo

**Epic:** flow-names-no-tracker
**Status:** done
**Label:** ready-for-agent
**Blocked by:** None — can start immediately
**Builds:** Structure (`archie-setup`); Contract: the list of needs; Structure: the validator (the setup bindings check goes, `archie-architect` is checked for linking the list of needs)
**Written with:** `/archie-writing-for-agents`, its `SKILL.md` and `SKILL-MECHANICS.md` read in full before the first edit, for every skill, reference and manual change in this Task. The report confirms it.

**Demoable outcome:** `/archie-setup` prepares a repo without asking about or reporting on any app, and `/archie-architect` holds the list of what the flow needs.

- [x] `/archie-setup` records the project facts, seeds the standards and keeps `.archie/` committed, wherever a plan ends up.
- [x] `/archie-setup` shows no mode, checks no flow, proposes no starter flow, gives no connection lines and does not look for old project lines.
- [x] `/archie-setup` no longer carries the `Where the tree lives` block, and the validator no longer expects it there.
- [x] The list of needs names a place for planned work that holds smaller planned work in order, a place for a buildable slice that can wait on others, the five states, a place for a decision and one for a term, all in neutral words.
- [x] `/archie-architect` says when to read the list, and the validator fails when it stops linking it.
- [x] The README says in one line what to ask to find out whether a setup fits the flow.
- [x] The setup manual page describes what setup now does.
- [x] The skill validator passes.

## Proof

_Built on:_ 6a3aabe

- `/archie-setup` records the project facts, seeds the standards and keeps `.archie/` committed, wherever a plan ends up. — diff: `skills/archie-setup/SKILL.md:39-75`, the facts, the ignore check "in every repo, wherever its plans end up", and the standards · app: not driven, a Markdown bundle has no app
- `/archie-setup` shows no mode, checks no flow, proposes no starter flow, gives no connection lines and does not look for old project lines. — diff: `skills/archie-setup/SKILL.md:28-37` lists all that is confirmed and `:77-79` all that is reported, with none of these; `references/bindings.md` is deleted · app: not driven, no app
- `/archie-setup` no longer carries the `Where the tree lives` block, and the validator no longer expects it there. — test: `scripts/validate-skills.mjs` expects the block from `archie-architect` on and fails it anywhere else, passing
- The list of needs names a place for planned work that holds smaller planned work in order, a place for a buildable slice that can wait on others, the five states, a place for a decision and one for a term, all in neutral words. — diff: `skills/archie-architect/references/needs.md:7-24`, four places and five states, no row name in it · app: not driven, no app
- `/archie-architect` says when to read the list, and the validator fails when it stops linking it. — test: `NEEDS_LIST` in `scripts/validate-skills.mjs`, passing; a copy with the pointer removed from `skills/archie-architect/SKILL.md:12` fails
- The README says in one line what to ask to find out whether a setup fits the flow. — diff: `README.md:55` · app: not driven, no app
- The setup manual page describes what setup now does. — diff: `manual/skills/archie-setup.md:3` · app: not driven, no app
- The skill validator passes. — test: `node scripts/validate-skills.mjs`, ok
