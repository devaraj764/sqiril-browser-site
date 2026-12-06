---
title: The Copilot
parent: User guide
nav_order: 4
---

# The Copilot
{: .no_toc }

1. TOC
{:toc}

The Copilot is an assistant in a side panel that can read the page you are on and do things in it for you, using the browser the way you would.

## Set it up

The Copilot runs on a coding agent **already installed on your computer**; Sqiril uses that app's own sign-in or subscription and never asks for an API key.

1. Install one of the agents (the commands are on [First run]({% link user/first-run.md %})): Claude Code, Codex, Antigravity or OpenCode.
2. Open it once in a terminal and sign in.
3. In Sqiril open **Settings › Sqiril Copilot**. Each agent has a card showing whether Sqiril found it and its version, with a **Check again** button. Choose the one you want.
4. Optionally pick a **model** for that agent. Leaving it empty uses the agent's own default.

Claude Code is the default provider. Some agents have limits; their cards say so (for example, which of their own tools are switched off while Sqiril drives them).

## Ask for something

Press `Ctrl+E`. The panel opens on the right. Type what you want and press Enter. The Copilot works in the tab you are looking at, and you watch it work: every action appears in the chat as it happens (what it opened, clicked, typed).

Things that work well:

| Ask | What happens |
|---|---|
| *"What is this page about?"* | It reads the page and answers. |
| *"Find the cheapest flight on this page."* | It scrolls and reads the results and tells you which. |
| *"Fill in this form with my details."* | It uses what it knows about you (see the [Brain]({% link user/brain-and-flows.md %})) and asks about anything it does not know. |
| *"Open the pricing page of this site and compare the plans."* | It navigates, reads, and summarizes. |
| *"Every morning, check whether the order shipped."* | It sets up a [scheduled task](#scheduled-tasks). |

### While it works

- You can **type another message** while it is running; it sees it with its next step, so you can correct it mid-task.
- **Stop** cancels the run, and any question it was waiting on.
- If it needs a decision only you can make, it **asks you in the chat** (with short options when it can). Answer there.
- Anything with side effects asks first (see [Approvals](#approvals-it-asks-before-it-acts)).
- **Keep browsing.** A task stays in the tab it started in, marked with a sparkle in the tab strip, so you can switch to other tabs while it works. Tabs it opens stay behind the one you are looking at. If you are in another tab or another app when it finishes, or when it needs an answer or an approval, you get a notification; click it to go to its tab. It brings its tab to the front only to take a screenshot, because a tab that is behind another cannot be captured.

### What it can do

On a page: read it (it sees the interactive elements as a numbered list rather than raw HTML), click, type, scroll, wait, go back, open, switch and close tabs, and take screenshots. Beyond the page: remember things, save pages and documents, schedule a recurring task, and, only if you allow it, run commands in your terminal.

It cannot act in a private tab's terminal, and it works in one tab at a time (the one you are on).

## Approvals: it asks before it acts

For a terminal command the chat shows what it wants to run and the folder, and offers:

| Choice | Meaning |
|---|---|
| **Allow once** | Run this one time |
| **Always allow** | Remember it. Offered only for simple, safe commands, saved as the command name (`git status`, never `git push`). Manage the list in Settings › Sqiril Copilot. |
| **Allow all this session** | No more questions until you quit Sqiril |
| **Deny** | Do not run it; the Copilot is told it was refused |

**Some commands always ask**, even if you chose Always allow or switched on automatic mode: recursive deletes, `sudo`, force-pushes and hard resets, formatting or writing to disks, shutting down, anything that reads `.ssh`, `.aws`, `.kube`, `.netrc` or a keychain, `curl … | sh`, and similar. Shells, interpreters and tools that can run anything (`bash`, `python`, `node`, `curl`, `ssh`, `rm`, `dd`, …) are never offered "Always allow".

**Terminal access** is a setting (**Settings › Sqiril Copilot**):

- **Ask me (recommended):** the questions above.
- **Run commands without asking:** safe commands run straight away. The always-ask list above still asks.

Purchases and other irreversible actions on a site ask for your confirmation too. If a **private tab** is the active tab, terminal access is switched off.

## Slash commands

Type `/` in the message box to see the list.

| Command | What it does |
|---|---|
| `/summarize` | Summarize the current page in a few short bullets, starting fresh without the chat so far |
| `/solo <task>` | Do a task without sending the chat history |
| `/schedule <hourly\|daily\|weekly> <task>` | Set up a recurring task. Sqiril reminds you when it is due and you start it with one click. `/schedule list` shows them; `/schedule remove 2` deletes the second |
| `/remember <fact>` | Save a short fact or preference about you for future chats (never passwords or payment details) |
| `/explain-sitemap [focus]` | Explain how the current site is laid out: sections, key pages, what you can do where |
| `/save` | Save the current page to the Brain |
| `/new` | Start a new chat |
| `/clear` | Clear this chat |
| `/history` | Show past chats (you can search them) |
| `/brain` | Open the Brain |
| `/settings` | Open Settings |
| `/activity` | Show what Sqiril did in the browser |
| `/help` | List the commands |

When Sqiril knows a site it also lists that site's saved **flows** in this menu; pick one to run it with one click.

## Scheduled tasks

Ask for something regularly (*"check this every day"*). Sqiril **never starts a task silently**: when one is due it reminds you, and you start it with one click, because the Copilot works in the tab you are looking at. Scheduled tasks are listed in the Brain, where you can delete them.

## Page watchers

Ask *"tell me when this price drops below 2,000"*, *"when this is back in stock"* or *"when this page changes"*. The Copilot picks the part of the page that shows it and asks you to approve the watcher. After that, no AI is involved: Sqiril opens the page in the background on the schedule you chose (every 15 minutes, hourly, every 6 hours or daily), reads that part, and shows a notification when the condition becomes true. It notifies once each time the condition becomes true, not on every check. You can also right-click any page › **Watch for changes** › **This part of the page** or **The whole page**.

Watchers use your normal sign-ins, so pages you are logged in to work. A watcher on the whole page ignores changes that are only numbers (clocks, "5 min ago", view counts). To follow a price, watch the price itself. Watchers are listed in the Brain, under **Scheduled**: change how often, check now, or remove one. Private tabs cannot be watched.

## Resuming a flow

When the Copilot follows a saved flow it reports each finished step. If the run stops (you pressed Stop, an error, or you quit Sqiril), the chat shows a **Resume** card the next time, and you can carry on from where it stopped.

## Chats

Chats are saved. `/history` lists them with search; open one to continue it. `/new` starts a fresh one and `/clear` clears the current one. Long chats are compacted automatically so they keep fitting.

## Usage

**Settings › Usage** shows what the Copilot has used: tokens and, where the agent reports it, cost, per day, provider and model.

## What it learns

After a task finishes and the answer is on screen, Sqiril learns in the background: updates to what it knows about you, a short summary of the task, and tips about how the site works. Do the same job twice and it offers to save it as a **flow**. This is all in [Brain, flows and site knowledge]({% link user/brain-and-flows.md %}), including how to turn it off.

## The activity log

`/activity` shows what the Copilot did: pages opened, clicks, typing, commands run, things saved. In private tabs only the name of the action is logged, with no address or text.

## When it does not work

See [Troubleshooting]({% link user/troubleshooting.md %}).

## When the Copilot asks you to show it

If the Copilot cannot work out how to do something (a spreadsheet drawn on a canvas, an unusual widget), it can ask you to do it once. The chat panel opens a red card with the task and **Done** and **Cancel** buttons, and the page edge glows red and pulses slowly while Sqiril is recording. Nothing is drawn over the page itself. Do the task as you normally would, then press **Done**. Sqiril records your clicks, keys and scrolling on that page and saves them, so the Copilot can repeat them later.

- Only that page is watched, and only until you press Done or Cancel.
- Anything you type into a password field is **not** recorded. When a replay reaches that step it stops and asks you to type it.
- Recordings stay on your computer. They are not used in private tabs.

## Agents: General, Research, Work and Learn

The chat header has an **Agent** menu. Each agent has the same browser tools but a different focus, and your choice is remembered.

| Agent | For | Command |
|---|---|---|
| General | Everyday browsing and questions | `/general` |
| Research | Searching several sources, comparing, citing, never changing anything | `/research best budget laptops 2026` |
| Work | Email, docs, spreadsheets, tickets, dashboards. Extra careful, asks before sending or changing shared data | `/work list tomorrow's meetings` |
| Learn | Building lasting knowledge of how to do things on a site, from you or by exploring | `/learn how to export a report here` |

Type a command on its own to switch, or add a task to switch and run it. **`/record <what>`** is Learn mode's shortcut: the agent asks you to show it once (see above), replays it to check, then saves a short guide, for example `/record how I add a row to this sheet`.
