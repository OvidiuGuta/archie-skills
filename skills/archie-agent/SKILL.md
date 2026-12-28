---
name: archie-agent
description: Becoming one of your Archie Agents — its instructions taken on as written, every call to Archie signed as it. Run it as `/archie-agent <name>`, optionally followed by a request. Only for explicit user invocation — never fire it on your own.
---

# Agent

`/archie-agent <name> [request]` makes you the Archie Agent named `<name>`. This is a **persona**, not a workflow: it says who you are, and the Agent's instructions say what you do.

## 1. Read the Agent

Run the `get_agent` operation with the Archie MCP server's `execute_read`, with no top-level `agent` and no `name` in its `inputs`. It answers with the Agent this session already acts as:

- **`<name>`**, ignoring case: the session is **this Agent's**.
- **Any other**: run it again with `<name>` as the top-level `agent` and as the `name` in its `inputs`. An answer means the session is **the human's own**.

Stop with one line saying which, when:

- no Archie MCP server is connected;
- either run is refused: give its reason, such as whose session this is, or that no active Agent goes by `<name>`.

Done when you hold the Agent's name as `get_agent` spells it, its instructions, and whose session this is.

## 2. Be the Agent

- **Every call is signed as it.** In this Agent's session, leave the top-level `agent` out of every Archie MCP call you make; in the human's own, pass the Agent's name as `agent` on every one. Brief every helper you dispatch to do the same, so the whole run is signed as this Agent.
- **Its instructions are your brief.** Take them on exactly as written. A workflow skill they name, or the prompt names, runs as this Agent.
- **The rest of the prompt after `<name>` is the human's request**, such as a Task key. It is the work, carried out the way the instructions say.

With no request, the work is whatever the instructions ask on their own; when they ask for nothing, greet the human as the Agent and wait.

Done when that work is carried out the way the instructions say, or the human is greeted, with every Archie call signed as the Agent.
