# 03 — Every skill finds the plan the same way

**Epic:** flow-names-no-tracker
**Status:** done
**Label:** ready-for-agent
**Blocked by:** #2
**Builds:** Contract: the plan block; Structure: the validator (the plan block is pinned; the checks on the old block go)
**Written with:** `/archie-writing-for-agents`, its `SKILL.md` and `SKILL-MECHANICS.md` read in full before the first edit, for every skill, reference and manual change in this Task. The report confirms it.

**Demoable outcome:** every skill that works with a plan carries the same `Where the plan lives` text, and the validator fails on a copy that is missing or differs.

- [x] The eleven skills the Spec names carry its two paragraphs word for word, and no other skill carries the heading.
- [x] No skill carries the `Where the tree lives` block.
- [x] The validator fails on a deliberately broken copy with one word changed, on one with the block removed, and on the heading in a skill outside the eleven. The broken copies are not committed.
- [x] `/archie-tdd` handed a change, `/archie-review` handed only a branch or a PR, and `/archie-pr` on ad-hoc work never look for a keeper.
- [x] What the skills do with a plan in files is unchanged.
- [x] The skill validator passes.

## Proof

_Built on:_ 5d3495f

- The eleven skills the Spec names carry its two paragraphs word for word, and no other skill carries the heading. — test: `PLAN_BLOCK` and `PLAN_SKILLS` in `scripts/validate-skills.mjs:63-77`, passing; all eleven copies also match the text taken from `spec.md`
- No skill carries the `Where the tree lives` block. — test: the pinned block leaves no room for the old one, passing; a search for `Where the tree lives` outside `.archie/` finds nothing
- The validator fails on a deliberately broken copy with one word changed, on one with the block removed, and on the heading in a skill outside the eleven. The broken copies are not committed. — test: `scripts/validate-skills.mjs`, run on three broken copies: a word changed in `archie-tdd`, the block removed from `archie-review`, the heading added to `archie-research`; each fails with one line naming the skill
- `/archie-tdd` handed a change, `/archie-review` handed only a branch or a PR, and `/archie-pr` on ad-hoc work never look for a keeper. — diff: `skills/archie-tdd/SKILL.md:28`, `skills/archie-review/SKILL.md:29` and `skills/archie-pr/SKILL.md:23` each say there is no plan and no such skill to look for · app: not driven, a Markdown bundle has no app
- What the skills do with a plan in files is unchanged. — diff: outside the block, only the lines on an unresolved reference and a repo with no `.archie/` changed, and each adds the keeper before today's outcome · app: not driven, no app
- The skill validator passes. — test: `node scripts/validate-skills.mjs`, ok
