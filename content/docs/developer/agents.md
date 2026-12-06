---
title: Coding agents
parent: Developer guide
nav_order: 3
---

# Coding agents
{: .no_toc }

Sqiril is the browser; your coding agent (Claude Code, Codex, Antigravity, OpenCode or any MCP client) drives it. This page covers connecting it, asking for good tests, and reviewing what it wrote.

1. TOC
{:toc}

## Connect it

Run `sqiril --connect` once ([how to start the installed program]({% link getting-started.md %}#start-it-from-a-terminal)), or use the buttons in **Settings › Sqiril Copilot**. An agent with a shell can run it for you. It registers Sqiril with every agent it finds (`--connect=claude-code` for one) and adds the `sqiril-browser` skill, which teaches the agent the tools and the test format. Restart the agent if it was running.

**You do not start Sqiril.** What the agent registers is a small launcher, run by Sqiril's own program, so nothing else needs installing. Connecting does not open a browser. The first time the agent uses a browser tool, the launcher starts Sqiril hidden, in its own `dev` profile (never your everyday profile, its sign-ins or its Brain), and waits for it, which takes a few seconds. When the agent quits, Sqiril closes too. If you started Sqiril in the `dev` profile yourself (`sqiril --dev --profile=dev`), the agent uses that window and leaves it open.

For another MCP client, **Settings › Sqiril Copilot › Manual setup** shows the launcher's command as JSON to copy.

## A good first prompt

> Open http://localhost:5173 in Sqiril. Go through the checkout as a new visitor: add the Ceramic Mug, open the cart, place the order. Then write a test for it. Add checks for the order request (once, status 200), for the visible confirmation, and that nothing was logged to the console. Run it. When it passes, save it, and save the checkout itself as a flow.

It says what to do, what to check and where to put the file. The agent browses (you can watch), turns what it did into steps with `test_draft`, adds `Expect` lines, runs the test with `test_run` and writes the file.

**The files land in your repo.** `test_save` writes `.sqiril/tests/<title>.md` and `flow_save` writes `.sqiril/flows/<name>.md` in the project the agent works in ([The project folder]({% link developer/project-folder.md %})). Review and commit them like code.

## Prompts that work

| Goal | Prompt |
|---|---|
| Cover a flow | *"Test signing up with an invalid email, then a valid one. Save it."* |
| Reuse a task | *"Save signing in as a flow with the email and password as inputs, and use it in the other tests."* |
| Reproduce a bug | *"The cart shows a wrong total when the quantity is 0. Reproduce it in Sqiril and write a failing test for it."* |
| Check requests | *"Check that clicking Save sends one PUT to /api/profile and that no request fails."* |
| Check cookies | *"After login, verify the session cookie is Secure, HttpOnly and SameSite=Lax, and that logout clears it."* |
| Debug a failure | *"The checkout test fails at step 4. Look at the console, network log and page, and tell me why."* |
| Update after a UI change | *"The button was renamed to 'Buy now'. Update the tests and run them."* |
| Prove it can fail | *"Break the app on purpose, run the test and show me it fails with a useful message, then put it back."* |

Agents tend to add only `Expect the text …`. Ask for the stronger checks by name: the **request** (`Expect POST /api/order returns 200 once`), **console errors**, **failed requests**, **cookie** flags and **storage** keys. They catch what a screenshot cannot.

## Review what it wrote

- Read the steps as a user would. Do the names match the words on the screen?
- Is there an `Expect` after every action that changes the page?
- Does it start with `Start as a new visitor` and end with `Expect no console errors`?
- Is a CSS selector used where a name, a role or `in "…"` would do?
- Are the `(if shown)` steps really optional?

If the agent writes a line Sqiril does not understand, the error names the line and lists every valid sentence. Paste it back, or point the agent at the [Sentence reference]({% link developer/sentence-reference.md %}).

## What the agent can use

In development mode the agent gets only browser and test tools. Personal-assistant tools (memory, saved pages, schedules, running commands) are hidden and refused.

| Group | Tools |
|---|---|
| Browse | `navigate`, `click`, `type`, `select_option`, `fill_form`, `scroll`, tabs, `snapshot` |
| Real input | `click_at`, `press_key`, `type_keys`, for canvas apps that ignore script events |
| Look | `console_log`, `network_log`, `storage` |
| Test | `test_draft`, `test_save`, `test_run`, `test_show`, `test_list` |
| Project folder | `flow_save`, `flow_from_test` (turn steps of a test into a flow), `project_check`, `site_publish` (the file published for Sqiril users) |
| Show me | `ask_user_to_record`, `replay_recording`, `list_recordings` |
| Window | `show_browser` (show the hidden window to watch, or for visual checks; `visible: false` hides it) |
| Finish | `quit_browser` |

## What it cannot do

- Drive file pickers, native dialogs or drag and drop.
- Write tests over 60 steps; ask it to split bigger flows.
- Send real hover and key presses in a hidden window; there they are simulated.
