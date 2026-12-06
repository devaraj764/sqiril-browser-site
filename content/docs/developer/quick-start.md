---
title: Quick start
parent: Developer guide
nav_order: 1
---

# Quick start
{: .no_toc }

From nothing to a committed, passing test.

1. TOC
{:toc}

## 1. Install Sqiril

Download the installer for your system from the [Download page](https://devaraj764.github.io/sqiril-browser-site/download/) and install it: [Getting started]({% link getting-started.md %}). You do not need the Sqiril source code.

## 2. Connect your coding agent, once

In a terminal (or ask your agent to run it):

```
sqiril --connect
```

`sqiril` stands for the installed program ([how to start it on your system]({% link getting-started.md %}#start-it-from-a-terminal)). It registers Sqiril with every coding agent it finds (Claude Code, Codex, Antigravity, OpenCode) and adds the `sqiril-browser` skill, then exits. **Settings › Sqiril Copilot** has the same thing as buttons. Restart the agent if it was running. Details: [Coding agents]({% link developer/agents.md %}).

You never start Sqiril yourself after this. The first time the agent uses a browser tool, Sqiril starts by itself, hidden, in a separate profile called `dev`, so test cookies and data stay apart from your everyday browsing. It closes when the agent quits.

## 3. Start your app

In your own project:

```
npm run dev                 # your app, for example on http://localhost:5173
```

## 4. Ask for a test

In your agent, in your project folder:

> Open http://localhost:5173, go through checkout as a new visitor, and write a test for it. Add checks for the order request and the console, run it, and save it.

The agent browses in Sqiril (say *"show me the browser"* to watch; it calls `show_browser`), turns what it did into steps with `test_draft`, adds `Expect` lines, runs it with `test_run`, and saves it with `test_save`, which writes it into your repo. Steps worth reusing (the checkout itself) it saves as a flow, which the test uses with `Do flow`.

## 5. Read the test

Tests are saved in your repo, in `.sqiril/tests/` ([The project folder]({% link developer/project-folder.md %})). Open `.sqiril/tests/checkout.md`. It should look like this:

```markdown
# Checkout
start: http://localhost:5173/

1. Start as a new visitor
2. Click button "Add to cart" in "Ceramic Mug"
3. Click link "Cart"
4. Click button "Place order"
5. Expect the text "Thank you!"
6. Expect POST /api/order returns 200 once
7. Expect no console errors
```

If a step names something differently from what you see on the page, edit it. A line Sqiril does not understand is an error that names the line.

## 6. Run it without the agent

`sqiril-test.mjs` is the runner: one file that needs Node 22 and nothing else. Download it from the [Download page](https://devaraj764.github.io/sqiril-browser-site/download/) into the root of your project, and add `"test:ui": "node sqiril-test.mjs"` to your `package.json` scripts if you like.

```
node sqiril-test.mjs                 # every test in .sqiril/tests
```

If Sqiril is not running, the runner starts it hidden in the `dev` profile and closes it afterwards. Add `--slow` to watch each step. Exit code `0` all passed, `1` a test failed, `2` Sqiril could not be started. All options: [Writing and running tests]({% link developer/writing-tests.md %}#running-tests).

## 7. Prove it can fail

A test that cannot fail is worthless. Break the app on purpose (remove the order request, change the button label) and run it again; it should fail and tell you which step.

## 8. Commit

```
git add .sqiril
git commit -m "Add the checkout UI test"
```

Next: [Test recipes]({% link developer/recipes.md %}) for the common patterns, and [Running in CI]({% link developer/ci.md %}).

## Where the connection file is

Sqiril writes `mcp.json` (the MCP address and a bearer token) into its profile folder when it starts in development mode. The runner and the agent's launcher read it from there. The server only listens on `127.0.0.1`.

| Profile | File |
|---|---|
| `dev` (what agents and the runner use) | `<data>/sqirilbrowser-dev/mcp.json` |
| default | `<data>/sqirilbrowser/mcp.json` |
| `--profile=work` | `<data>/sqirilbrowser-work/mcp.json` |

`<data>` is `~/.config` on Linux, `~/Library/Application Support` on macOS and `%APPDATA%` on Windows.
