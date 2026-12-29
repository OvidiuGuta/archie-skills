# In Archie, the skills own the layout and route on content

_Superseded in part by [0027](0027-the-flow-names-no-tracker.md): the skills name no tracker, so what they say of Archie's rows goes. Routing on content and owning the layout stand._

Supersedes the "Archie mode has five Epic Statuses" section of [0022](0022-planning-commits-on-the-call.md).

In Archie the skills were coupled to one seeded flow: `/archie-architect` routed on the `**Next:**` line of the Epic's Status, and the Epic's body layout (intent, `## Decisions`, `## Spec` with its sections at `###`) was written only in the seeded Epic Type's description (archie ADR-0114). A production Archie now starts with no Workflow, Task Type or Status seeded (archie ADR-0137), so the human builds their flows by hand and will write neither `Next:` lines nor layout prose. The skills therefore own both:

- **Routing reads the Epic's content.** `/archie-architect` reads `## Decisions`, a `## Spec` and its undesigned marker, and child Epics or Tasks, the same derived-state table as on files. A step *writes* the Status whose description fits once it is done, by judgement, and nothing reads a Status to pick a step. Dragging a card is no longer an instruction to the next run; naming the step is.
- **The skills define the body layout**, mirroring `epic.md`, `spec.md` and the task files on files. A row's description only has to say what the row means, so any flow a human builds can bind.

Three alternatives were rejected. Routing on the Status by judgement depends on how well each human writes their descriptions. Keeping `Next:` lines as an optional override keeps the coupling this removes. Reading the layout from the Type description with the skills as fallback gives one layout two sources that drift.

## Consequences

- Files mode is unchanged.
- The archie repo's ADR-0114, its dev seed's `Next:` lines and the tests on them still describe the old contract. Harmless, since nothing reads them, but amending them is a follow-up in that repo.
- `/archie-setup` no longer checks `Next:` lines or proposes a fixed set of five Epic Statuses.
