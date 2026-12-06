# 01 — Bind by description, map the tree

**Epic:** generic-skills
**Status:** done
**Label:** ready-for-agent
**Blocked by:** None — can start immediately
**Builds:** Contract (the pinned `Where the tree lives` block's mapping and binding paragraphs, and "binds" as the leading word); Structure (the pinned block across all twelve copies and the validator together; `manual/connecting.md`)
**Written with:** `/archie-writing-for-agents`, its `SKILL.md` and `SKILL-MECHANICS.md` read in full before the first edit, for every skill, reference and manual change in this Task.

**Demoable outcome:** every skill that works the tree tells an Archie session how the tree maps onto Tasks and how each Type, Label and Status binds by description, with the group fallback and the skip.

- [x] All twelve skills carrying `Where the tree lives` hold the Spec's two pinned paragraphs word for word, and no copy keeps the old "stop and ask the human" binding paragraph.
- [x] The validator pins the new binding paragraph and still fails a copy of the block that differs from the others.
- [x] The validator's comments on the block and on the setup bindings no longer describe a `Next:` contract.
- [x] `manual/connecting.md` describes binding by description, the group fallback, the skip and the stop on a missing Type or Label, and names no `Next:` line.
- [x] Nothing a skill says about the `.archie/` tree, its markers or files-mode routing changes.
- [x] The skill validator passes.

## Proof

_Built on:_ 50b0c30

- Twelve skills hold the two pinned paragraphs, none the old one — diff: mapping and binding paragraphs at `skills/archie-architect/SKILL.md:22,24` and the same block in setup, scope, to-spec, design, to-tasks, implement, tdd, verify, assist, pr and review; a byte match of the Spec's two paragraphs against every `SKILL.md` hits exactly these twelve, and "stop and ask the human, naming the step" occurs nowhere · app: not driven, prose bundle with no app
- The validator pins the new paragraph and fails a differing copy — diff: `scripts/validate-skills.mjs:91` (`ARCHIE_MODE_BINDING`), `:96` (`ARCHIE_MODE_BLOCK` ending on the brief sentence), `:252` (copy-differs check); the engineer's negative runs on a throwaway copy failed on a one-word change and on the old paragraph restored · app: not driven, prose bundle
- No validator comment describes a `Next:` contract — diff: `scripts/validate-skills.mjs:65-70`, `:111-112`; the script names no `Next:`; `manual/structure.md:72,75`, which document the checks, match · app: not driven, prose bundle
- `manual/connecting.md` describes the binding — diff: `manual/connecting.md:37` (mapping), `:39` (description, stop on a missing Type or Label, group fallback, skip, one-line ask); no `Next:` on the page · app: not driven, prose bundle
- Files mode unchanged — diff: only the block's second and third paragraphs change in each skill; every step and marker outside it is untouched · app: not driven, prose bundle
- The validator passes — `node scripts/validate-skills.mjs` → ok
