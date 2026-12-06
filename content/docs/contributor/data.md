---
title: Data and storage
parent: Contributor guide
nav_order: 4
---

# Data and storage
{: .no_toc }

1. TOC
{:toc}

## Folders

`data-dir.js` sets Electron's `userData` to `<appData>/sqirilbrowser`, or `sqirilbrowser-<profile>`. `<appData>` is `~/.config` on Linux, `~/Library/Application Support` on macOS and `%APPDATA%` on Windows. Data from the old `navibrowser` name is moved over once at startup.

| Path under `userData` | What |
|---|---|
| `sqiril.db` | everything Sqiril stores itself (below) |
| `mcp.json` | the MCP address and token while the external server runs |
| `site-knowledge/<host>/` | per-site folder: `site.json`, `GUIDE.md`, `flows/`, `shortcuts.json`, `tests/` |
| profile data | cookies and site storage, kept by Electron |

Screenshots go to the user's Pictures folder under `Sqiril Browser`.

## The database

`db.js` opens one SQLite file with `node:sqlite` and runs `MIGRATIONS` in order, tracking the version in `PRAGMA user_version`. Each migration runs in a transaction. The file is created with owner-only permissions (`private-file.js`) because it can hold the encrypted API key and the connection token.

| Table | Module | Holds |
|---|---|---|
| `settings` | `settings.js` | key and JSON value |
| `chats` | `chats.js` | saved chats |
| `knowledge` | `knowledge.js` | episodes, saved pages, saved data and documents |
| `entities`, `relations`, `keywords`, `mentions` | `memory.js` | the memory graph |
| `history`, `typed` | `history.js` | visits, and what was typed in the address bar |
| `bookmarks` | `bookmarks.js` | one row per address |
| `downloads` | `downloads.js` | the downloads list |
| `permissions` | `permissions.js` | site permission answers |
| `passwords`, `password_never` | `passwords.js` | encrypted logins, and sites never to save |
| `sites` | `sites.js` | tiles on the new-tab page |
| `session_tabs` | `session-tabs.js` | tabs to reopen |
| `usage` | `usage.js` | tokens and cost per day, provider and model |
| `site_zoom` | `index.js` | zoom per host |
| `extensions`, `ext_hidden` | `extensions.js` | loaded extension folders, hidden toolbar buttons |
| `site_packs` | `site-knowledge.js` | enabled site knowledge folders |
| `tasks` | `schedule.js` | recurring tasks |

## Adding a table or a column

Append a new string to `MIGRATIONS` in `db.js`. Never edit an earlier one: databases in the field have already run it. Keep the migration idempotent in spirit (one `CREATE` or `ALTER`), then add the module that reads and writes it. Use prepared statements, and `ESCAPE '\\'` with an escaped pattern for any `LIKE` on user text (see `history.js`).

## Secrets

- Passwords are encrypted with Electron's `safeStorage` (the OS keyring) and stored as base64. On Linux, saving is refused unless the backend is a real keyring (not `basic_text`).
- The external MCP token is stored in settings and never sent to the UI (`SECRET_KEYS`).
- Passwords are never exported (`transfer.js`).
