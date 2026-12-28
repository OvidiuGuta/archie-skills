# Connecting a harness to Archie

A session works out whether it plans in Archie, and in which Project: a Task key settles it, and otherwise the reference, the folder, the conversation and the Projects in the Index decide, and the skills ask when that leaves them unsure (ADR-0129 in the archie repo). They read the Projects and their descriptions from the Index, which the `get_index` operation returns, and a Project's full description through `get_project`, both run from a script in the Archie MCP server's `execute_read`, so the harness must have the server connected. To have a folder bind without being asked, say in the Project's description where its work lives. Nothing is written into the repo, so every clone and worktree binds the same way. No Project fitting, or no connected server, means the skills plan on files. Connecting is manual, once per machine: the bundle ships no server config, because the deployment URL is yours. The endpoint is the `mcp` path on the deployment's site URL, written `<url>` below.

## Claude Code

```sh
claude mcp add --transport http archie <url>/mcp
claude mcp login archie
```

`claude mcp list` shows the server and whether it is signed in. Add `--scope user` to the first line to share the server across every folder on the machine.

## Codex

Add the server to `~/.codex/config.toml`, then sign in:

```toml
[mcp_servers.archie]
url = "<url>/mcp"
```

```sh
codex mcp login archie
```

`codex mcp list` shows the server.

## Signing in

The server answers an unsigned request with a challenge, and the harness opens the browser on Archie's sign-in: the same account as the web app. The harness registers itself as an OAuth client on first sign-in, and the token it holds is the human's. A token expires after a day and the harness refreshes it on its own; a revoked grant stops working at that expiry.

## Who a session acts as

A session Archie started for an Agent acts only as that Agent, and so does every T3 thread that comes from one (ADR-0153 in the archie repo). Your own acts as the Agent [`/archie-agent`](skills/archie-agent.md) named, or as Archie when none is loaded. Helpers act as their session does, so the board shows who did the work. Which Task a session works never changes who it is: the workflow skills carry only a workflow, and an Agent's instructions say what it does (ADR-0117 in the archie repo).

In Archie the tree's files are parts of Tasks: `epic.md` is an Epic's body, `spec.md` its `## Spec` section, a task file a Task's body and a child directory a child Epic, so the skills read the same markers in a body as in a file.

Every Type, Label and Status a step names binds to a row of the human's flows by its description. A Type or Label binds to the one in the Index whose description fits; with none, the skill stops and names `/archie-setup`, since it creates nothing without it. A Status binds to the one in its Workflow whose description fits the move, or else to the only Status in the group the step names, so a bare `To do / In progress / Done` Workflow works with blank descriptions. With neither, the skill skips the move and says so in its report: the work reads its state off content, so a missed move never blocks it. With several fitting, the skill asks in one line. The Index names each Type's Workflow and carries no Status, so a Status is found through the `get_workflow` operation, which reads a Workflow's Statuses by its name or by a Task's key. How each row is read and written is in the descriptions of the operations the server's `discover` serves, so the skills carry no Archie how-to beyond the operations they name (ADR-0119 and ADR-0123 in the archie repo).

## Checking it

In a session, a connected harness lists an `archie` server and its three tools: `discover`, `execute_read` and `execute_write`. `/archie-setup` checks for it, and gives the lines above when it is missing.
