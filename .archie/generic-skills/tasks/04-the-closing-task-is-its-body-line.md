# 04 — The closing Task is its body line

**Epic:** generic-skills
**Status:** done
**Label:** ready-for-agent
**Blocked by:** None — can start immediately
**Builds:** Structure (`/archie-to-tasks` drops "the `Integration:` line is its Type"; `/archie-implement` routes the closing Task to `/archie-verify` by its body line)
**Written with:** `/archie-writing-for-agents`, its `SKILL.md` and `SKILL-MECHANICS.md` read in full before the first edit, for every skill, reference and manual change in this Task.

**Demoable outcome:** a leaf in Archie gets its closing Task, and that Task is verified, with no Verification Type in the flow.

- [x] In Archie, `/archie-to-tasks` writes the closing Task's `Integration: this Task` line in its body, as on files, and creates it with the Type for a buildable slice.
- [x] `/archie-implement` opens `/archie-verify` for the Task whose body carries `Integration: this Task`, and `/archie-tdd` for every other, in Archie as on files.
- [x] No skill names a Verification Type, or a Type for a closing Task.
- [x] The manual pages of the skills changed here describe the closing Task by its line.
- [x] The skill validator passes.

## Proof

_Built on:_ 11c4507

- `/archie-to-tasks` writes the closing Task's line in its body and creates it with the buildable-slice Type — diff: `skills/archie-to-tasks/SKILL.md:101`, with the closing Task defined by `Integration: this Task` at `:47` and `:99` · app: not driven, prose bundle with no app
- `/archie-implement` routes by the body line, in Archie as on files — diff: `skills/archie-implement/SKILL.md:12`; `skills/archie-tdd/SKILL.md:26` reads the line from the body too · app: not driven, prose bundle
- No skill names a Verification Type or a closing-Task Type — diff: the three ties at the lines above are gone; a grep across `skills/`, `manual/` and the README outside `/archie-setup` finds none (setup's `bindings.md` row is Task 5's) · app: not driven, prose bundle
- The manual pages describe the closing Task by its line — diff: `manual/skills/archie-to-tasks.md:7`, `manual/skills/archie-implement.md:9`, `manual/skills/archie-tdd.md:7` · app: not driven, prose bundle
- The validator passes — `node scripts/validate-skills.mjs` → ok
