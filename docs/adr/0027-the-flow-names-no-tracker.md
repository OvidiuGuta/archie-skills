# The flow names no tracker

Supersedes in part [0026](0026-in-archie-the-skills-own-the-layout-and-route-on-content.md): routing on content and owning the layout stand, and Archie mode goes.

Twelve skills each carried a copy of how to plan in Archie: its MCP operations, how a file maps to a Task, and how a step binds to a row. A change to how Archie holds work was therefore an edit here, and this bundle was half a client of one app. The skills now describe only the flow: the parts of a plan, and the states work moves through. The plan is kept in files under `.archie/` unless another installed skill says it keeps plans, and then it is kept as that skill says. No skill here names that keeper, Archie included.

Two alternatives were rejected. A thin Archie mode, naming the mapping and leaving the operations to Archie's own skill, is more predictable but still means editing both repos. Files only would be the cleanest, and loses planning and building from tracked Tasks.

## Consequences

- The seam is a skill's description that says it keeps plans. A step here says in neutral words what a part of the plan is, or what is true of the work now, and the keeper finds its place. Archie's keeper is its `archie` skill (ADR-0161 in the archie repo).
- How a part or a state lands in a keeper is that keeper's judgement, not a mapping here.
- `/archie-setup` prepares the repo and nothing else. Whether a keeper's setup fits the flow is asked of the keeper, on request, from the needs this bundle lists in neutral words.
- `archie-agent` leaves the bundle: Archie ships it (ADR-0161 in the archie repo).
- This lands only after a published Bridge ships both of Archie's skills, so planning in Archie never stops working.
- The bundle keeps its name, the `archie-` prefix and the `.archie/` folder. The tie was shared knowledge, and a rename would touch every repo that holds a plan.
- The bundle installs like any other skill package, and works the same with no keeper at all.
