# How the skills bind

Every skill finds its row in the human's flows by description, never by name: a Type or Label binds to the one whose description fits, and a Status to the one whose description fits the move, or else to the only Status in the group the move names.

## Binding

Each need ends as one of these:

- **Binds**: exactly one row's description fits. Report it by name.
- **Binds by group**: no Status's description fits the move, and one Status is alone in the move's group in its Workflow. Report it by name: the move lands, and a description fitting it would make it sharper.
- **Gap**: no row fits. Propose one: a new row, or for a Status, a description for an existing one when that is where the move belongs.
- **Several**: more than one row fits. Propose the one that should win, keeping its name, with its description sharpened so the others no longer read as fitting, and name the others.
- **Unchecked**: a Status need whose Type is a gap, so there is no Workflow to read.

## The needs

### Task Types, from the Index

| Need | A fitting description says it is | Used by |
| --- | --- | --- |
| Planned work | a body of planned work, refined from an intent into child Epics or one Spec sliced into Tasks | `/archie-architect` and the four planning steps; `/archie-scope` creates child Epics with it |
| A buildable slice | one demoable slice of a leaf Epic, built and reviewed on its own, the leaf's closing Task included | `/archie-to-tasks` creates it, `/archie-implement`, `/archie-tdd`, `/archie-verify` and `/archie-assist` work it |

One Type whose description fits both binds both needs, and both rows report it.

### Statuses, from the `get_workflow` operation

Run the `get_workflow` operation from a script in the Archie MCP server's `execute_read` for the Workflow the Index names beside each Type bound above, by the Workflow's name, so a flow with no Tasks yet is checked too. Two Types on one Workflow read it once.

| Need: a Status that fits | Group | Read in the Workflow of | Moved there by |
| --- | --- | --- | --- |
| an Epic in planning | `to-do` | planned work | `/archie-scope`, on an Epic it specifies and on every child of a split |
| an Epic ready to build | `to-do` | planned work | `/archie-to-tasks`, once the Tasks are written |
| an Epic in progress: a split Epic whose children are worked, or a leaf being implemented | `in-progress` | planned work | `/archie-scope`, on a split's parent; `/archie-implement`, when the first Task starts |
| an Epic in review | `in-progress` | planned work | `/archie-implement`, when the last Task lands |
| a Task to build | `to-do` | a buildable slice | `/archie-to-tasks`, creating it |
| a Task in progress | `in-progress` | a buildable slice | `/archie-implement`, `/archie-assist` |
| a Task ready for review | `in-progress` | a buildable slice | `/archie-implement`, `/archie-verify`, `/archie-assist` |
| a Task done | `complete` | a buildable slice | `/archie-implement`, after its criteria check or at the user's word |

The group is the one each skill names beside its move.

### Labels, from the Index

| Need | A fitting description says it holds | Used by |
| --- | --- | --- |
| Decisions | a decision recorded on a Project, one Note per decision | `/archie-domain-modeling`, recording an ADR |
| Terms | a glossary term of a Project, one Note per term | `/archie-domain-modeling`, sharpening a term |

## Proposing a row

Each proposal carries:

- **Name**: the starter flow's name for its need, or the existing row's name for a several or a described Status.
- **Group and Workflow**, for a Status only.
- **Description**: a one-line summary first, since the Index shows only that line of a Type or Label, then what the row is for in the words of its need above.

## The starter flow

When the Index has no Types, and so no Workflows, every need is a gap: propose them together as this one flow, in place of a proposal per gap. Both Types share one Workflow, and every move binds by description.

| Type | Workflow | Description |
| --- | --- | --- |
| Epic | Work | A body of planned work. Refined from an intent into child Epics, or into one Spec sliced into Tasks. |
| Task | Work | One demoable slice of a leaf Epic. Built and reviewed on its own; a leaf's closing Task is one too. |

**Work**, the Workflow: "Planned work and its slices, from planning to done."

| Status | Group | Description |
| --- | --- | --- |
| Planning | `to-do` | An Epic being scoped, specified, designed or sliced. |
| Ready | `to-do` | Waiting to be built: an Epic sliced into Tasks with none started, or a Task not started. |
| In progress | `in-progress` | Being worked: a split Epic whose children are in flight, a leaf Epic being implemented, or a Task being built. |
| In review | `in-progress` | Built and waiting for the human's review: a Task, or a leaf Epic whose last Task landed. |
| Done | `complete` | Finished: a Task whose criteria are proved, or work the human accepted. |

| Label | Description |
| --- | --- |
| adr | A decision recorded on a Project. One Note per decision. |
| term | A glossary term of a Project. One Note per term. |

## The report

One row per need, then one proposal per gap or several, or the starter flow:

```md
| Need | Binds to | |
| --- | --- | --- |
| Type for planned work | **Epic** | binds |
| Type for a buildable slice | **Epic** | binds |
| Status for an Epic in planning | **To do** | binds by group |
| Status for an Epic in review | — | gap |
| Label for decisions | **adr**, **decision** | several |

**Status for an Epic in review**: `In review`, group `in-progress`, in the Workflow **Work**.

> Built and waiting for the human's review: a Task, or a leaf Epic whose last Task landed.
```
