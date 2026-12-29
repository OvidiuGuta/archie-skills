# Spec: The flow names no tracker

**Epic:** flow-names-no-tracker

## Problem Statement

Twelve skills each carry a copy of how to plan in Archie: its MCP operations, how each file of a plan maps to a Task, and how a step finds its Status, Type or Label. When Archie changes how it holds work, this bundle has to change too, so it is half a client of one app. It also ships `/archie-agent`, which every Archie Agent needs and which has nothing to do with the workflow. Someone who only wants the workflow installs all of that with it.

## Solution

The skills describe only the flow: the parts of a plan, and the states work moves through. They keep a plan in files under `.archie/`, and the bundle is complete that way on its own. When another installed skill says it keeps plans, a **keeper**, and it says this work is its own, the plan is kept there instead, in whatever way that skill decides. No skill here names a keeper, Archie included.

What already exists stays where it is. A plan already under `.archie/` stays in files, and a repo that already has a glossary or ADRs keeps adding to them. Archie's keeper is its own `archie` skill, installed with `archie-agent` by the Bridge, so planning and building from Tasks in Archie stays possible.

## User Stories

### Where a plan is kept

1. As a user with no keeper installed, I want every skill to plan and build from files under `.archie/`, so that the bundle works on its own.
2. As a user with a keeper installed, I want a new idea to go to the keeper when it says the work is its own, so that my tracked projects are planned where I track them.
3. As a user with a keeper installed, I want a new idea to go to files when the keeper says the work is not its own, so that a side project I never tracked stays in its repo.
4. As a user, I want a reference that resolves under `.archie/` to stay in files whatever is installed, so that a plan never changes homes midway.
5. As a user, I want a reference that does not resolve under `.archie/` to be offered to the keeper before it is called unknown, so that I can pass a tracked Task's own key to any skill that takes a reference.
6. As a user, I want to be asked when a keeper is unsure or several claim the work, so that no skill guesses where my plan goes.
7. As a user, I want an installed skill that keeps plans only for other skills to be left alone, so that having my work skills on the same machine changes nothing here.
8. As a user, I want the helpers a skill dispatches to use the home it already settled, so that one run never writes to two places.

### Planning

9. As a user, I want `/archie-architect` to pick the planning step from what the Epic holds, wherever it is kept, so that one routing table covers files and any keeper.
10. As a user, I want `/archie-architect` to keep naming the children of a Split Epic, and to keep refusing one blocked by an unfinished sibling, so that build order holds as it does today.
11. As a user, I want `/archie-scope` to say in neutral words that it opens an Epic, records its decisions and adds children in build order, so that a keeper can place each one.
12. As a user, I want `/archie-to-spec` and `/archie-design` to write the same Spec sections and the same undesigned marker in both homes, so that the next step can read the state back.
13. As a user, I want `/archie-to-tasks` to write each Task with its outcome, criteria, label, blocking edges and `Integration:` line in both homes, so that the implementing skills read every Task the same way.
14. As a user, I want research findings and prototypes to be kept with the plan that uses them, so that the Epic can point at them.
15. As a user with Epics already planned in Archie by today's skills, I want them to stay readable by the new ones, so that work in flight is not stranded.

### Building and reviewing

16. As a user, I want `/archie-implement` to run one Task or a whole leaf Epic from either home, so that building does not depend on where the plan is.
17. As a user, I want `/archie-tdd`, `/archie-verify` and `/archie-assist` to read their Task and its Spec from either home, so that each works when I call it directly.
18. As a user, I want `/archie-review` to grade against the Spec and the Tasks from either home, so that the Spec axis is not lost on tracked work.
19. As a user, I want `/archie-pr` to write the same PR from either home, screenshots included, so that a reviewer cannot tell where the plan was kept.
20. As a user, I want each step to say what is now true of the work (in planning, ready to build, in progress, ready for review, done), so that a keeper can move its card without this bundle knowing its Statuses.
21. As a user, I want a state my keeper has no place for to be reported and never to stop the work, so that board bookkeeping cannot block a build.

### Terms, decisions and standards

