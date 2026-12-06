# 05 — Setup binds any flow and proposes a starter one

**Epic:** generic-skills
**Status:** done
**Label:** ready-for-agent
**Blocked by:** #3, #4
**Builds:** Structure (`/archie-setup`'s `bindings.md`: the two Types, every Status move with its group, the two record Labels, binding by group reported, the starter flow on an empty Index, no `Next:` lines)
**Written with:** `/archie-writing-for-agents`, its `SKILL.md` and `SKILL-MECHANICS.md` read in full before the first edit, for every skill, reference and manual change in this Task.

**Demoable outcome:** `/archie-setup` against an Archie with nothing seeded reports every gap in one pass and proposes a starter flow ready to type into Settings.

- [x] The needs list is the Type for planned work, the Type for a buildable slice, every Status move the skills make with its group, and the Labels for decisions and terms, and nothing else.
- [x] A single Type whose description fits both planned work and a buildable slice binds both needs.
- [x] Each need is reported as binds, gap or several, and a Status that binds only through its group is reported as binding by group.
- [x] On an Index with no Types or Workflows, the gaps are proposed together as one starter flow: the Types, each Workflow with its Statuses in their groups, and the Labels, each row with a description.
- [x] No proposal or report format carries a `**Next:**` line, and no need names a Verification Type.
- [x] The `/archie-setup` manual page describes the bindings report and the starter flow.
- [x] The skill validator passes.

## Proof

_Built on:_ 7276ef7

- The needs list is the two Types, every Status move with its group, and the two Labels — diff: `skills/archie-setup/references/bindings.md:21-22` (Types), `:32-39` (the eight moves, each with the group its skill names), `:47-48` (Labels) · app: not driven, prose bundle with no app
- One Type fitting both binds both — diff: `skills/archie-setup/references/bindings.md:24`, shown in the report example at `:88-89` · app: not driven, prose bundle
- Binds, gap, several, and binds by group — diff: `skills/archie-setup/references/bindings.md:9-13`, example row `:91`, `skills/archie-setup/SKILL.md:44` · app: not driven, prose bundle
- An empty Index gets one starter flow, every row described — diff: `skills/archie-setup/references/bindings.md:58-80` · app: not driven, prose bundle
- No `**Next:**` line and no Verification Type — diff: proposal format `skills/archie-setup/references/bindings.md:50-56` and report `:82-96` carry none; the only Types are at `:21-22` · app: not driven, prose bundle
- The manual page describes the report and the starter flow — diff: `manual/skills/archie-setup.md:9` · app: not driven, prose bundle
- The validator passes — `node scripts/validate-skills.mjs` → ok
