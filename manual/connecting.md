# Connecting a harness to Archie

A session works out whether it plans in Archie, and in which Project: a Task key settles it, and otherwise the reference, the folder, the conversation and the Projects in the Index decide, and the skills ask when that leaves them unsure (ADR-0129 in the archie repo). They read the Projects and their descriptions from the Index, which the `get_index` operation returns through the MCP server's `execute_read`, and a Project's full description through `get_project`, so the harness must have the server connected. To have a folder bind without being asked, say in the Project's description where its work lives. Nothing is written into the repo, so every clone and worktree binds the same way. No Project fitting, or no connected server, means the skills plan on files. Connecting is manual, once per machine: the bundle ships no server config, because the deployment URL is yours. The endpoint is the `mcp` path on the deployment's site URL, written `<url>` below.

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

A session acts as the Agent [`/archie-agent`](skills/archie-agent.md) named, its helpers included, or as Archie when none is loaded, so the board shows who did the work. Which Task a session works never changes who it is: the workflow skills carry only a workflow, and an Agent's instructions say what it does (ADR-0117 in the archie repo).

The skills find their way in the flows by description: every Type and Label a step needs is the one in the Index whose description fits it, and every Status the one in its Workflow whose description fits it. The Index names each Type's Workflow and carries no Status, so a Status is found through the `get_workflow` operation, which reads a Workflow's Statuses by its name or by a Task's key. When no row clearly fits, or several do, the skill stops and asks rather than guessing. How each row is read and written is in the descriptions of the operations the server's `discover` serves, so the skills carry no Archie how-to beyond the operations they name (ADR-0119 and ADR-0123 in the archie repo).

## Checking it

In a session, a connected harness lists an `archie` server and its three tools: `discover`, `execute_read` and `execute_write`. `/archie-setup` checks for it, and gives the lines above when it is missing.
