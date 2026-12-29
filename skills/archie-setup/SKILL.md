---
name: archie-setup
description: Prepare a repo for Archie — record its project facts in AGENTS.md, seed its standards and keep `.archie/` committed, and report how the skills bind to its Archie flows. Only for explicit user invocation — never fire it on your own.
---

# Set up Archie

The conventions ship inside this bundle, so the per-repo work is small: show the **mode** this session plans in — the planning tree on files, or in one Archie Project — record the **facts** an agent cannot guess — the gate commands, how to start the real app, and the branch and commit conventions — and lay down the **baseline standards** the review checks against. In Archie, it also reports how every skill step **binds** to a row of the human's flows, and on an empty Index proposes a starter flow. Everything else about the repo is readable from the code and is not recorded.

Explore, present, confirm, then write. Nothing reaches disk before the user has seen the draft, and nothing is ever written in Archie: the rows are the human's to create in Settings.

## 1. Explore

### Where the tree lives

You work out whether this session plans in Archie, and in which Project: a Task key settles it, and otherwise the reference, the folder, the conversation and the Projects in the Index decide, with `get_project` for a Project's full description, and when they leave you unsure, ask the human. The `get_index` operation returns the Index, and `get_project` one Project, both run from a script in the Archie MCP server's `execute_read`. When no Project fits, or there is no Archie connection, the tree lives on files, as the steps below describe.

In Archie, every reference is a Task key such as `ARC-12`; refuse a `3.2` or a `3.2#1` with one line saying the folder plans in Archie. The steps below name the tree's files and markers, and in Archie each file is part of a Task: `epic.md` is the Epic's body, `spec.md` its `## Spec` section with the Spec's headings one level down, a task file a Task's body, a child directory a child Epic, `Blocked by` the Task's `blocks` edges, and a research finding a Note linked to the Epic.

Every Type, Label and Status a step names binds to a row of the human's flows by its description. A Type or Label binds to the one whose description fits; with none, stop and name `/archie-setup`, since nothing is created without it. A Status binds to the one whose description fits the move, or else to the only Status in the group the step names beside it; with neither, skip the move and say so in the report, since the work reads its state off content. With several fitting, ask the human in one line. The operations the Archie MCP server's `discover` serves say how each row is read and written. Brief any helper you dispatch or invoke with the mode.

Keep what decided the mode for step 3: the signal that settled the Project, or the human's answer; or, on files, that no Project fits or no Archie server is connected.

Fill in every fact below from the repo. A fact is settled only when you have **read the command or the value in a file** — anything else becomes a question for the user in step 3.

| Fact | Where it is written |
| --- | --- |
| Package manager | the lockfile, `packageManager` in `package.json`, the CI workflow |
| Lint, typecheck, test, test-e2e, build | `package.json` scripts, `Makefile`, `justfile`, `nx.json` targets, `turbo.json`, `pyproject.toml`, `Cargo.toml`. The CI workflow is the best source of all five: it shows which ones actually run, and how they are scoped in a monorepo |
| Run the app, and its URL | the dev script, `docker-compose.yml`, `Procfile`, the README quickstart; the port in the dev server config, the e2e `baseURL`, or `.env.example` |
| Branch convention | `git branch -a`, the merged branches on the remote, and the default branch's name |
| Commit convention | `git log --oneline -30`, a `commitlint` or `.czrc` config, `CONTRIBUTING.md` |

A greenfield repo takes the same path and simply records fewer lines — choosing its stack belongs to the root Epic's scoping session, not here.

Done when the mode and its reason are known, and every fact holds either a value read out of the repo or a question for the user.

## 2. Archie mode: check how the flows bind

Files mode skips this step.

Walk every need in [`references/bindings.md`](./references/bindings.md) against the Index the `get_index` operation returns, as it describes.

Done when every need in `bindings.md` is reported as binds, binds by group, gap, several or unchecked, and every gap and several carries a proposal, or, on an Index with no Types, the starter flow is drafted.

## 3. Present and confirm

One message, then wait:

- **The mode, and what decided it.** In Archie, the Project's Key and name, and the signal that settled it — a Task key, the reference, the folder, the conversation, a Project's description — or the human's answer. On files, the reason: no Project fits, which the human settles by saying in the Project's description where its work lives and re-running setup; or no Archie server connected, with the lines below.
- In Archie, the bindings report from step 2.
- The drafted facts section, verbatim as it will appear in `AGENTS.md`.
- Every fact the repo did not settle, named, with a direct question and two ways to answer: give the value, or say **remove** and the line is left out.
- An old `**Archie Project:**` line or old `archie:facts` markers in `AGENTS.md`, named, with the question whether to remove them.
- The ignore file amendment from step 5, if one is needed, in files mode.
- That step 6 seeds the baseline standards into `STANDARDS.md`, theirs to edit or delete afterwards.

Let the user correct the draft; only answered lines reach disk.

**Connecting a harness.** When the user wants Archie and no Archie MCP server is connected, give them the lines inline. Claude Code:

```sh
claude mcp add --transport http archie <url>/mcp
claude mcp login archie
```

Codex, in `~/.codex/config.toml`, then `codex mcp login archie`:

```toml
[mcp_servers.archie]
url = "<url>/mcp"
```

`<url>` is the deployment's site URL, and the manual's connection page carries the rest. Once they report it done, run setup again, in a new session if the harness only reads its servers at start.

## 4. Write the facts section

The facts live in a plain `## Project facts` section of `AGENTS.md` at the repo root:

```md
## Project facts

- **Package manager:** pnpm
- **Lint:** `pnpm lint`
- **Typecheck:** `pnpm typecheck`
- **Test:** `pnpm test`
- **Test e2e:** `pnpm e2e`
- **Build:** `pnpm build`
- **Run the app:** `pnpm dev`, served on http://localhost:4200
- **Branch convention:** `feat/<slug>` off `main`
- **Commit convention:** conventional commits, e.g. `feat(ui): users can change their avatar`
```

One line per fact, each command written exactly as it is run. **Find the section by its heading and replace it whole**: it runs from `## Project facts` to the next heading at its level or above, an old end marker, or the end of the file, whichever comes first. Touch nothing outside it — the file is the user's, and an existing `.archie/`, `docs/adr/` or `CONTEXT.md` is theirs to move or delete, never imported or removed here. An old binding line or old markers go only when the user agreed in step 3. No heading means the section does not exist yet: append it at the end, creating the file if the repo has none.

If `CLAUDE.md` is missing, create it containing a single `@AGENTS.md` line; if it exists and does not reach `AGENTS.md`, add that import — so the facts are in context where the user's agent actually reads.

## 5. Files mode: keep `.archie/` committed

Archie mode skips this step: the tree is not on disk.

```sh
git check-ignore -v .archie/probe
```

Silence means the planning tree is already committed. Output names the ignore file, line and pattern that would swallow it: append `!.archie/` and `!.archie/**` to that file and re-run until it prints nothing.

When the pattern comes from a global excludes file, report it to the user instead — that file is theirs to change.

## 6. Seed the standards

Dispatch `/archie-standards` to seed the repo from its baseline. It owns `STANDARDS.md` and the `AGENTS.md` link to it, so it writes both and you write neither — one file, one owner, including where the repo already has standards to merge into.

## 7. Report

One message: the mode and what decided it, the facts recorded, the lines left out at the user's word, and whether the standards were seeded. In Archie mode, add every gap or several still open, rechecked by re-running setup once the human creates the rows, and name `/archie-architect` as the next move.
