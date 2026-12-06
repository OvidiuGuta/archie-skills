# Generic skills

**Status:** ready-for-review

In Archie, the archie skills work on any Workflow the human builds, the way the worklinq skills work on any Jira setup. They route on the Epic's own content, own the layout of what they write, and bind each Type and Status they need by its description, falling back to the Status group. A prod Archie starts with nothing seeded, so the human builds the flows by hand and nothing in the skills may assume `**Next:**` lines or a seeded shape.

## Decisions

- Archie mode only; files mode is unchanged.
- This Epic changes archie-skills only; the archie app's ADR-0114, its dev seed's `Next:` lines and their tests are follow-ups in that repo.
- Two Type needs, planned work and a buildable slice, each found by description; one Type may serve both, and there is no Verification Type.
- The closing Task is marked by its `Integration: this Task` body line in Archie, as on files.
- A Status move picks by description, then a Status alone in the group the move implies, then skips and says so; several fitting asks in one line.
- A need with no fitting Type stops the skill and names `/archie-setup`.
- `/archie-setup` reports every need as binds, gap or several, and on an empty Index proposes a starter flow for the human to create in Settings.
