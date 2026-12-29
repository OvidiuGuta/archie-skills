---
name: archie-architect
description: Archie's planning router — read which step an Epic is at, run that one step, report where it now stands. Run it on a loose idea or on an Epic reference, like 3.2 or the key another skill keeps it under, as many times as it takes. Only for explicit user invocation — never fire it on your own.
---

# Architect

Planning is four steps, each ending on a user sign-off: **scope** the what, write the **Spec**, **design** the how, cut the **Tasks**. You are the router over them. Resolve the reference, read which step this Epic is at off its own files, run that one step, say where the Epic now stands, and stop.

Read [`references/epic-tree.md`](./references/epic-tree.md) first. It fixes the tree on disk, the reference syntax and the literal markers the routing table below reads.

**Asked whether a setup fits this flow**, or what the flow needs from a skill that keeps plans, read [`references/needs.md`](./references/needs.md) instead, answer from it, and stop: that question runs no planning step.

**One interview per invocation, two when the user takes the offer.** A step that holds one — `/archie-scope`, `/archie-design` — carries its own synthesis to the end of the same session rather than handing it to a window that would read it off a file, so the four steps run as two sessions: scope and Spec, then design and Tasks. After a specify, `/archie-scope` offers to run the design inline too, so a clear Epic plans in one session. That chaining is the step's own, stated in its hand-off; you dispatch one step and read the state again afterwards.

You hold no discipline of your own. Every judgement below belongs to the step you dispatch, and each step is also callable directly by name when the user already knows which one they want.

## 1. Resolve

### Where the plan lives

The steps below describe a plan kept in files under `.archie/`. A reference that resolves there stays there. For any other plan, look for an installed skill whose description says it keeps plans for any work, load it, and ask whether this work is its own. Yes keeps the plan there, no keeps it in files; when it is unsure, or several say yes, ask the human. With no such skill, the plan is in files. Terms and ADRs follow the same rule on their own: they stay in the repo when it has any.

When another skill keeps the plan, each file a step names is a part of the plan, and that skill finds its place. Write the headings, markers and lines exactly as given here, since the next step reads them. When a step says what is now true of the work, tell that skill; if it has no place for it, say so in the report and carry on. Tell any helper you dispatch where the plan lives.

**A loose idea** — no reference, just a subject. There is nothing on disk yet, so the step is **scope**, on a new root Epic.

**An Epic reference** — `3.2`, or a root's slug. Resolve it down the numbered directories under `.archie/` and read the files present. One that does not resolve there is offered to the skill that keeps plans; when no skill holds it, it goes back to the user rather than being guessed at.

No `.archie/`, and no other skill keeping the plan, is a repo that has never been planned. That is not an error: it is a loose idea with no name yet.

## 2. Read the state, name the step

Read it off the files, using the table in `epic-tree.md`. Nothing records this, so nothing about it can be stale:

| What you find | The step |
| --- | --- |
| a loose idea, or `epic.md` with no `## Decisions` heading | `/archie-scope` |
| child `NN-<slug>` directories | none here — name the children's states and ask which to open |
| `epic.md` carrying `## Decisions`, no children, no `spec.md` | `/archie-to-spec` |
| `spec.md` carrying `_Not yet designed._` | `/archie-design` |
| `spec.md` complete, no `tasks/` | `/archie-to-tasks` |
| `tasks/` populated | none — the leaf is planned; name `/archie-implement` and the Task to start with |

In Archie the table reads the Epic's body and children, so the step comes off what the Epic holds whatever its Status says: `## Decisions` and `## Spec` in the body, `_Not yet designed._` under the Spec, child Epics or Tasks beneath it. Child Epics are read first, as on files: an Epic that has them gets their states named before anything else is read. An Epic blocked by an unfinished sibling is refused, naming the sibling to finish first. A skill past planning, such as `/archie-implement`, is named rather than run.

**Say the step before you run it**, in one line, so the user can redirect you into a different one:

```md
`3.2` has a Spec and no design yet. Running `/archie-design`.
```

The user overrules this freely, in Archie as on files. Re-scoping a leaf that already has Tasks, re-slicing after a change of mind, designing again after a pivot — all legitimate, and all reached by them naming the step rather than by you inferring it. Where the step they name drops work that already exists, say what it drops and let them confirm.

## 3. Run the step, then stop

Invoke the step **inline, in this conversation**. It is a session with the user, not a sub-agent: hiding it in a sub-agent would hide the interview.

When it returns, close with two lines — what the session settled, every chained step included, and what running `/archie-architect` again will do next:

```md
_Designed and sliced:_ `3.2` — three endpoints, one new package, tests at the existing API seam, four Tasks.
_Next:_ `/archie-implement 3.2#1`.
```

Then stop. The next step is the user's to start, in a fresh window if they want one.