22. As a user, I want `/archie-domain-modeling` to add to the repo's glossary and ADRs when the repo has them, so that they are never split across two homes.
23. As a user whose repo has no glossary or ADRs, I want the keeper to take new ones when it says they are its own, and the repo to take them otherwise, so that a tracked project's knowledge stays together.
24. As a user, I want `/archie-domain-modeling` to follow that rule when I call it on its own, so that it does not depend on a planning session.
25. As a user, I want every skill that reads terms and ADRs to look where they are kept, so that nothing already decided is asked again.
26. As a user, I want coding standards to stay in the repo always, so that the review and the build read the same file.

### Setup

27. As a user, I want `/archie-setup` to record the repo's facts, seed its standards and keep `.archie/` committed, and nothing else, so that setup is about the repo.
28. As a user, I want `/archie-setup` to stop reporting a mode, checking flows, proposing a starter flow and giving connection lines, so that it asks nothing about an app.
29. As a user with a keeper, I want the bundle to list what the flow needs in neutral words, so that I can ask the keeper whether my setup fits.

### What leaves, and the docs

30. As a user, I want `/archie-agent` gone from the bundle, its page and install group included, so that it has one owner, Archie.
31. As a user, I want the guide to connecting a harness gone, so that this repo does not document another product's sign-in.
32. As a user reading the README and the manual, I want them to describe the flow, the files and that another skill may keep the plan, so that the docs match the skills.
33. As a user, I want the bundle's name, the `archie-` prefix and `.archie/` unchanged, so that every repo that holds a plan keeps working.
34. As the maintainer, I want `validate-skills.mjs` to stop checking the Archie block and to fail when a skill names the app, so that the coupling cannot come back unnoticed.
35. As the maintainer, I want every changed skill read in full before the merge, so that the wording is checked by a person, not only by the validator.

## Implementation Decisions

**Data.** No change. Epics, Specs and Tasks keep the parts, headings, markers and lines they have on files, and the same ones are used wherever the plan is kept.

**Contract: the plan block.** A `Where the plan lives` block replaces the `Where the tree lives` one, word for word the same in eleven skills: `archie-architect`, `archie-scope`, `archie-to-spec`, `archie-design`, `archie-to-tasks`, `archie-implement`, `archie-tdd`, `archie-verify`, `archie-assist`, `archie-pr` and `archie-review`. Its text:

> The steps below describe a plan kept in files under `.archie/`. A reference that resolves there stays there. For any other plan, look for an installed skill whose description says it keeps plans for any work, load it, and ask whether this work is its own. Yes keeps the plan there, no keeps it in files; when it is unsure, or several say yes, ask the human. With no such skill, the plan is in files. Terms and ADRs follow the same rule on their own: they stay in the repo when it has any.
>
> When another skill keeps the plan, each file a step names is a part of the plan, and that skill finds its place. Write the headings, markers and lines exactly as given here, since the next step reads them. When a step says what is now true of the work, tell that skill; if it has no place for it, say so in the report and carry on. Tell any helper you dispatch where the plan lives.

- Work with no plan never looks for a keeper: `/archie-tdd` handed a change, `/archie-review` handed only a branch or a PR, `/archie-pr` on ad-hoc work.
- `archie-domain-modeling` carries the rule for terms and ADRs in its own words, since it also runs alone: the repo's when it has any, otherwise the keeper's when it says they are its own, otherwise the repo's.
- `archie-research` and `archie-prototype` keep taking their destination from whoever dispatches them, and change nothing.

**Contract: what the steps say.** Every "In Archie" sentence goes. What a keeper has to hear is said in the step, in plain words, using these five states:

| State | Said of | By |
| --- | --- | --- |
| in planning | an Epic it specifies, and every child of a split | `/archie-scope` |
| ready to build | an Epic, once its Tasks are written; each Task as it is created | `/archie-to-tasks` |
| in progress | a split's parent | `/archie-scope` |
| in progress | a Task as it starts, and the Epic when its first Task starts | `/archie-implement`; `/archie-assist` for its Task |
| ready for review | a Task; an Epic when its last Task lands | `/archie-implement`; `/archie-verify` and `/archie-assist` for their Task |
| done | a Task | `/archie-implement`, after its criteria check or at the user's word |

