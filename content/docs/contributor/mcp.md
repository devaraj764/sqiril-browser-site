---
title: MCP server and tools
parent: Contributor guide
nav_order: 2
---

# MCP server and tools
{: .no_toc }

1. TOC
{:toc}

`src/main/mcp-server.js` exposes the browser as MCP tools over HTTP, in stateless JSON mode (a new MCP `Server` per request, no SSE stream).

## Two uses

| Use | Started by | Port and token |
|---|---|---|
| **Per run** | `cli-agent.js`, for each Copilot task | random port, random token, closed when the run ends |
| **External** | `setExternal` in `index.js` (development mode, or Settings → keep the browser connection on) | fixed port `47821`, persistent token (`settings.externalToken()`), so an agent's saved config keeps working across restarts |

The external server writes `mcp.json` (`{ url, token }`) into the profile folder, protected with `private-file.js`.

## Protections

- Listens on `127.0.0.1` only.
- `Authorization: Bearer <token>` required (401 otherwise).
- The `Host` header must be `127.0.0.1:<port>` (a DNS-rebinding guard, 403 otherwise).
- Only `POST /mcp` is served.
- Sensitive actions still go through the user's approval dialog (`approvals.js`).

## Development mode

With `dev: true` the tool list is narrowed. These are removed from the list and refused if called: `remember`, `search_knowledge`, `read_knowledge`, `save_page`, `save_data`, `save_document`, `read_tabs`, `schedule_task`, `flow_progress`, `run_command`. An agent testing your app gets the browser and test tools, and nothing that touches the user's memory, saved pages, other tabs, schedules or terminal.

`quit_browser` exists only in development mode (it needs the `onQuit` callback and `dev`); `scripts/sqiril-test.mjs --quit` calls it.

## Tool groups

| Group | Tools | Defined in |
|---|---|---|
| Browse | `navigate`, `click`, `type`, `select_option`, `fill_form`, `scroll`, `back`, `wait`, `new_tab`, `switch_tab`, `close_tab`, `snapshot`, `screenshot` | `tools.js`, `page-tools.js` |
| Show me | `ask_user_to_record`, `replay_recording`, `list_recordings` (watch the user, play back with real input; passwords are never kept) | `recorder.js`, `recorder-steps.js` |
| Real input | `click_at`, `press_key`, `type_keys` (real mouse and key events, for canvas apps like Sheets), `read_sheet`, `copy_selection` | `input.js`, `grid.js` |
| Ask the user | `ask_user`, `confirm_with_user` | `tools.js` |
| Memory and knowledge (not in dev mode) | `remember`, `search_knowledge`, `read_knowledge`, `read_flow`, `flow_progress`, `save_page`, `save_data`, `save_document`, `read_tabs`, `schedule_task` | `tools.js` |
| Terminal (not in dev mode) | `run_command` | `tools.js` |
| Look | `console_log`, `network_log`, `storage` | `webtest.js` (`runDevTool`) |
| Test | `test_draft`, `test_save`, `test_run`, `test_show`, `test_list` | `webtest.js` (`TEST_TOOLS`) |
| Finish | `quit_browser` | `mcp-server.js` |

Each tool has a JSON Schema in its definition; the schema text is what the agent reads, so descriptions are written for the agent (for example the `expect` schema lists the valid options and says unknown ones are rejected).

## Adding a tool

1. Add the definition (`name`, `description`, `input_schema`) to `TOOLS` in `tools.js` (or `TEST_TOOLS` in `webtest.js` for a test or look tool) and the implementation next to it.
2. Decide if it is safe in development mode. If it touches personal data, add it to `DEV_BLOCKED` in `mcp-server.js`.
3. If it has side effects, ask through `confirm` (see [Security model]({% link contributor/security.md %})).
4. Add it to the `sqiril-browser` skill text in `skill.js` so agents know it exists.
5. Run `npm run docs:gen` if you changed a header comment.

## The agent skill

`skill.js` holds the text of the `sqiril-browser` skill and writes it into each agent's skills folder (`~/.claude/skills`, `~/.codex/skills`, `~/.config/opencode/skills`, `~/.agents/skills`). It also registers the MCP server with each agent (Claude Code with `claude mcp add --scope user`, Codex in `~/.codex/config.toml`, OpenCode in `~/.config/opencode/opencode.json`, Antigravity with `agy mcp add`).
