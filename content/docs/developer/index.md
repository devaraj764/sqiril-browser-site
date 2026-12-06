---
title: Developer guide
nav_order: 4
has_children: true
permalink: /developer/
---

# Developer guide

For web developers who want to **test their own frontend with Sqiril**. (To change Sqiril itself, see the [Contributor guide]({% link contributor/index.md %}).)

A coding agent you already use drives Sqiril once to explore your app and write a test. From then on the test is a plain markdown file in your repo that runs with **no AI**, on your machine or in CI: the same result every time, quick and free.

## How it works

1. **Run your app**, for example `npm run dev` on `http://localhost:5173`.
2. **Start Sqiril in development mode** and connect your agent.
3. **Ask the agent to test a behaviour.** It explores, adds checks, runs the test and saves it, with the steps it reuses as flows, in your repo's `.sqiril` folder.
4. **Run it any time** with `node sqiril-test.mjs`, a single file you copy into your project, and in CI.
5. **Publish it for Sqiril users** (optional). `node sqiril-test.mjs --publish=public` writes your flows to `/.well-known/sqiril.json` on your site when every test passes, so every Sqiril user's Copilot knows how your site works. See [The project folder]({% link developer/project-folder.md %}#publish-it-for-sqiril-users).

The [Quick start]({% link developer/quick-start.md %}) walks through all four.

## What it checks that a screenshot cannot

| Check | Catches |
|---|---|
| `Expect POST /api/order returns 200 once` | a request sent twice (double submit), or the wrong status |
| `Expect no console errors` | an error the UI never shows |
| `Expect no failed requests` | a 500 hidden behind a friendly message |
| `Expect cookie "session" secure http only same site lax` | a cookie missing `Secure`, `HttpOnly` or `SameSite` |
| `Expect local storage "cart" is missing` | state left behind after logout |

## Pages

| Start here | |
|---|---|
| [Quick start]({% link developer/quick-start.md %}) | From nothing to a committed, passing test |
| [Tutorial]({% link developer/tutorial.md %}) | Ten small steps on an example page, with real output |
| [Coding agents]({% link developer/agents.md %}) | Connecting your agent, prompts that work, reviewing what it wrote |

| Reference | |
|---|---|
| [Writing and running tests]({% link developer/writing-tests.md %}) | The file format, how steps find elements, the runner's options |
| [The project folder]({% link developer/project-folder.md %}) | `.sqiril`: shared flows for tests and the Copilot, turning tests into site knowledge, publishing it |
| [Sentence reference]({% link developer/sentence-reference.md %}) | Every sentence a test understands |
| [Test recipes]({% link developer/recipes.md %}) | Forms, login, requests, cookies, hover menus, search as you type |
| [Reading failures]({% link developer/failures.md %}) | What a failed run tells you |
| [Running in CI]({% link developer/ci.md %}) | GitHub Actions and GitLab examples |
| [Best practices]({% link developer/best-practices.md %}) | Tests that stay reliable |
| [Platforms]({% link developer/platforms.md %}) | Linux, macOS and Windows differences |
