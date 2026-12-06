---
title: Tutorial
parent: Developer guide
nav_order: 2
---

# Tutorial: your first tests, step by step
{: .no_toc }

This tutorial uses a tiny page you create yourself (two lines of HTML), so you can follow every step exactly and see the same output. It takes about ten minutes. The output shown is real, from a run of these commands.

1. TOC
{:toc}

## What you need

- Sqiril installed from the download ([Getting started]({% link getting-started.md %})). You do not need the Sqiril source code.
- `sqiril-test.mjs` from the [Download page](https://devaraj764.github.io/sqiril-browser-site/download/), and Node 22 or newer to run it.
- Python 3, only to serve the page (any static server works).

## 1. Serve the example page

Make a folder with one file in it, and serve it:

```
mkdir -p tutorial/page && cd tutorial
cat > page/index.html <<'HTML'
<!doctype html><title>Smoke</title><h1>Sqiril smoke page</h1>
<button onclick="document.getElementById('o').textContent='Pressed'">Press me</button><p id="o"></p>
HTML
python3 -m http.server 5199 --directory page
```

Open `http://127.0.0.1:5199/` in any browser. You see a heading, **Sqiril smoke page**, and a button, **Press me**. Pressing the button writes **Pressed** below it. That is all the page does, which keeps the tests easy to read.

Leave this terminal running.

## 2. Start Sqiril so you can watch

The runner starts Sqiril by itself when it is not running (hidden, and closed again at the end). In this tutorial you want to see it, so start it yourself in a second terminal:

```
sqiril --dev --profile=tutorial
```

(`sqiril` is the installed program: [how to start it on your system]({% link getting-started.md %}#start-it-from-a-terminal).)

A Sqiril window opens with an amber **Development mode** badge. The profile `tutorial` keeps this session's cookies and settings apart from your normal browsing. Sqiril has just written the connection file the test runner needs, `<data>/sqirilbrowser-tutorial/mcp.json`.

## 3. Write a test

Create `my-tests/press.md` (any folder works):

```markdown
# Press shows a message
start: http://127.0.0.1:5199/

1. Expect the text "Sqiril smoke page"
2. Click button "Press me"
3. Expect the text "Pressed"
4. Expect no console errors
```

Read it as a person would: open the page, check the heading is there, press the button, check the message appeared, check nothing broke in the console. Each numbered line is one step. The file has a title (`#`), a starting address (`start:`) and numbered steps, and nothing else.

## 4. Run it

In a third terminal, in the `tutorial` folder next to `sqiril-test.mjs`:

```
node sqiril-test.mjs my-tests/press.md --profile=tutorial
```

```
PASS Press shows a message (281 ms, 4 steps run)
  ✓ 1. expect text "Sqiril smoke page" (51 ms)
  ✓ 2. click button "Press me" (150 ms)
  ✓ 3. expect text "Pressed" (0 ms)
  ✓ 4. expect no_console_errors (1 ms)

all 1 test(s) passed
```

In the Sqiril window you saw the page load and the button get pressed. The exit code is `0` (check with `echo $?`).

To watch it more slowly, add `--slow`, which pauses 500 ms before each step (`--slow=1500` for 1.5 s).

## 5. Make it fail on purpose

A test that cannot fail tells you nothing. Change step 3 to something the page never says:

```markdown
# Press shows a message
start: http://127.0.0.1:5199/

1. Click button "Press me"
2. Expect the text "Thank you!"
3. Expect no console errors
```

Run it again:

```
FAIL Press shows a message (5461 ms, 2 steps run)
  ✓ 1. click button "Press me" (206 ms)
  ✗ 2. expect text "Thank you!" (5078 ms)
      text: the page does not show "Thank you!"
      the page shows: page text: Sqiril smoke page Press me Pressed
  at http://127.0.0.1:5199/
  screenshot: /home/you/Pictures/Sqiril Browser/FAIL-Press-shows-a-message-step2-1796450780874.png

1 of 1 test(s) failed
```

Read it from the top:

- `FAIL` and how long it took.
- Step 1 passed; step 2 failed. A check waits up to five seconds for its text to appear before it gives up (hence 5078 ms), because pages often update a moment after a click.
- The reason, then **what the page was showing instead**, so you can see right away that it says "Pressed", not "Thank you!".
- The page address, and a **screenshot** of the moment of failure (open the file).
- The exit code is `1`.

Put the test back the way it was.

## 6. Names and matching

You name things the way a person reads the screen. Try changing step 2 to `Click button "Press"`. It still passes: if a shorter name matches exactly one element, that element is used. If it matched two, Sqiril would not guess: it would fail and list both, and you would narrow it with `in "…"`, `number 2` or a more exact name. Prefer the full visible name; short names are fine only when they are unambiguous. More in [Writing and running tests]({% link developer/writing-tests.md %}) and the [Sentence reference]({% link developer/sentence-reference.md %}).

## 7. Real typing and hovering

This second page has a hover menu and a text field that logs real key presses. Save it as `page/input.html` (the server from step 1 picks it up):

```html
<!doctype html><title>hv</title>
<style>#m{display:none}#nav:hover+#m,#m:hover{display:block}</style>
<a href="#" id="nav">Menu</a><div id="m"><a href="#x">Secret item</a></div>
<label for="q">Search</label><input id="q"><div id="out"></div><div id="keys"></div>
<script>q.addEventListener('keydown',e=>keys.textContent+=e.key+',');q.addEventListener('input',()=>out.textContent='Results for '+q.value)</script>
```

Create `my-tests/input.md`:

```markdown
# Real input
start: http://127.0.0.1:5199/input.html

1. Hover over link "Menu"
2. Expect "Secret item" to be visible
3. Type "ab" into "Search" key by key
4. Expect the text "a,b,"
5. Expect the text "Results for ab"
```

```
node sqiril-test.mjs my-tests/input.md --profile=tutorial
```

```
PASS Real input (3734 ms, 5 steps run)
  ✓ 1. hover over link "Menu" (263 ms)
  ✓ 2. expect visible {"text":"Secret item"} (5 ms)
  ✓ 3. type "ab" into "Search" key by key (185 ms)
  ✓ 4. expect text "a,b," (1 ms)
  ✓ 5. expect text "Results for ab" (2 ms)
```

`Hover over` moves a real pointer, which opens menus that only open on hover. `key by key` sends real key presses, so `keydown` handlers run (the page logs `a,b,`). Without `key by key`, `Type` sets the value and fires the `input` event, which is quicker and enough for most forms.

{: .warning }
Real hover and key presses need a **visible window**. A hidden (headless) window does not receive them, and Sqiril falls back to simulating them from script. Then step 4 would fail, because no real key press happened. See [Running in CI]({% link developer/ci.md %}).

## 8. When Sqiril is not running

Use a profile that is not running, and run a test:

```
node sqiril-test.mjs my-tests/press.md --profile=nope
```

```
Starting Sqiril (profile nope, hidden)…
PASS Press shows a message (…)
…
Sqiril closed.
```

The runner started Sqiril itself, hidden, and closed it when it was done (add `--keep` to leave it open). Without `--profile` it uses the `dev` profile, the same one coding agents use. If Sqiril cannot be started (not installed, or no display on a Linux server without `xvfb-run`), the exit code is `2`, which CI treats as "the tool did not run", different from `1`, "a test failed".

## 9. Run a whole folder, then close Sqiril

```
node sqiril-test.mjs my-tests/ --profile=tutorial --quit
```

It runs every `.md` and `.json` file in the folder in name order, prints a summary line (`all 2 test(s) passed`), and `--quit` closes Sqiril at the end (`Sqiril closed.`), which is what you want in CI.

## 10. Let your agent write the next one

You wrote those by hand. Normally your coding agent writes them: connect it ([Coding agents]({% link developer/agents.md %})) and say:

> Open http://127.0.0.1:5199/, press the button, and write a test for it. Add a check that nothing was logged to the console, then run it and save it to `my-tests/press2.md`.

The agent explores in the Sqiril window, drafts the steps, adds checks, runs the test and saves the file. You review the markdown like any other code. See [Coding agents]({% link developer/agents.md %}#prompts-that-work) for prompts that work well.

## Where next

- [Sentence reference]({% link developer/sentence-reference.md %}): every sentence you can use, exactly.
- [Test recipes]({% link developer/recipes.md %}): forms, login, requests, cookies.
- [Reading failures]({% link developer/failures.md %}): what each message means.
- [Running in CI]({% link developer/ci.md %}).
