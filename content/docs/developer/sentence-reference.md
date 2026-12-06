---
title: Sentence reference
parent: Developer guide
nav_order: 5
---

# Sentence reference
{: .no_toc }

Every sentence a markdown test understands. The format is strict on purpose: a line that matches no sentence is an error that names the line and lists these sentences. Nothing is guessed.

1. TOC
{:toc}

## File layout

```markdown
# Title of the test
start: http://localhost:5173/

> A note to readers: lines starting with > are comments.

1. First step
2. Second step
```

| Part | Rule |
|---|---|
| `# Title` | Required. Names the test and the saved file. |
| `start: <url>` | Optional. The page opened first. May contain `{name}` placeholders. |
| `1. …`, `2. …` | One numbered step per line. At most **60 steps** per test; split bigger ones. |
| `> …` | A comment, ignored. `##` headings are ignored too. |
| Anything else | An error: `line N: expected a numbered step (…)`. |

A trailing full stop on a step is ignored. Sentences are not case sensitive.

## Targets

Steps that act on an element name it the way a person reads the screen.

```
[the] [role] "Name"  [in "Container"]  [number N]
```

| Part | Meaning |
|---|---|
| `"Name"` | The element's visible name: its text, `aria-label`, label, placeholder, value, title or alt |
| `text "Name"` / `labelled "Name"` | Force matching by visible text, or by a form field's label |
| `` `css` `` | A CSS selector, as a last resort for an element with no name: ``Click `.toggle` `` |
| role | One of `button`, `link`, `checkbox`, `radio`, `tab`, `menuitem`, `textbox`, `combobox`, `slider`, `heading`, `dialog`, `switch`, `option`. Use it when a word appears more than once. |
| `in "Container"` | Only inside a card, row or section whose text contains this |
| `number N` | The Nth match, counting from 1 |

If a name matches **one** element, it is used (a shorter name that is unique still finds it). If it matches **several**, the step fails and lists them: narrow it with a role, `in "…"` or `number N`. Elements that are hidden, disabled or covered are waited for, not clicked.

## Steps

### Start as a new visitor

Clears this site's cookies and storage and reloads. Begin tests with it so they do not depend on leftovers.

### Go to / Open / Visit

```
Go to https://example.com/pricing
```

Opens an address; it must start with `http://` or `https://`. Placeholders such as `{port}` are filled from the command line.

### Click

```
Click button "Add to cart" in "Ceramic Mug"
Click link "Cart"
Click button "Add to cart" number 2
Click button "Accept" (if shown)
```

A **real mouse click** (move, press, release). The step waits until the element is shown, enabled and not covered; if something covers it, the report names the cover. `(if shown)` skips the step silently when the element is not on the page within 1.5 s.

### Hover over

```
Hover over link "Products"
```

A real pointer move: opens hover menus and tooltips. Accepts a role, `in "…"` and `(if shown)`.

### Type

```
Type "dev@example.com" into "Email"
Type "correct horse" into "Password" and press Enter
Type "mu" into "Search" key by key
```

Finds the field by its label, placeholder or name and fills it. By default the value is set and the `input` and `change` events fire. `key by key` sends real key presses, one per character (for search-as-you-type, input masks, `keydown` handlers). `and press Enter` submits afterwards. `(if shown)` is allowed.

### Press

```
Press Enter
```

Sends a key: `Enter`, `Tab`, `Escape`, `ArrowDown`, `ArrowUp`, `Backspace` or `Space`.

### Wait for

```
Wait for the text "Report ready"
Wait for the URL to contain "/dashboard"
Wait for button "Download"
```

Waits until the condition holds (up to the step timeout of 5 seconds). Steps already wait for their own targets, so use this for results that appear later without a click.

### Screenshot

```
Screenshot "checkout"
```

Saves a PNG to `Pictures/Sqiril Browser`. In a hidden window no picture can be taken; the step does not fail and a note says so.

## Checks (Expect)

A check retries until it holds or five seconds pass, because pages update after a click. The exceptions are the console, warning and failed-request checks, which judge what has happened so far.

### On the page

| Sentence | Passes when |
|---|---|
| `Expect the text "…"` | the page's visible text contains it (case-insensitive, spaces collapsed) |
| `Expect no text "…"` | it does not |
| `Expect the URL to contain "…"` | the address contains it (case-sensitive) |
| `Expect the title to contain "…"` | the tab title contains it (case-insensitive) |
| `Expect "Name" to be visible` | an element with that name is shown (a target: role, `in`, `number` allowed) |
| `Expect "Name" to be hidden` | no such element is shown |
| `Expect "Field" to have the value "…"` | the field's value is exactly this |

### Console and requests

| Sentence | Passes when |
|---|---|
| `Expect no console errors` | the page logged no errors during the test |
| `Expect no console warnings` | no warnings |
| `Expect no failed requests` | no request failed (a status of 0 means it never completed) |
| `Expect POST /api/order returns 200 once` | exactly one matching request, with that status |
| `Expect a request to /api/x` | at least one request whose address contains `/api/x` |
| `Expect a request to /api/x never` | none |
| `Expect GET /api/items returns 200 3 times` | exactly three |

The request form is `[METHOD] <address part> [returns <status>] [once | never | N times]`. The method is `GET`, `POST`, `PUT`, `PATCH`, `DELETE` or `HEAD`. The address is matched as "contains". With a count, Sqiril waits a moment (300 ms) after reaching it so that a second, unwanted copy has time to show up before it calls the count right. A count above the expected one fails at once.

### Storage and cookies

| Sentence | Passes when |
|---|---|
| `Expect local storage "key" equals "v"` | the key has exactly that value |
| `Expect local storage "key" is missing` | the key is not set |
| `Expect session storage "key" …` | the same, for `sessionStorage` |
| `Expect cookie "name" equals "v"` | the cookie has that value |
| `Expect cookie "name" is missing` | there is no such cookie |
| `Expect cookie "name" secure` | the `Secure` flag is set |
| `Expect cookie "name" http only` | the `HttpOnly` flag is set |
| `Expect cookie "name" same site lax` | `SameSite` is `lax` (or `strict`, `none`) |

Cookie options combine in one sentence: `Expect cookie "session" same site lax secure http only`.

## Placeholders

`{name}` in `start:` and in `Go to` addresses is replaced from the command line:

```
node sqiril-test.mjs tests/ port=5173 bug=cover
```

A placeholder with no value is left as written.

## Quotes

Put text in double quotes. To include a quote inside, escape it with a backslash: `Expect the text "He said \"hi\""`.

## Errors you may see while writing

| Message | Cause |
|---|---|
| `The test needs a title: a first line like "# Buy a mug".` | no `# Title` line |
| `The test has no steps` | no numbered lines |
| `line N: I do not understand "…". The sentences I know are: …` | the line matches no sentence |
| `line N: expected a numbered step ("1. Click ..."), "start: <url>", a "# Title" or a "> note", got "…"` | a stray line |
| `At most 60 steps; split it into smaller tests.` | too many steps |

## The JSON behind it

The markdown is a view of a JSON spec, and JSON works everywhere markdown does (`spec` in the MCP tools, `.json` files in the CLI). `test_show` returns a saved test as markdown, or as JSON with `format=json`. In JSON, `expect` options are validated: an unknown option (such as `cookie.value`) is rejected rather than silently ignored.
