# Spec: Generic skills

**Epic:** generic-skills

## Problem Statement

In Archie the skills only work on the planning flow the dev seed builds. `/archie-architect` picks a step from the `**Next:**` line on the Epic's Status, `/archie-setup` checks that those lines exist, the Epic's body layout is written only in the seeded Epic Type's description, and a closing Task needs its own Verification Type. A production Archie now starts with no Types, Workflows or Statuses (archie ADR-0137), so the human builds their flows by hand. A hand-built flow has no `Next:` lines, no layout prose and often blank descriptions, so the skills have nothing to route on and stop at the first row they cannot find.

## Solution

The skills work on whatever flow the human builds, the way the worklinq skills work on any Jira setup (ADR-0026). `/archie-architect` reads which step an Epic is at off the Epic's own content, using the same table as files mode, and never reads a Status to choose a step. The skills own the layout of what they write in Archie: the Epic's intent, `## Decisions` and `## Spec`, and the Task's body, mirroring `epic.md`, `spec.md` and the task files. A skill needs only two Types, planned work and a buildable slice, each found by description, and one Type may serve both. A Status move picks by description, then by the Status group, and otherwise skips and says so. Only a missing Type stops a skill. On an empty Index, `/archie-setup` sets out a small starter flow for the human to create in Settings. Files mode does not change.

## User Stories

1. As a user planning in Archie, I want `/archie-architect` to pick the planning step from what the Epic holds (decisions, a Spec, the undesigned marker, child Epics or Tasks), so that it works on a Workflow I built by hand.
2. As a user, I want `/archie-architect` to ignore any `**Next:**` line a Status still carries, so that one routing contract is in force, not two.
3. As a user, I want dragging an Epic's card to change only its Status and never which step runs next, so that the board cannot send a session down the wrong step.
4. As a user, I want to redirect `/archie-architect` by naming a step, in Archie as on files, so that I keep the override I had before.
5. As a user, I want `/archie-architect` to keep refusing an Epic blocked by an unfinished sibling, naming that sibling, so that build order still holds without `Next:` lines.
6. As a user, I want `/archie-architect` to name the children's states on an Epic that has child Epics, before it looks at anything else, so that a Split Epic is never planned again.
7. As a user, I want `/archie-scope` to write the Epic's intent and `## Decisions` into its body in a layout the skill defines, so that the Epic reads the same whatever the Type's description says.
8. As a user, I want `/archie-to-spec` to write the Spec into the Epic's body under `## Spec`, with its sections one level down and both how-sections carrying `_Not yet designed._`, so that the router can read the undesigned state off the body.
9. As a user, I want `/archie-design` to replace those two markers in the body, so that a designed leaf reads as designed.
10. As a user, I want `/archie-to-tasks` to write each Task's body (demoable outcome, acceptance criteria, `Label:`, `Builds:` and `Integration:` lines) in a layout the skill defines, so that `/archie-implement`, `/archie-tdd`, `/archie-verify` and `/archie-review` read every Task the same way.
11. As a user, I want every skill that reads the Epic or Task body to read the same layout the writing skill wrote, so that no skill depends on prose I may never write.
12. As a user with a hand-built flow, I want the skills to need only a Type for planned work and a Type for a buildable slice, so that I build as little as possible.
13. As a user with a single Type for everything, I want it to bind both needs, so that I am not made to split my Types to satisfy the skills.
14. As a user, I want the closing Task marked by its `Integration: this Task` body line in Archie, as on files, so that I do not need a Verification Type.
15. As a user, I want `/archie-implement` to route a closing Task to `/archie-verify` by that line, so that verification works without a dedicated Type.
16. As a user, I want a skill moving work to a Status to pick the Status whose description fits the move, so that a well-described flow moves exactly as I intended.
17. As a user whose Statuses have blank descriptions, I want a Status that is alone in the group the move implies to count as fitting, so that `To do / In progress / Done` works with no descriptions at all.
18. As a user, I want a skill that finds no fitting Status to skip the move, say so in its report and carry on, so that board bookkeeping never blocks the work.
19. As a user, I want a skill that finds several fitting Statuses to ask me in one line, so that it never guesses between my own Statuses.
20. As a user, I want a skill that finds no fitting Type to stop and name `/archie-setup`, so that I learn about the gap before half the tree is written.
21. As a user, I want `/archie-scope` to set the planning Status on the Epic and its children through the same description, group, skip rule, so that splitting works on any flow.
22. As a user, I want `/archie-to-tasks`, `/archie-implement`, `/archie-verify` and `/archie-review` to move Epics and Tasks through the same rule, so that every skill treats my board the same way.
23. As a user setting up a fresh prod, I want `/archie-setup` to report each need (the two Types, every Status move, the two record Labels) as binds, gap or several, so that I see every gap in one pass.
24. As a user, I want `/archie-setup` to report a Status move that binds only through the group fallback as binding by group, so that I know where a description would make it sharper.
25. As a user with an empty Index, I want `/archie-setup` to propose a small starter flow (Types, a Workflow with Statuses in their groups, the record Labels, each with a description), so that I can type it into Settings in one sitting.
26. As a user, I want no proposal from `/archie-setup` to carry a `**Next:**` line, so that nothing new depends on the old contract.
27. As a user, I want the manual pages, the README index and `manual/connecting.md` to describe the new binding, so that the docs say what the skills now do.
28. As a user planning on files, I want nothing about the `.archie/` tree, its markers or its routing to change, so that the files mode I rely on is untouched.

