---
title: Platforms
parent: Developer guide
nav_order: 10
---

# Platforms
{: .no_toc }

1. TOC
{:toc}

Sqiril is an Electron app, so the browser, the test runner, the markdown format and the MCP tools are the same on Linux, macOS and Windows.

{: .warning }
Only Linux has been run by hand so far. Windows and macOS are covered by unit tests and by a CI workflow (`platforms`) that builds the app, starts it headless and runs a smoke test and a real-input test in a visible window on all three. Check the workflow's results before relying on a platform.

## What is generic

- **Tests and flows on a web page** (click, type, expect text, console and network checks) behave the same everywhere, because the page runs in Chromium.
- **The markdown test format** has no paths, shells or OS names. A `.md` test written on Linux runs unchanged on a Mac or Windows runner.

## What is handled per system

| Area | Linux | macOS | Windows |
|---|---|---|---|
| Data folder (`mcp.json`, database) | `~/.config` | `~/Library/Application Support` | `%APPDATA%` |
| Token files | mode `0600` | mode `0600` | locked to your user with `icacls` |
| Window controls | OS buttons, drawn overlay | traffic lights with room in the tab strip | drawn overlay |
| Menu bar | none | own app menu (no `Cmd+H`, `Cmd+W` or `Cmd+R` clashes) | none |
| Shortcut labels | Ctrl | ⌘ ⇧ ⌥ | Ctrl |
| Agent CLIs | started by name | started by name | `.cmd` wrappers resolved without a shell |
| Terminal commands | `/bin/sh` | `/bin/sh` | `cmd.exe` |
| Import from Chrome | `~/.config/google-chrome` | `~/Library/Application Support/Google/Chrome` | `%LOCALAPPDATA%\Google\Chrome\User Data` |
| Headless | wrap with `xvfb-run -a` | no wrapper needed | no wrapper needed |
| Installer | AppImage, `.deb`, `.pacman`, `.rpm` | dmg | NSIS |

## Known gaps

- **Signing:** installers are unsigned until you add certificates, so Gatekeeper and SmartScreen warn on first run. See [Build, install and release]({% link contributor/releasing.md %}).
- **Hidden windows** drop real key presses and hover, so Sqiril falls back to script events there. Use a visible window (or a virtual screen on Linux) for tests that depend on real input.
- **File pickers and native dialogs** are not driven.
- **Saved passwords** use the system keyring. On Linux without a real keyring, saving is refused.
- **Closing the last window** quits the app on every system, including macOS.
