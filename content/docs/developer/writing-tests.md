---
title: Writing and running tests
parent: Developer guide
nav_order: 4
---

# Writing and running tests
{: .no_toc }

How a test file is put together, how a step finds what it acts on, and every option of the runner. For the exact sentences, see the [Sentence reference]({% link developer/sentence-reference.md %}).

1. TOC
{:toc}

## A test file

A test is a markdown file with a title, an optional start page and numbered steps:

```markdown
# Buy a mug
start: http://localhost:{port}/

> The cookie banner only shows on a first visit.

1. Start as a new visitor
2. Click button "Accept" (if shown)
3. Click button "Add to cart" in "Ceramic Mug"
4. Click link "Cart"
5. Type "dev@example.com" into "Email"
6. Click button "Place order"
7. Expect the text "Thank you!"
8. Expect POST /api/order returns 200 once
9. Expect no console errors
```

- **The format is strict.** Each step must match one of the [sentences]({% link developer/sentence-reference.md %}). A line that doesn't is an error that names it (`line 6: I do not understand "..."`). Nothing is guessed, so a test runs the same way every time.
- **`{name}` placeholders** are filled from the command line: `port=5173`.
- **Lines starting with `>`** are comments, and `##` headings are ignored. Anything else that is not a numbered step is an error.
- **At most 60 steps.** Split bigger flows into several tests.

Keep the files in your repo, in a `tests/` folder, and review them in pull requests like code.

## How a step finds its target

Name things the way a person reads the screen: `Click button "Place order"`, `Type "…" into "Email"`.

- **Role** (`button`, `link`, `checkbox`, …) narrows it when the same words appear more than once.
- **`in "Card or row"`** picks the match inside a container with that text.
- **`number 2`** picks the second match.
- **A CSS selector in backticks** (``Click `.toggle` ``) is a last resort, for elements with no name.
- **`(if shown)`** skips the step when the element is not there, for example a cookie banner.

Every step **waits** until its target is shown, enabled and not covered, so you never need sleeps. If something covers it, the step fails and names the cover: `covered by dialog "Cookie notice"`. When several elements match, it fails and lists them instead of picking one.

## When the UI changes

If a label is reworded slightly ("Add to cart" became "Add to basket"), Sqiril can still find the element by its role and name. It reports the step as **healed** and suggests the edit.

The runner is **strict** by default: a healed step is a failure, so you update the test on purpose. Pass `--lenient` to let healed steps pass while you see what changed.

## Running tests

`sqiril-test.mjs` is the runner: one file, Node 22, no packages. Download it into your project ([Quick start]({% link developer/quick-start.md %}#6-run-it-without-the-agent)). Sqiril must be running in development mode.

```
node sqiril-test.mjs tests/                     # every .md (and .json) file in the folder
node sqiril-test.mjs tests/checkout.md port=5173
```

| Option | What it does |
|---|---|
| `--profile=name` | Which running Sqiril to use (the one started with the same `--profile`) |
| `--slow[=ms]` | Pause before each step (default 500 ms) so you can watch |
| `--quit` | Close Sqiril when the tests finish. Development mode only, so it is safe in CI |
| `--lenient` | Let healed steps pass |
| `key=value` | Fill `{key}` placeholders |

Exit code: `0` all passed, `1` a test failed, `2` Sqiril is not running.

A failure prints the step, why it failed, a screenshot path, console errors and failed requests. [Reading failures]({% link developer/failures.md %}) explains each part. To run in a pipeline, see [Running in CI]({% link developer/ci.md %}).

Your agent can run tests too, with `test_run`.

## Limits

- Clicks are real mouse events. If the page never gets the press (a hidden window), the step falls back to a script click.
- `key by key` typing and `Hover over` use real input. In a hidden window they fall back to script events.
- Dropdowns, file pickers and date inputs use script interaction. Drag and drop is not supported yet.
