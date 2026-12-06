---
title: Brain, flows and site knowledge
parent: User guide
nav_order: 5
---

# Brain, flows and site knowledge
{: .no_toc }

1. TOC
{:toc}

Everything Sqiril learns is stored **on your computer**, in your profile. You can read, edit and delete all of it, and switch the learning off.

## The Brain

Open it with `/brain` in the chat, **More menu › Brain**, or `sqiril://knowledge`.

### What is in it

- **People, places, organizations, projects, products and topics**: things in your world that you mentioned. You are the first entry, **You**. Each entry can have **relations** (*"works at Acme"*, *"lives in Pune"*) and **keywords**, so that related wording still finds it.
- **Earlier tasks**: a short summary of each finished task: what you asked and what happened.
- **Saved pages and documents**: `/save` (or More menu › Save page to Brain) keeps the page with a summary and keywords written for it, so you can find it later by what it was about.
- **Scheduled tasks** you asked for.

### How it is used

At the start of a task the Copilot looks the Brain up, so it already knows, for example, your home airport or your manager's name. It learns from **your own messages**, not from every page you read.

### Managing it

Open an entry to see its relations, keywords and the tasks and pages tied to it. You can rename and delete entries, delete a relation or a keyword, delete saved items and tasks. Removing something is permanent.

### Turning it off

| Setting (Settings › Browsing) | Effect |
|---|---|
| **Learn from chats** (on by default) | When off, Sqiril does not update the Brain, tips or flows after tasks |
| **Remember pages** (off by default) | When on, pages you read are saved to the Brain automatically |

## Site knowledge

For each website Sqiril keeps a folder, `site-knowledge/<host>/`, inside your profile:

| File | What it is |
|---|---|
| `site.json` | the site's id, name, and the address patterns it applies to |
| `GUIDE.md` | how the site works: layout, pitfalls, tips |
| `flows/` | one markdown file per task |
| `shortcuts.json` | address templates that open a result directly |
| `tests/` | UI tests saved for this site (see the [Developer guide]({% link developer/index.md %})) |

Open it in **Settings › Site knowledge**. **Add from a project…** adds what a web project's `.sqiril` folder says about its site (its guide and flows), for example the app you build or one whose makers ship that folder ([The project folder]({% link developer/project-folder.md %})). The page lists the sites; open one to read and edit its guide and flows, rename or delete a flow, forget a single tip, open the folder, or **delete everything Sqiril knows about the site**. An edit that would break the site is refused and the old file is kept; the message names the rule it broke ([Site knowledge rules]({% link contributor/site-knowledge-rules.md %})).

A project added this way is remembered: when its `.sqiril` folder changes (a teammate fixed a flow, you pulled), Sqiril picks the change up the next time it starts or you open the page. The site's card shows which project and when.

### Knowledge a website publishes

A website can publish a guide and flows for Sqiril about its own pages, at `https://<site>/.well-known/sqiril.json`. Its makers build that file from their own UI tests, and publish it only when they all pass ([Publish your site's knowledge]({% link developer/project-folder.md %}#publish-it-for-sqiril-users)).

- Sqiril reads it only when the Copilot works on that site, at most once a day, and without your cookies.
- The Copilot uses it before what it learned itself, and the chat marks those flows *from the site*. A flow the site's tests have not checked for 30 days is marked as possibly out of date.
- A site only speaks for itself: its file cannot add knowledge for other sites or send the Copilot elsewhere, and its flows are the fixed test sentences, never free instructions.
- It only says how the site works. It never decides what you want, and the Copilot still asks you before it buys, sends or signs up for anything.

**Settings › Site knowledge › Published by websites** lists the sites whose file was read: their flows, when the site's tests last passed, and a switch to turn one site off (it is then never fetched again) or all of them.

## Flows

A **flow** is a task Sqiril has seen work, written as steps the Copilot can follow the same way every time.

### How one gets made

1. You ask the Copilot to do a job on a site, and it finishes.
2. You ask for the same sort of job again. Sqiril checks the finished run: it must have finished, taken real page actions, mostly on one site, without wandering, and no existing flow already did it.
3. If it qualifies, Sqiril asks the AI whether it is worth saving, writes the flow, and runs it through a checklist before saving ([Site knowledge rules]({% link contributor/site-knowledge-rules.md %})). The chat tells you when it saved one.
4. From then on the flow shows in the `/` menu for that site, and the Copilot reads it before doing the task.

### Using a flow

Type `/` on the site and pick the flow, or just ask for the task and the Copilot will find it. While it runs it reports each step, and a stopped run can be **resumed**.

### When a flow stops working

Sites change. If a run that used a flow went badly, **rate it down** in the chat. Sqiril marks that flow as not working, works out which step failed, and tries to patch it for the next run (when **Learn from chats** is on). You can also edit the steps yourself on the Site knowledge page, or delete the flow.

### Flows are not tests

Flows are for the Copilot to do jobs for you. Tests check your own web app with no AI and live in the `tests/` folder. See the [Developer guide]({% link developer/index.md %}).

## Shortcuts

A **shortcut** is an address template learned from pages a successful run visited, such as a results page, so next time the Copilot can open the page directly instead of clicking through. It is always an `https` address on the same site, and a site keeps at most 20. Delete one on the Site knowledge page.

## Different steps per system

A flow acts on web pages, so its steps are the same on every operating system. The few flows that leave the page (a terminal command, a folder) can hold blocks for one system. Only the blocks for the current system are kept when the flow runs:

```
::: windows
dir "%USERPROFILE%\Downloads"
:::
::: unix
ls ~/Downloads
:::
```

Block names are `windows`, `mac` (also `macos`, `darwin`), `linux` and `unix` (macOS and Linux). A flow can also say which systems it is written for; run on another one, the Copilot is told so instead of guessing. Keep the web part portable and put machine steps in a separate flow.
