# 03 — Every skill finds the plan the same way

**Epic:** flow-names-no-tracker
**Status:** todo
**Label:** ready-for-agent
**Blocked by:** #2
**Builds:** Contract: the plan block; Structure: the validator (the plan block is pinned; the checks on the old block go)
**Written with:** `/archie-writing-for-agents`, its `SKILL.md` and `SKILL-MECHANICS.md` read in full before the first edit, for every skill, reference and manual change in this Task. The report confirms it.

**Demoable outcome:** every skill that works with a plan carries the same `Where the plan lives` text, and the validator fails on a copy that is missing or differs.

- [ ] The eleven skills the Spec names carry its two paragraphs word for word, and no other skill carries the heading.
- [ ] No skill carries the `Where the tree lives` block.
- [ ] The validator fails on a deliberately broken copy with one word changed, on one with the block removed, and on the heading in a skill outside the eleven. The broken copies are not committed.
- [ ] `/archie-tdd` handed a change, `/archie-review` handed only a branch or a PR, and `/archie-pr` on ad-hoc work never look for a keeper.
- [ ] What the skills do with a plan in files is unchanged.
- [ ] The skill validator passes.
