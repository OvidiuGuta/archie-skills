# 04 — The closing Task is its body line

**Epic:** generic-skills
**Status:** todo
**Label:** ready-for-agent
**Blocked by:** None — can start immediately
**Builds:** Structure (`/archie-to-tasks` drops "the `Integration:` line is its Type"; `/archie-implement` routes the closing Task to `/archie-verify` by its body line)
**Written with:** `/archie-writing-for-agents`, its `SKILL.md` and `SKILL-MECHANICS.md` read in full before the first edit, for every skill, reference and manual change in this Task.

**Demoable outcome:** a leaf in Archie gets its closing Task, and that Task is verified, with no Verification Type in the flow.

- [ ] In Archie, `/archie-to-tasks` writes the closing Task's `Integration: this Task` line in its body, as on files, and creates it with the Type for a buildable slice.
- [ ] `/archie-implement` opens `/archie-verify` for the Task whose body carries `Integration: this Task`, and `/archie-tdd` for every other, in Archie as on files.
- [ ] No skill names a Verification Type, or a Type for a closing Task.
- [ ] The manual pages of the skills changed here describe the closing Task by its line.
- [ ] The skill validator passes.
