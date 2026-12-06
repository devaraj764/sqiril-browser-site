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

## 2. Start your app and Sqiril

In your own project:

```
npm run dev                 # your app, for example on http://localhost:5173
```

In another terminal, start Sqiril in development mode. Use a profile so test cookies and data stay apart from your everyday browsing:

```
sqiril --dev --profile=work
```

`sqiril` stands for the installed program ([how to start it on your system]({% link getting-started.md %}#start-it-from-a-terminal)). An amber **Development mode** badge shows, and the Copilot sheet stays closed.

## 3. Connect your coding agent

In Sqiril: **Settings**, register Sqiril with your agent (Claude Code, Codex, Antigravity or OpenCode). This adds the MCP server and the `sqiril-browser` skill. Details: [Coding agents]({% link developer/agents.md %}).

## 4. Ask for a test

In your agent, in your project folder:

> Open http://localhost:5173, go through checkout as a new visitor, and write a test for it. Add checks for the order request and the console, run it, and save it to `tests/checkout.md`.

The agent browses in Sqiril (you can watch), turns what it did into steps with `test_draft`, adds `Expect` lines, runs it with `test_run`, and saves it. The agent writes the markdown file into your repo with its own file tools; Sqiril itself keeps a copy in its profile. If the agent forgets the file, ask it for `test_show` and save that.

## 5. Read the test

Open `tests/checkout.md`. It should look like this:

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

`sqiril-test.mjs` is the runner: one file that needs Node 22 and nothing else. Download it from the [Download page](https://devaraj764.github.io/sqiril-browser-site/download/) into the root of your project, and add `"test:ui": "node sqiril-test.mjs tests/"` to your `package.json` scripts if you like.

```
node sqiril-test.mjs tests/ --profile=work
```

Add `--slow` to watch each step. Exit code `0` all passed, `1` a test failed, `2` Sqiril is not running. All options: [Writing and running tests]({% link developer/writing-tests.md %}#running-tests).

## 7. Prove it can fail

A test that cannot fail is worthless. Break the app on purpose (remove the order request, change the button label) and run it again; it should fail and tell you which step.

## 8. Commit

```
git add tests/checkout.md
git commit -m "Add the checkout UI test"
```

Next: [Test recipes]({% link developer/recipes.md %}) for the common patterns, and [Running in CI]({% link developer/ci.md %}).

## Where the connection file is

Sqiril writes `mcp.json` (the MCP address and a bearer token) into its profile folder when it starts in development mode. The runner and any MCP client read it from there. The server only listens on `127.0.0.1`.

| Profile | File |
|---|---|
| default | `<data>/sqirilbrowser/mcp.json` |
| `--profile=work` | `<data>/sqirilbrowser-work/mcp.json` |

`<data>` is `~/.config` on Linux, `~/Library/Application Support` on macOS and `%APPDATA%` on Windows.
