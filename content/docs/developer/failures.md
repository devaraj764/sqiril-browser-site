---
title: Reading failures
parent: Developer guide
nav_order: 7
---

# Reading failures
{: .no_toc }

1. TOC
{:toc}

A failed test should tell you what happened without reproducing it by hand.

## A report

```
FAIL Checkout (5240 ms, 4 steps run)
  possible cause: the page logged an error: TypeError: items is undefined
  ✓ 1. reset_site (210 ms)
  ✓ 2. click button "Add to cart" in "Ceramic Mug" (180 ms)
  ✓ 3. click link "Cart" (95 ms)
  ✗ 4. click button "Place order" (5000 ms)
      covered by dialog "Cookie notice"
  at http://localhost:5173/cart
  screenshot: /home/you/Pictures/Sqiril Browser/checkout-fail.png
  console errors (1): TypeError: items is undefined
```

| Part | Meaning |
|---|---|
| `PASS` / `FAIL`, timing | The result and how long it took. A `healed` count appears if steps needed healing. |
| `✓` / `✗` / `–` | Passed, failed, or skipped because an optional target was not on the page. |
| `possible cause` | The first failed request or console error seen while the test ran, which is often the real reason. |
| `note:` | Something that happened but did not fail the step, such as `waited 2.4 s for toast "Added to cart" to stop covering it`. |
| `healed:` | The label changed slightly and Sqiril still found the element by role and name. It suggests the edit; in strict mode this is a failure. |
| `the page shows:` | When a target was not found at all: the text of any open dialog plus the start of the page text. |
| `at` | The page address when it failed. |
| `screenshot` | A picture at the moment of failure. In a hidden window no picture can be taken and a note says so. |
| `console errors`, `failed requests` | What the page logged and which requests failed during the run. |

## Common failures

| Message | What it means | What to do |
|---|---|---|
| `covered by dialog "…"` (or a banner, toast) | Something sits on top of the target and did not go away within the step timeout (5 s). | Close it in the test (`Click button "Accept" (if shown)`), or fix the page so it does not block. A cover that clears on its own is waited out and noted. |
| `ambiguous: N elements match` | The name matches several elements and Sqiril will not guess. The report lists the candidates. | Add `in "Card or row"`, use a more exact name, or `number N`. |
| not found | Nothing on the page has that name. | Compare with `the page shows:`; fix the wording, or `Wait for` the content first. |
| `healed` (strict mode fails it) | A label was reworded. | If the new wording is intended, edit the test. If not, you found a regression. |
| `request_made` does not match | The request count, method or status differed. | Check `network_log` (below) for what was actually sent. |
| `line N: I do not understand "…"` | The markdown does not match a known sentence. | The message lists every sentence; fix the line. |

## Debugging with your agent

Because the agent is connected to Sqiril, you can ask it to look at the page the failing test left behind:

> The checkout test failed on step 4. Show me the console and the network log, and the page's cookies.

It uses these tools (development mode):

- `console_log`: what the page logged, filterable by level or text, current page or all pages.
- `network_log`: the requests made, with method, status and timing; secrets in URLs are hidden unless the host is `localhost`, `127.0.0.1` or similar.
- `storage`: `localStorage`, `sessionStorage` and cookies (names and flags `secure`, `httpOnly`, `sameSite`).

Then ask it to fix the test or your code, and run it again.

## A test passes locally and fails in CI

Usual causes: the app was not up yet when the test started (wait for your server's port before running); the viewport or fonts differ and move something under a cover; a hidden window drops real input (use a visible window or a virtual screen for tests that need real hover or keys); or test data differs. Run with `--slow` on your machine and read the screenshot from CI.
