---
title: Home
nav_order: 1
permalink: /
---

# Sqiril Browser
{: .no_toc }

A web browser with an AI **Copilot that does real work on websites**: ask in plain words and it clicks, types, fills in forms and attaches files in your own signed-in tabs while you watch, asking before it sends, buys or deletes anything. See the [User guide]({% link user/index.md %}).

It is also built for developers to **test their own frontend**. A coding agent (Claude Code, Codex, Antigravity, OpenCode, or any MCP client) drives Sqiril once: it explores your app, checks what the console, network and storage did, and saves a test. After that the test runs in Sqiril or in CI with **no AI involved**: the same result every time, fast, and free.

## What you get

| | |
|---|---|
| **Tests as plain markdown** | One numbered line per step, in a strict sentence format. Commit them with your code. A line that isn't understood is an error that names the line. |
| **Real input** | Clicks, hover and key presses are real browser input events. Hidden windows fall back to script events. |
| **More than a screenshot** | Checks for console errors, failed requests, a request made once or twice, `localStorage`, cookies (`SameSite`, `Secure`, `HttpOnly`). |
| **Honest failures** | A failed step names what covered the target, lists the candidates, and shows the dialog or page text. Strict mode turns any "healed" step into a failure. |
| **Runs everywhere** | Linux, macOS and Windows, from a window or headless in CI. See [Platforms]({% link developer/platforms.md %}). |

## A test looks like this

```markdown
# Buy a mug
start: http://localhost:5173/

1. Start as a new visitor
2. Click button "Add to cart" in "Ceramic Mug"
3. Click link "Cart"
4. Click button "Place order"
5. Expect the text "Thank you!"
6. Expect POST /api/order returns 200 once
7. Expect no console errors
```

## Where to start

| If you want to | Go to |
|---|---|
| Install it | [Getting started]({% link getting-started.md %}) |
| Test your own web app | [Developer guide]({% link developer/index.md %}) |
| Use it as your browser, with the Copilot | [User guide]({% link user/index.md %}) |
| Change Sqiril itself | [Contributor guide]({% link contributor/index.md %}) |