## Implementation Decisions

### Data

No data. In Archie the tree maps onto Tasks through one sentence in the pinned `Where the tree lives` block (under Contract), so every skill keeps naming files and markers and that sentence translates them. The markers (`## Decisions`, `_Not yet designed._`, the task body's `Label:`, `Builds:` and `Integration:` lines) read the same in an Archie body as in a file.

### Contract

The `Where the tree lives` block's second and third paragraphs become exactly this text, pinned word for word in all twelve skills that carry the block and in the validator's constants (`ARCHIE_MODE_BINDING`, and the block match `ARCHIE_MODE_BLOCK` still ending on its last sentence):

> In Archie, every reference is a Task key such as `ARC-12`; refuse a `3.2` or a `3.2#1` with one line saying the folder plans in Archie. The steps below name the tree's files and markers, and in Archie each file is part of a Task: `epic.md` is the Epic's body, `spec.md` its `## Spec` section with the Spec's headings one level down, a task file a Task's body, a child directory a child Epic, `Blocked by` the Task's `blocks` edges, and a research finding a Note linked to the Epic.

> Every Type, Label and Status a step names binds to a row of the human's flows by its description. A Type or Label binds to the one whose description fits; with none, stop and name `/archie-setup`, since nothing is created without it. A Status binds to the one whose description fits the move, or else to the only Status in the group the step names beside it; with neither, skip the move and say so in the report, since the work reads its state off content. With several fitting, ask the human in one line. The operations the Archie MCP server's `discover` serves say how each row is read and written. Brief any helper you dispatch or invoke with the mode.

"Binds" is the leading word, shared with `/archie-setup`'s report (binds, gap, several). Both paragraphs are written through `/archie-writing-for-agents`.

Every Status move a skill makes names its group inline, backticked, right after the move: "the Status that fits an Epic ready to build (`to-do`)". `/archie-setup`'s `bindings.md` lists the same moves with the same groups.

### Structure

- **The pinned block** changes in one Task, across all twelve copies and the validator together, since a partial change fails the identical-copies check. The validator's comments on the block and on `SETUP_BINDINGS` drop the `Next:` contract.
- **`/archie-architect`** replaces its `Next:` routing paragraph with routing on the Epic's content through the same table as files mode, children read first and a blocked sibling still refused. A skill past planning is named, not run.
- **`/archie-scope`, `/archie-to-tasks`, `/archie-implement`, `/archie-verify`, `/archie-review`** add the group to every Status move. `/archie-to-tasks` drops "the `Integration:` line is its Type", so the closing Task is its body line in Archie too, and `/archie-implement` routes it to `/archie-verify` by that line.
- **`/archie-setup`'s `bindings.md`** loses the `Next:` binding rule, the `Next:` line in its proposal format and the Verification Type row. Its needs become the two Types (planned work, a buildable slice, which one Type may serve), every Status move with its group, and the two record Labels. A Status that binds only through its group is reported as binding by group. On an empty Index the gaps are set out together as a starter flow.
- **The manual**: each Task updates the manual page of every skill it changes. `manual/connecting.md` changes with the pinned block.

### Dependencies

None.

## Testing Decisions

**No seam**, following `trustworthy-review`: the bundle is prose with no behaviour harness, so the leaf has no closing Task.

The gate is `node scripts/validate-skills.mjs`. Its pinned-block check is what proves the binding rule and the mapping reached all twelve skills identically. Each Task proves its criteria with the validator passing plus the `file:line` in the skill text that makes each one hold.

The PR walkthrough adds one manual rehearsal on a **dev** Archie: build a bare `To do / In progress / Done` flow with blank descriptions and a single Type, then run `/archie-setup` (every need reported, the starter flow proposed for what is missing) and `/archie-architect` on an Epic in it (the step read off the body, Status moves landing by group).

## Out of Scope

- Files mode: the `.archie/` tree, its markers and its routing.
- The archie app. Its ADR-0114, the dev seed's `Next:` lines and descriptions, and the tests on them stay as they are. Amending them is a follow-up in that repo.
- Creating Types, Workflows or Statuses from a skill. The MCP has no operation for it, and the rows are the human's to create in Settings.
- Any per-Project choice of layout or flow. The skills define one layout, and the human chooses only the rows it binds to.

## Further Notes

- ADR-0026 records the two load-bearing decisions, routing on content and the skills owning the layout. It supersedes ADR-0022's "five Epic Statuses" section.
- Under ADR-0011, a layout reference that several skills need is carried as a copy in each skill, and every copy is edited in the same commit.
- Every skill, reference and manual change goes through `/archie-writing-for-agents`, and `node scripts/validate-skills.mjs` gates the result.
