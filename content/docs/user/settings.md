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
| Addresses and cards | | Saved addresses and payment cards to fill checkout forms; see [Browsing]({% link user/browsing.md %}#fill-in-addresses-and-cards) |
| Show the Sqiril bar when I select text | on | Ask, Explain, Summarize, Translate on selected text |
| Learn from chats | on | Update the Brain, tips and flows after tasks |
| Remember pages | off | Save pages you read to the Brain automatically |
| Default browser | | Make Sqiril the app that opens web links |
| Check for updates automatically | on | Looks for a new version at start and every 6 hours; installs only when you click |
| Tell me when Sqiril crashes | off | A notification after a crash, so you can [report it](#problem-reports) |
| Site permissions | | See and reset what each site is allowed to use |

### Updates

Settings › Browsing shows your version and **Check now**. When a newer version is out, an **Update** button appears in the toolbar too. It downloads the installer for your system from the site's releases and checks it against the checksum GitHub lists. What happens next depends on how you installed Sqiril:

- **Windows:** **Restart to update** installs the new version and starts it.
- **AppImage:** **Restart to update** replaces the AppImage file and starts the new one.
- **.deb:** **Install** opens the package in your software installer. You can also run the `sudo apt install` command that Settings shows.
- **macOS:** **Install** opens the disk image. Drag Sqiril Browser into Applications, replacing the old one, then reopen it.

Pre-release versions (such as `0.2.1-beta`) are offered only if you already run a pre-release.

### Problem reports

Sqiril keeps a short list of its own crashes and errors on your computer: the last 20, with repeats counted. **Show** lists them and the bin clears them. Nothing is sent anywhere by itself.

To report a problem, add a note about what you were doing and press **Report on GitHub** (or More menu › **Report a problem…**). It opens a new GitHub issue in a tab, filled in with your note, your Sqiril version and system, and the recorded problems. Read it, change anything, and submit it if you are happy with it; you need a GitHub account. Turn on **Tell me when Sqiril crashes** to get a notification after a crash, at most one every 10 minutes.

## Profiles

Separate browsers for work, home and more. Create a profile, open one in its own window, or switch. A profile has its own cookies, history, bookmarks, passwords, Brain and settings. See [Privacy]({% link user/privacy.md %}#profiles).

## Chrome Extensions

Add an unpacked extension (a folder with `manifest.json`), remove one, or hide its toolbar button. Extensions from the Chrome Web Store are added from their store page; see [Browsing]({% link user/browsing.md %}#extensions).

## Site knowledge

What the Copilot knows about each website: guides, flows and shortcuts. Open a site to read, edit or delete them. **Published by websites** lists the guides sites publish about themselves, with a switch for all of them and one per site. See [Brain, flows and site knowledge]({% link user/brain-and-flows.md %}).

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
| `--connect[=agent]` | Register Sqiril with the coding agents on this computer (or one: `claude-code`, `codex`, `antigravity`, `opencode`) and exit. The agent then starts Sqiril by itself, hidden, in the `dev` profile |

Settings are stored in your profile's database. The connection token is stored but never shown in the UI.
