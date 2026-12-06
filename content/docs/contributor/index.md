---
title: Contributor guide
nav_order: 5
has_children: true
permalink: /contributor/
---

# Contributor guide

For people changing Sqiril itself. If you want to test your own web app with Sqiril, you want the [Developer guide]({% link developer/index.md %}) instead. This section explains how Sqiril is built.

| Page | What it covers |
|---|---|
| [Architecture]({% link contributor/architecture.md %}) | Processes, the window and its layers, how a request flows through the app |
| [MCP server and tools]({% link contributor/mcp.md %}) | How coding agents connect, development mode, the tool list |
| [Test runner internals]({% link contributor/test-runner.md %}) | How steps find targets, wait, click and report; the markdown parser |
| [Data and storage]({% link contributor/data.md %}) | The database, the data folders, migrations |
| [Security model]({% link contributor/security.md %}) | Approvals, command rules, token and file protection, what is isolated |
| [The renderer]({% link contributor/renderer.md %}) | The React UI, the `window.sqiril` bridge, the `sqiril://` pages |
| [Contributing]({% link contributor/contributing.md %}) | Running, testing, conventions, adding a feature |
| [Decisions]({% link contributor/decisions.md %}) | Why things are the way they are |
| [Module reference]({% link contributor/modules.md %}) | Every source file, generated from its header comment |
| [Build, install and release]({% link contributor/releasing.md %}) | Installers and signing |
| [Site knowledge rules]({% link contributor/site-knowledge-rules.md %}) | The checklist a learned flow must pass |

## Stack

| | |
|---|---|
| Shell | Electron 45 (ESM main process in `src/main`, preload in `src/preload`) |
| UI | React 19 and TypeScript, Vite through electron-vite, Tailwind CSS 4, shadcn components on Base UI |
| Storage | SQLite through Node's built-in `node:sqlite` |
| Agent link | `@modelcontextprotocol/sdk` (Streamable HTTP, JSON mode) |
| Extensions | `electron-chrome-extensions` |
| Packaging | electron-builder (AppImage, deb, pacman, rpm, dmg, NSIS) |
