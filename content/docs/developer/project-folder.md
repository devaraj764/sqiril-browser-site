---
title: The project folder (.sqiril)
parent: Developer guide
nav_order: 3.5
---

# The project folder (.sqiril)
{: .no_toc }

One folder in your repository holds what Sqiril knows about your app and its UI tests. The Sqiril Copilot uses the same flows on the real site, and your tests run them, so the two never drift apart.

1. TOC
{:toc}

## What is in it

```
my-app/
  .sqiril/
    site.json      which addresses this is for
    GUIDE.md       how the app works, in a few lines
    flows/         how to do one task (sign in, check out, …)
      checkout.md
    tests/         tests: flows plus checks
      guest-checkout.md
```

Commit the whole folder. Your coding agent writes most of it while it tests; you review it like code.

### site.json

```json
{
  "id": "myshop",
  "name": "My shop",
  "matches": ["http://localhost:5173/*", "https://myshop.com/*"],
  "description": "Online shop for ceramics"
}
```

`matches` lists the addresses the knowledge is for: your dev server and the real site. Patterns may use `*` (`https://*.myshop.com/*`).

### GUIDE.md

A few lines on how the app works: the main pages, the words it uses for things, anything surprising. It is shown to the Copilot (and to your agent) on every page that matches.

### Flows

A flow is one task a user does, written in the same sentences as a test, with `{inputs}` for what changes from run to run, and no `Expect` lines:

```markdown
---
description: Buy one product as a guest
inputs: product, email
source: project
---
start: http://localhost:5173/

1. Click button "Add to cart" in "{product}"
2. Click link "Cart"
3. Type "{email}" into "Email"
4. Click button "Place order"
```

The agent saves one with `flow_save`, which checks every line and writes the front matter (the description tells the Copilot when the flow fits). If you write one by hand, run `project_check` (ask your agent) or a test that uses it.

### Tests

A test uses flows with `Do flow`, then checks the result. The checks right after a `Do flow` line also tell the Copilot when that task is done, so check what a person would see there:

```markdown
# Guest checkout
start: http://localhost:5173/

1. Start as a new visitor
2. Do flow "checkout" with product "Tea Pot" and email "a@b.c"
3. Expect the text "Thank you, a@b.c!"
4. Expect POST /api/order returns 200 once
5. Expect no console errors
```

`Do flow` puts the flow's steps in its place, with each `{input}` filled in. A missing or unknown input is an error that names it. Flows may use other flows (up to 3 deep). When the checkout changes, fix `flows/checkout.md` and every test that uses it follows.

### Tests you already have

Only flows become site knowledge; a test that spells out every click does not. To turn one into a flow, ask your agent to use `flow_from_test`: it moves the steps into `flows/<name>.md`, the values you name (`product: "Tea Pot"`) become `{inputs}`, and the test gets a `Do flow` line in their place. Both files are checked before anything is written. `project_check` warns about tests with 5 or more steps and no flow.

## How Sqiril finds it

- **Your coding agent:** the agent starts Sqiril's launcher in your project folder, so Sqiril uses the `.sqiril` folder of that project (the nearest one upwards, or the repository root when there is none yet). `test_save` and `flow_save` write there; `test_run`, `test_list` and `test_show` read from there. On pages that match `site.json`, the agent sees the guide and the flows.
- **The test runner:** `node sqiril-test.mjs` with no folder runs `.sqiril/tests` of the project you are in, and sends the flows along.
- **CI:** the same; see [Running in CI]({% link developer/ci.md %}).

Sqiril only reads and writes the `.sqiril` folder. Nothing it learns in the background is written into your repository.

## The Copilot on your real site

Because `site.json` also lists your production address, the flows are ready for the Sqiril Copilot:

- **You, in your own Sqiril:** open **Settings › Site knowledge › Add from a project…** and choose the project folder. Its guide and flows are added to what Sqiril knows about the site. Ask the Copilot to *"buy a tea pot"* on the site and it follows `checkout`, asking for what it does not know.
- **Your users:** publish it on your site (next section), and every Sqiril user gets it. A teammate can also add the project folder the same way; Sqiril picks up its changes later on its own.

When the Copilot reads a flow on another address of the site than the one it was written on (the flow says `http://localhost:5173/cart`, the user is on `https://myshop.com`), the addresses are moved to the site the user is on, and a flow's `start:` is where it begins, not a page to reload.

## Publish it for Sqiril users

Your tests prove that your flows work. Publishing puts them on your live site, so every Sqiril user's Copilot knows how to use it:

```bash
node sqiril-test.mjs --publish=public
```

This runs every test in `.sqiril/tests` and, **only when all pass**, writes `public/.well-known/sqiril.json` (use the folder your site serves as is: `public` for Vite, Next.js and most others, `static` for SvelteKit and Hugo). Deploy your site as usual; Sqiril reads `https://myshop.com/.well-known/sqiril.json`.

What goes in it:

| From | In the file |
|---|---|
| `site.json` | name, description, and only the live address patterns (no localhost, `*.local`, `*.test`) |
| `GUIDE.md` | the guide |
| `flows/` | every flow, with development addresses moved to your live address, and *Done when* lines from the checks your tests make right after using it (`Thank you, {email}!`) |
| the test run | the date and how many tests passed, shown to users |

Tests, test values (`a@b.c`) and screenshots are not published. Publishing stops with the file and line when a flow links to a development address that is not in `matches`, has no description, or holds something that looks like a password or token.

In CI, set `publish: public` on the [GitHub Action]({% link developer/ci.md %}) and deploy in a later step of the same job, so the published file always matches a passing run. Your agent can show what would be published with `site_publish`.

How Sqiril users see it: the Copilot uses your flows before what it learned itself, marks them as coming from your site, and shows when your tests last passed. A file whose tests have not run for 30 days is marked as possibly out of date. Your file only counts for your own site (its host and subdomains), its flows must be the fixed test sentences, and it never overrides the user: the Copilot still asks before anything is bought or sent.

## Tools for the agent

| Tool | What it does |
|---|---|
| `flow_save` | Check and save a flow to `.sqiril/flows/<name>.md` |
| `test_save` | Check and save a test to `.sqiril/tests/<title>.md` |
| `test_run` | Run a test by name, or test markdown, with its flows |
| `test_list`, `test_show` | List the tests and flows, show one |
| `flow_from_test` | Move steps of a saved test into a new flow, and use it in the test |
| `project_check` | Check the whole folder: `site.json`, every flow, every test |
| `site_publish` | Show (or write to a folder) the file published for Sqiril users |
| `read_flow` | Read a flow listed in the page's site knowledge |
