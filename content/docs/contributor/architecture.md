---
title: Architecture
parent: Contributor guide
nav_order: 1
---

# Architecture
{: .no_toc }

1. TOC
{:toc}

## Processes

| Process | Code | Role |
|---|---|---|
| Main | `src/main/index.js` and its modules | Node inside Electron. Owns the window, the tabs, the database, the agents, the MCP server and the test runner. Almost all behaviour is here. |
| UI | `src/renderer` | The React app that draws the toolbar, tab strip, chat panel and the `sqiril://` pages. Talks to main only through `window.sqiril`. |
| Page | one `WebContentsView` per tab | The website. Sandboxed, context-isolated, no Node. A normal tab gets `src/preload/autofill.js` (isolated world); a private tab uses a separate session partition. |

## The window and its layers

The window is a `BaseWindow` with a hidden title bar. Three kinds of views are stacked inside it:

1. **The UI view**: the React app, drawn across the whole window.
2. **One page view per tab**: only the active tab's view is visible, placed under the toolbar and left of the chat panel.
3. **The menu layer** (`sqiril://menu`, `web-menu.js`): a transparent view added on top while a menu is open, so menus drawn with the app's own UI (shadcn) can cover web content like a native menu would.

A native page view is always drawn above the React UI. Anything in the UI that must appear over the page (the address-bar suggestions, the store bar) therefore has a rule: `ui:overlay` hides the active page view and the UI shows a snapshot image of it behind the dropdown (`overlay:snap`). When you add a dropdown that overlaps the page, use that path or the menu layer. Plain CSS `z-index` cannot cover a native view.

## Custom protocol

`sqiril://` is registered as a standard, secure scheme. It serves the app's own pages (`settings`, `welcome`, `knowledge`, `newtab`, `history`, `downloads`, `bookmarks`, `clear`, `passwords`, `packs`), the menu layer, the error page (`error-page.js`, no scripts) and screenshots (`sqiril://shots/<file>.png`).

## Request flow: a click from a coding agent

```
agent --MCP/HTTP--> mcp-server.js --> tools.js / webtest.js
                                         |
                       page-tools.js: snapshot, numbered elements
                                         |
                    wc.sendInputEvent (real mouse/keys), script fallback
                                         |
                                  the tab's WebContents
```

1. `mcp-server.js` checks the bearer token and the `Host` header, then maps the MCP call to a tool.
2. `tools.js` (browser tools shared by every kind of agent) or `webtest.js` (test and look tools) runs it against the active tab's `WebContents`.
3. `page-tools.js` builds the page snapshot: interactive elements numbered so the agent says "click 7", not "click `div > button:nth-child(3)`".
4. Real input goes through `sendInputEvent`; if the page never saw it (hidden window), a script event is used instead.

## Request flow: the in-app Copilot

`ipcMain.on('agent:run')` in `index.js` calls `cli-agent.js`, which starts a **local MCP server for that run** and spawns the user's coding agent CLI (`claude`, `codex`, `agy`, `opencode`) configured to talk only to it. The agent uses Sqiril's own tools; its own shell and file tools are turned off, so the only terminal is Sqiril's approval-gated `run_command`. Events stream back to the chat panel. When the task ends, `learn.js` updates the Brain, tips and flows in the background.

## Startup flags

Parsed in `index.js` and `profiles.js`:

| Flag | Meaning |
|---|---|
| `--profile=name` | Use the data folder `sqirilbrowser-name` |
| `--dev`, `--mcp` | Development mode: MCP server on at a fixed port, narrowed tool list, amber badge |
| `--headless` | Development mode, no window; keeps timers running in a hidden page |

`data-dir.js` must be the first import: it sets Electron's `userData` path (and moves data from the old `navibrowser` name once) before anything opens the database.

## Where to look

- Tabs, navigation, menus, IPC handlers: `index.js`.
- Everything the agent can do: `tools.js`, `page-tools.js`, `webtest.js`.
- What is learned: `learn.js`, `memory.js`, `knowledge.js`, `site-knowledge.js`.
- The full list: [Module reference]({% link contributor/modules.md %}).
