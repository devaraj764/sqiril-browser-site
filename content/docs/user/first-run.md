---
title: First run
parent: User guide
nav_order: 1
---

# First run
{: .no_toc }

This page takes you from nothing to a browser that is set up the way you like it. It takes about five minutes.

1. TOC
{:toc}

## 1. Install

Follow [Getting started]({% link getting-started.md %}). When it finishes you have a **Sqiril Browser** entry in your applications menu (Linux), your Applications folder (macOS) or your Start menu (Windows).

The builds are not signed yet, so the first start asks once. On a Mac open **System Settings › Privacy & Security** and press **Open Anyway** ([more]({% link user/troubleshooting.md %})). On Windows choose **More info**, then **Run anyway**.

## 2. Open it

The first time Sqiril starts it opens the **Welcome setup** page. It is also reachable later at `sqiril://welcome`. The row of steps at the top (Welcome, Import, Search, Copilot, Done) is clickable, so you can jump between them and come back.

### Welcome

A short introduction. Press **Next**.

### Import: bring your stuff from Chrome

If Chrome is installed, Sqiril lists your Chrome profiles (the name and the signed-in account email). Pick one and choose what to copy:

- **Bookmarks**, including folders, and your **home page**
- **History**: the last 90 days, plus the addresses you typed and what you searched
- **Search engine**: your Chrome default
- **Extensions**: the ones you installed from the Chrome Web Store

Chrome is only read and never changed. Passwords and sign-ins are not copied (see [Privacy]({% link user/privacy.md %}) for why and how to bring passwords over with a CSV file). Close Chrome first: it locks its files while it runs, and the import tells you to close it if so. You can skip this step and do it later in **Settings › Import and export**.

### Search: your search engine

The engine used when you type words in the address bar. DuckDuckGo is the default. The choices are DuckDuckGo, Google, Bing, Brave Search, Startpage, Ecosia, Qwant, Yahoo, Perplexity and Wikipedia. If you imported a custom engine from Chrome the step says so. Change it any time in **Settings › Browsing**.

### Copilot: connect an AI helper

The Copilot runs on an AI app **already installed on your computer** and uses your sign-in there. Sqiril never asks for an API key.

The step lists the supported apps. Each card shows whether Sqiril found the command and which version, with the install command if it did not:

| App | Command it looks for | Install |
|---|---|---|
| Claude Code | `claude` | `npm install -g @anthropic-ai/claude-code` |
| Codex | `codex` | `npm install -g @openai/codex` |
| Antigravity | `agy` | install Antigravity from antigravity.google (it provides the `agy` command) |
| OpenCode | `opencode` | `curl -fsSL https://opencode.ai/install \| bash` |

Select the app you want. If it is not installed, an **Install** button appears on its card:

- **Claude Code** and **Codex**: Sqiril runs the `npm install -g …` command for you. This needs Node.js (npm) on your computer.
- **OpenCode**: Sqiril runs its install script on macOS and Linux; on Windows the button opens its download page.
- **Antigravity**: the button opens its download page, because it is a desktop app you install yourself.

While it installs, the button shows **Installing…**; a failure shows what went wrong and a plain next step (for example, if npm cannot write to its global folder). You can still use the copy button to run the command yourself in a terminal. Either way, open the app once in a terminal to sign in, then press **Check again**. If Sqiril still cannot find it, restart Sqiril so it picks up your updated `PATH`. Pick the one you want to use. If you use none of them, skip it: the browser works fully without the Copilot.

### Done

A short list of tips (ask the Copilot with `Ctrl+E`, select text on any page, and repeated jobs become flows) and a button to **make Sqiril your default browser**, so web links from other apps open in it.

## 3. Check it works

1. Type a web address in the bar at the top and press Enter.
2. Press `Ctrl+T`: a new tab opens with tiles for the sites you visit most.
3. If you set up the Copilot, press `Ctrl+E`. The chat panel opens on the right. Type *"What is this page about?"* with a page open and send it.

## 4. Things worth setting now

| Do this | Where |
|---|---|
| Show the bookmarks bar | **Settings › Browsing** |
| Choose how the Copilot handles terminal commands | **Settings › Sqiril Copilot** (leave it on *Ask me*) |
| Turn learning from chats off if you do not want it | **Settings › Browsing** |
| Make a separate profile for work | **Settings › Profiles** |

Everything is explained in the rest of the [User guide]({% link user/index.md %}).

## Using Sqiril to test your own web app?

You do not need the Welcome setup for that. Go to the [Developer guide]({% link developer/index.md %}).
