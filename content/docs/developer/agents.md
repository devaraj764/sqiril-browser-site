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

1. Start Sqiril in development mode: `sqiril --dev --profile=work` ([how to start the installed program]({% link getting-started.md %}#start-it-from-a-terminal)).
2. In Sqiril open **Settings** and register Sqiril with your agent. This adds the MCP server and the `sqiril-browser` skill, which teaches the agent the tools and the test format.

The address is fixed (`127.0.0.1:47821`) and the token is stored, so the agent's config keeps working after restarts. For another MCP client, use the address and token from `mcp.json` ([Quick start]({% link developer/quick-start.md %}#where-the-connection-file-is)).

**Sqiril has to be running first.** The MCP server lives inside it, so an agent cannot start it through MCP. If the agent says it has no `sqiril` tools, Sqiril is not running or not registered. An agent with a shell can start it itself, as in CI: `sqiril --headless --profile=ci &`.

## A good first prompt

> Open http://localhost:5173 in Sqiril. Go through the checkout as a new visitor: add the Ceramic Mug, open the cart, place the order. Then write a test for it. Add checks for the order request (once, status 200), for the visible confirmation, and that nothing was logged to the console. Run it. When it passes, save it to `tests/checkout.md` in this repo.

It says what to do, what to check and where to put the file. The agent browses (you can watch), turns what it did into steps with `test_draft`, adds `Expect` lines, runs the test with `test_run` and writes the file.

**Always ask for the file in your repo.** Sqiril keeps its own copy in its profile, but the one you review and commit is in `tests/`. If the agent forgot, ask it for `test_show` and save that.

## Prompts that work

| Goal | Prompt |
|---|---|
| Cover a flow | *"Test signing up with an invalid email, then a valid one. Save it as tests/signup.md."* |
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
| Show me | `ask_user_to_record`, `replay_recording`, `list_recordings` |
| Finish | `quit_browser` |

## What it cannot do

- Start Sqiril through MCP (see above).
- Drive file pickers, native dialogs or drag and drop.
- Write tests over 60 steps; ask it to split bigger flows.
- Send real hover and key presses in a hidden window; there they are simulated.
