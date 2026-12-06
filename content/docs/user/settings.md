---
title: Settings reference
parent: User guide
nav_order: 7
---

# Settings reference
{: .no_toc }

Open Settings with `Ctrl+,`, **More menu › Settings**, or `/settings` in the chat. The list on the left has eight pages.

1. TOC
{:toc}

## Sqiril Copilot

Who runs the assistant, and how.

| Option | Default | What it does |
|---|---|---|
| Provider | Claude Code | Which agent runs the Copilot: Claude Code, Codex, Antigravity or OpenCode. Each card shows whether the command was found and its version; **Check again** re-detects it. |
| Model | the agent's default | An optional model per provider |
| Terminal access for Sqiril Copilot | Ask me (recommended) | *Ask me* asks before each command; *Run commands without asking* does not. Commands that are always risky still ask. |
| Saved command permissions | none | The commands you chose **Always allow** for; remove any here |

## Usage

What the Copilot has used: tokens and, where the agent reports it, cost, per day, provider and model.

## Browsing

Start-up, privacy, passwords and site permissions.

| Option | Default | What it does |
|---|---|---|
| Search engine | DuckDuckGo | One of ten, or one imported from Chrome |
| Home page | `https://duckduckgo.com` | A web address |
| Reopen my tabs when Sqiril Browser starts | on | Restore last time's tabs |
| Save memory by putting unused tabs to sleep | on, after 15 minutes | Sleeping tabs reload when you click them |
| Show the bookmarks bar | off | A row of bookmarks under the toolbar |
| Block ads and trackers | on | Blocks requests to a built-in list of ad and tracking hosts |
| Offer to save passwords | on | Ask to save a login when you submit a form |
| Show the Sqiril bar when I select text | on | Ask, Explain, Summarize, Translate on selected text |
| Learn from chats | on | Update the Brain, tips and flows after tasks |
| Remember pages | off | Save pages you read to the Brain automatically |
| Default browser | | Make Sqiril the app that opens web links |
| Site permissions | | See and reset what each site is allowed to use |

## Profiles

Separate browsers for work, home and more. Create a profile, open one in its own window, or switch. A profile has its own cookies, history, bookmarks, passwords, Brain and settings. See [Privacy]({% link user/privacy.md %}#profiles).

## Chrome Extensions

Add an unpacked extension (a folder with `manifest.json`), remove one, or hide its toolbar button. Extensions from the Chrome Web Store are added from their store page; see [Browsing]({% link user/browsing.md %}#extensions).

## Site knowledge

What the Copilot knows about each website: guides, flows and shortcuts. Open a site to read, edit or delete them. See [Brain, flows and site knowledge]({% link user/brain-and-flows.md %}).

## Import and export

- **Import from Google Chrome**: bookmarks, history, home page, search engine and extensions. Never cookies or passwords.
- **Move your data**: export bookmarks and the Brain to a file, or import such a file on another computer or profile. Passwords are never exported.
- **Passwords**: import from a CSV file you exported from Chrome.

## Sqiril Browser MCP tools

Connect a coding agent to Sqiril so it can use the browser (used for [testing your own web app]({% link developer/index.md %})). It registers the Sqiril MCP server and installs the `sqiril-browser` skill into the agent, and shows whether each agent is connected.

| Option | Default | What it does |
|---|---|---|
| Keep the browser connection on | off | Keep the MCP server running outside development mode, so an external agent can connect any time |

## Development mode is not a setting

It is a command-line flag. See [Getting started]({% link getting-started.md %}).

| Flag | Effect |
|---|---|
| `--dev` or `--mcp` | Development mode: amber badge, Copilot sheet closed, MCP server on, narrowed tool list |
| `--headless` | Development mode with no window (for CI) |
| `--profile=name` | Use or create the profile `name` |

Settings are stored in your profile's database. The connection token is stored but never shown in the UI.