- On files only what is written today is written: a Task's `Status:` line with its current values, and `ready-for-review` on an Epic. A state with no line on files is only said.
- The Status groups named beside each move go.
- `/archie-scope` says each child of a split waits for the one before it. `/archie-architect` refuses an Epic recorded as waiting on an unfinished sibling; on files nothing records a wait, so files behave as today.
- `/archie-implement` adds the commit to a Task's proof when the plan is kept outside the repo.
- `/archie-review` hands its sub-agents the Spec and the Tasks as text when there is no file to point at.
- `/archie-pr` keeps today's three homes for a screenshot, reworded: plan in files, plan kept elsewhere (named by the Task's reference), and ad-hoc.

**Contract: the list of needs.** `archie-architect` gains a reference file saying what a keeper needs to hold this flow: a place for planned work that can hold smaller planned work in order, a place for one buildable slice that can wait on others, the five states, a place for a decision and one for a term. Neutral words only, no row names and no starter flow. The skill body points at it for that one question, and the README says what to ask.

**Structure.**

- `archie-setup` records the facts, seeds the standards and keeps `.archie/` committed, always. Its mode, its bindings step and reference, its connection lines and its offer to remove old `**Archie Project:**` lines go.
- `archie-agent` goes: the skill, its manual page, its README entry and the Archie Persona install group. The bundle is eighteen skills, five of them user-only.
- The manual's page on connecting a harness goes. Each manual page's "Archie mode" section goes, and the manual says once, in its structure page, that another skill may keep the plan.
- `CONTEXT.md` carries the term **Keeper**.
- ADRs keep the names that were true when they were written.

**Structure: the validator.**

- The plan block is pinned: the eleven skills carry it verbatim, and no other skill carries its heading.
- The capitalised word "Archie" fails in any skill's markdown, frontmatter, references and code fences included. The lowercase `archie-` names and `.archie/` pass, and so do the installer display names, which are not markdown. The lines that use the word for the bundle are reworded.
- The checks on the old block, on Agents and on the MCP's tool names go, as the ban covers them. The check that `archie-setup` links its bindings goes too, and `archie-architect` is checked for linking the list of needs.
- The roster and every count of skills go from nineteen to eighteen.

**Writing.** Every engineer loads `/archie-writing-for-agents` and reads its `SKILL.md` and `SKILL-MECHANICS.md` in full before the first edit, and writes every skill, reference and manual change by it. The dispatch says so, and the engineer's report confirms it.

**Dependencies.** None added or removed.

## Testing Decisions

**Seam: not applicable.** The repo has no integration harness, so this leaf has no closing Task.

- Every Task leaves `node scripts/validate-skills.mjs` passing. It already checks every skill, manual page, link and install group.
- The Task that changes the validator shows each new check failing on a deliberately broken copy: a drifted block, a missing block, the word "Archie" in a skill body, and one in a reference file. The broken copies are not committed.
- The careful read of every changed skill is `/archie-review`'s, on both axes, before the merge.
- Prior art: the pinned guard sentence and the pinned block the validator already compares across skills.

## Out of Scope

- Archie's own `archie` and `archie-agent` skills, and how the Bridge installs them: the archie repo's `bridge-ships-skills`.
- How a keeper places a part of a plan or a state. That is the keeper's judgement.
- Moving a plan, a glossary or ADRs from one home to the other.
- Renaming the bundle, the prefix or the folder.
- A trial run in Archie before the merge, and automated tests that run agents through the skills.
- Any change to the flow itself: its steps, its interviews, its review and its grades stand.

## Further Notes

- **The merge waits** for a published Bridge that ships both `archie` and `archie-agent`. The build does not, and the PR body says so.
- **What this needs from Archie's `archie` skill**, whose Epic is still unscoped: a description that says it keeps plans and lasting knowledge, a clear yes or no on whether a piece of work is its own, and the parts of a plan kept with their headings and markers intact, since the skills read the planning step off them.
- With no trial run, the first real proof in Archie is the first feature planned there after the merge. Fixes from it are follow-ups.
- ADR-0027 carries the decision and the rule on what stays where. ADR-0026 still holds for routing on content and owning the layout.
