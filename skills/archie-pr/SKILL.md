---
name: archie-pr
description: Writing a PR's title and body — Summary, Evidence, Merge Danger — then opening it, or refreshing an open one after its code changed. Use whenever a PR is opened or updated in a repo set up for Archie, one whose AGENTS.md carries a `## Project facts` section or that has an `.archie/` folder. Opened by /archie-implement, refreshed after every /archie-review fix round.
---

# PR

One PR, its title and body written from the branch's diff and the evidence behind it. The body is what a reviewer reads first, so it always describes the diff as it stands: a refresh rewrites the title and body whole.

You own the title and the body. Draft or ready is the caller's word — `/archie-implement` asks for a draft and marks it ready from its review's grade; anyone else gets a ready PR.

## 1. Resolve

### Where the tree lives

You work out whether this session plans in Archie, and in which Project: a Task key settles it, and otherwise the reference, the folder, the conversation and the Projects in the Index decide, with `get_project` for a Project's full description, and when they leave you unsure, ask the human. The `get_index` operation returns the Index, and `get_project` one Project, both run from a script in the Archie MCP server's `execute_read`. When no Project fits, or there is no Archie connection, the tree lives on files, as the steps below describe.

In Archie, every reference is a Task key such as `ARC-12`; refuse a `3.2` or a `3.2#1` with one line saying the folder plans in Archie. The steps below name the tree's files and markers, and in Archie each file is part of a Task: `epic.md` is the Epic's body, `spec.md` its `## Spec` section with the Spec's headings one level down, a task file a Task's body, a child directory a child Epic, `Blocked by` the Task's `blocks` edges, and a research finding a Note linked to the Epic.

Every Type, Label and Status a step names binds to a row of the human's flows by its description. A Type or Label binds to the one whose description fits; with none, stop and name `/archie-setup`, since nothing is created without it. A Status binds to the one whose description fits the move, or else to the only Status in the group the step names beside it; with neither, skip the move and say so in the report, since the work reads its state off content. With several fitting, ask the human in one line. The operations the Archie MCP server's `discover` serves say how each row is read and written. Brief any helper you dispatch or invoke with the mode.

Read off the repo and the caller:

- **The PR.** The branch's open PR means a **refresh**; none means an **open**, against `main` unless the caller names a base.
- **The reference**, when the caller names a Task or Epic. Epics are numbered directories under `.archie/`, so `3.2` is child `02` of child `03` of the root, and its Tasks are `tasks/NN-<slug>.md` inside it. No reference makes this an **ad-hoc** PR.
- **The language.** The terms in `CONTEXT.md` — in Archie, the Project's term Notes. Name things the way the glossary does.

Done when you know open or refresh, the reference or ad-hoc, and the base.

## 2. Gather the evidence

Evidence is a **before and after**, collected before any is produced:

- **Proof** — each Task's `## Proof` section names the test behind every criterion, and the app walk behind the rest.
- **The session** — test runs, gate output and screenshots already in this conversation.

For what is missing, run the repo's test gate for the after, and the new or changed tests against the base for the before. A test that passes on the base proved nothing, so leave it out of Evidence.

Screenshots prove a visual change best. With any to link, read [`references/screenshots.md`](references/screenshots.md) for where each one lives.

Done when every change in the diff that can carry evidence has a before and an after, or a line saying why it has none.

## 3. Write the title and body

**The title** follows the repo's PR conventions: the `## Project facts` line in `AGENTS.md`, else the shape of the last merged titles.

**The body** is this template:

```md
## Summary

{diagram, diff-sketch, or tree}

## Evidence

- **Before:** {screenshot, output, or failing test run}
  **After:** {screenshot, output, or passing test run}

## Merge Danger

**Door:** {one-way | two-way}

{optional: why}

**Blast Radius:** {one word}

{optional: what could break once merged}
```

Prose stays brief: a line of text beside each visual, and no preamble.

### Summary

Read [`references/summary-views.md`](references/summary-views.md) before drawing it: it says which view fits which change.

### Evidence

One Before/After pair per outcome, from step 2. A test run is written as the test in pseudocode plus its result — `saving unchanged content returns the cached result — fails` then `— passes`. A screenshot is its link, with one line saying what it shows.

### Merge Danger

**Door** — **two-way** when reverting the merge undoes it completely, **one-way** when something outlives a revert: a migration, deleted data, a published contract, a message already sent. A one-way door says what outlives the revert.

**Blast Radius** — one word for how far a failure reaches: `none`, `local`, `module`, `app`, `consumers`. Then, when it is wider than `local`, the concrete ways it shows: layout shift, a breaking change for consumers, mobile responsiveness, a slower query. A criterion no test reached and nobody walked in the app is named here as the risk it is.

Done when every section is filled from the diff and the evidence, and nothing in the body describes code the diff no longer has.

## 4. Publish

Push the branch, then open the PR — a draft when the caller asked for one — or rewrite the open one's title and body.

Done when the PR shows the new title and body, and you have given the caller its link.
