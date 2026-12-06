# 02 — The router reads the Epic's content

**Epic:** generic-skills
**Status:** todo
**Label:** ready-for-agent
**Blocked by:** None — can start immediately
**Builds:** Structure (`/archie-architect` routes on the Epic's content through the files-mode table, children first, a blocked sibling refused, a skill past planning named)
**Written with:** `/archie-writing-for-agents`, its `SKILL.md` and `SKILL-MECHANICS.md` read in full before the first edit, for every skill, reference and manual change in this Task.

**Demoable outcome:** `/archie-architect` on an Archie Epic picks the planning step from what the Epic holds, whatever its Status says.

- [ ] In Archie, `/archie-architect` reads the step off the Epic's body and children through the same table as files mode: no `## Decisions` routes to scope, decisions and no Spec to the Spec, an undesigned Spec to design, a designed Spec with no Tasks to slicing, Tasks to naming `/archie-implement`.
- [ ] An Epic with child Epics gets its children's states named before anything else is read.
- [ ] An Epic blocked by an unfinished sibling is refused, naming the sibling.
- [ ] No sentence of the skill reads a Status or a `**Next:**` line to choose a step.
- [ ] The user redirects the router by naming a step, in Archie as on files.
- [ ] The `/archie-architect` manual page describes routing on content and names no `Next:` line.
- [ ] The skill validator passes.
