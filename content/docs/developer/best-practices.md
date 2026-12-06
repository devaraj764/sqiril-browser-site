---
title: Best practices
parent: Developer guide
nav_order: 9
---

# Best practices
{: .no_toc }

1. TOC
{:toc}

## Shape of a test

- **One behaviour per test.** Name the file for it (`checkout-validation.md`). When it fails, the name says what broke.
- **Start with `Start as a new visitor`.** A test that depends on leftovers from another test will fail in a different order.
- **Put an `Expect` after every action that changes the page.** A click that "worked" proves nothing; the text, request or state it caused does.
- **End with `Expect no console errors`.** It costs nothing and catches the bugs no one sees.
- **Check the request as well as the screen.** `Expect POST /api/order returns 200 once` finds double submits and hidden failures that a success message covers up.

## Naming things

- **Use the words on the screen**: `Click button "Place order"`, not a CSS path. A person reading the test sees what a user sees.
- **Add a role** (`button`, `link`, ...) when a word appears more than once.
- **Narrow with `in "Card or row"`** or `number N` before reaching for a CSS selector. A selector (`` Click `.toggle` ``) is a last resort for elements with no name.
- **Give inputs real labels** in your app. `Type "…" into "Email"` finds a field by its label, placeholder or name; a field with none cannot be found by a person either (that is an accessibility bug Sqiril will surface).

## Reliability

- **Do not add sleeps.** Steps already wait for the target to be shown, enabled and not covered. Use `Wait for the text` for results that appear later.
- **Use `(if shown)` only for what is truly optional**, such as a cookie banner. Overusing it hides real failures.
- **Run strict.** The CLI is strict by default: a reworded label fails instead of passing as healed, so you update the test on purpose. Use `--lenient` only to see what changed.
- **Make your test data predictable.** Seed your dev server, or use a `bug=` or similar switch in a demo build, so the same input gives the same output.
- **Prove a test can fail.** Break the app once and watch it go red.

## Organising

- Keep tests in your repo (`.sqiril/tests/*.md`) next to the code they cover, and review them in pull requests.
- Use `{port}`-style placeholders for anything that differs by environment.
- Use one profile per purpose (`--profile=ci`, `--profile=work`) so cookies and settings do not leak between runs.
- Put a task several tests do (sign in, check out) in a **flow** (`.sqiril/flows/`) and use it with `Do flow`; keep the checks in the tests. The same flow is what the Copilot follows on your real site, so keep it free of `Expect` lines.

## What not to use Sqiril for

- File pickers, native dialogs and drag and drop are not driven yet.
- Visual regression (pixel comparison) is not what it does; screenshots are for you to look at.
- Third-party sites you do not control change without warning; test your own app.
