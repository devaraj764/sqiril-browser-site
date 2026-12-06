---
title: Test runner internals
parent: Contributor guide
nav_order: 3
---

# Test runner internals
{: .no_toc }

1. TOC
{:toc}

Two files: `webtest.js` runs a test; `test-md.js` turns markdown into the spec `webtest.js` runs. The user-facing format is in [Writing and running tests]({% link developer/writing-tests.md %}).

## The spec

A test is JSON: `{ name, start, steps: [...] }`. Each step has `do` (`goto`, `click`, `hover`, `type`, `press`, `wait_for`, `expect`, `screenshot`, `reset_site`) plus a target or options. `normalizeSpec` validates it and throws a message naming the step. For `expect` it checks the options against `CHECK_KEYS`, so a typo such as `cookie.value` is rejected instead of silently passing as a weaker check.

Saved tests are JSON files at `<userData>/site-knowledge/<host>/tests/<name>.json` (`saveTest`, `loadTest`, `listTests`). Markdown is a view of the same spec.

## Markdown parser (`test-md.js`)

A strict sentence grammar, not an AI. `parseTestMd(text)` returns the same spec; `specToMd(spec)` writes it back. The `GRAMMAR` table is the source for both the parser and the docs. A line that matches no sentence throws `line N: I do not understand "..."`; a stray line outside the numbered steps is an error too. `{key}` placeholders are filled by the CLI (`key=value`). Add a sentence by adding it to the grammar, the writer and `test/test-md.test.mjs` (the round-trip test).

## How a step runs

`runTest(page, spec, { strict, shots, slow })`:

1. **Find the target** (`findTarget`): a script (`RESOLVE`) runs in the page and looks for an element by visible name, `label`, `role`, `within` (a container's text), `index` or `selector`. It returns the match, or `candidates` and a reason.
2. **Wait for it to be usable**: shown, enabled, not covered. Elements are re-resolved until the step timeout (5 s). If another element covers it, the step records who (`coveredBy`) and keeps waiting. When it waited longer than 300 ms the result carries a note, and a step that never cleared fails naming the cover.
3. **Act with real input**: click and hover use `sendInputEvent` mouse events; `type` sets the value and fires `input` and `change` (or, with `keys`, sends real key down, char and key up per character and then checks the value); `press` sends a real key. If the page never saw the real event (a hidden window), the step falls back to a script event (`ACT_CLICK`, `ACT_HOVER`, `ACT_TYPE`).
4. **Healing**: a reworded label is found by role and name and reported as *healed* with a suggested edit. Strict mode (`--lenient` off, the CLI default) turns healing into a failure. Ambiguous or covered targets never get a guess.
5. **Report**: each step has a timing and an optional `note`; a failure carries the step, a screenshot, console errors, failed requests and, when no candidates exist, the open dialog text and the first 240 characters of page text (`r.page`).

`expect` checks include `text`, `no_text`, `url_contains`, `title_contains`, `visible`, `hidden`, `value`, `no_console_errors`, `no_console_warnings`, `no_failed_requests`, `request_made`, `local_storage`, `session_storage` and `cookie`.

## Logs

Console messages and network requests are recorded per tab while it is tested (`logs`, keyed by `webContents` id). Secrets in a URL (`?token=...`) are replaced with `***` before they go into a log an agent reads, except on a developer's own host (`localhost`, `127.0.0.1`, `*.test`, `*.local`), where values may be shown (`isDevHost`).

## CLI

`scripts/sqiril-test.mjs` reads `<data>/sqirilbrowser[-profile]/mcp.json`, sends each `.md` test to `test_run` as markdown (Sqiril parses it) and each `.json` as a spec, over MCP. It imports nothing but Node, so developers copy the one file into their own project. Exit code 0 all passed, 1 a failure, 2 Sqiril not running. `--slow`, `--lenient`, `--quit`, `key=value`.

## Adding a step or a check

1. Add the name to `DO` or `CHECK_KEYS` and handle it in `runTest`.
2. Teach `normalizeSpec` the options and `describeStep` its description.
3. Add it to the `SPEC` schema text so agents see it.
4. Add the sentence to `test-md.js` (parser, writer, `GRAMMAR`), the round-trip test, and `docs/testing.md`.
5. Verify in a visible window; headless windows drop real input, so a test of real hover or keys must not run headless.
