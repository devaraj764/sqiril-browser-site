---
title: Decisions
parent: Contributor guide
nav_order: 8
---

# Decisions
{: .no_toc }

Why things are the way they are, so nobody has to re-argue them.

## Tests are markdown with a strict grammar, stored as JSON

People review and commit tests, so a readable text format matters. But free English would be guessed differently each run. So the markdown is a fixed set of sentences parsed by a plain parser (`test-md.js`) into the same JSON the runner already used; a line it does not understand is an error that names the line. In a 20-task trial with a fresh agent, markdown and JSON both passed 20 of 20 first time. JSON's failures were quiet (options silently ignored), which is why unknown `expect` options are now rejected. JSON still works everywhere.

## Tests run with no AI

The point of the agent is to explore and write. Repeating a test with an AI is slow, costs money and varies. Saved tests run through the CLI, locally or in CI, with the same result every time.

## Strict by default, healing on request

A reworded label is found by role and name and reported as healed. The CLI treats healing as a failure unless `--lenient`, so a changed UI is fixed on purpose instead of drifting. Ambiguous or covered targets never get a guess.

## Real input, with a script fallback

Real mouse, hover and key events catch bugs script events hide (covered buttons, hover menus, key handlers). Hidden windows drop real input, so the runner checks whether the page saw it and otherwise falls back to a script event. Tests that depend on real input run in a visible window (a virtual screen on Linux).

## A coding agent drives Sqiril; Sqiril does not call a model

The Copilot and the testing flow both use the agent CLIs the user already pays for and signed in to, so Sqiril holds no API keys. The cost is that agent startup is a process spawn, which needed per-OS care on Windows (`bin.js`).

## Sqiril has to be running first

The MCP server lives inside the app, so an agent cannot start it through MCP. An agent that wants to start it uses its shell (`sqiril --headless`), and `--quit` / `quit_browser` close it afterwards. `quit_browser` exists only in development mode so an agent cannot close a user's everyday browser.

## Development mode narrows the tools

A testing agent should not read the user's memory, saved pages or other tabs, or run a terminal. Those tools are removed from the list and refused if called.

## Site knowledge is learned, not authored

No hand-written starter packs for popular sites. Flows and shortcuts are written by Sqiril after tasks that went well, and pass a checklist before saving. Publishing or selling site knowledge is later work.

## Learned flows are separate from tests

A flow is for the Copilot to do a task for the user. A test checks the developer's own app with no AI. They live in different places in the site folder (`flows/` and `tests/`) and have different rules.

## Cookies are not imported from Chrome

Two browsers sharing one sign-in makes many sites end it in both (rotating tokens, stolen-cookie detection, device-bound sessions) and signs the user out of Chrome. Passwords come in only from a CSV the user exports.

## shadcn for every menu and select

One look, one behaviour, and menus can be drawn above native page views through the menu layer.

## Platform logic lives in plain modules

`bin.js`, `command-rules.js`, `private-file.js` and `linux-family.mjs` take the platform as an argument, so one machine can unit-test all three systems. Electron-dependent code cannot be imported by `node --test`.

## The docs are partly generated

The module reference is generated from each file's header comment, and CI fails when it is stale, so it cannot drift. Explanations that need judgment (this section, the architecture) are hand-written.
