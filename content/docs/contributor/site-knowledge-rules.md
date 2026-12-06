---
title: Site knowledge rules
parent: Contributor guide
nav_order: 11
---

# Site knowledge rule book

Sqiril writes flows and shortcuts for a site by itself, after tasks that went well. Nobody reviews them first, so every one must pass the LF (learned flow) and SC (shortcut) rules below before it is saved. The SP rules check the same folder when you edit a file on the Site knowledge page: a change that would break the site is refused and the old file kept. A failed **error** blocks saving; a **warn** is shown or fixed automatically. Messages start with the rule id, e.g. `[LF07]`.

## Structure

| Rule | Level | Check |
|---|---|---|
| SP01 | error | **Pack id.** An id of letters, digits, dots and dashes (up to 64 characters). It names the install folder. |
| SP02 | error | **Pack name.** A name that people will recognize in Settings. |
| SP03 | error | **Where it applies.** At least one URL pattern in matches, e.g. https://*.example.com/*. |
| SP04 | error | **Patterns are web addresses.** Every pattern starts with http:// or https://. |
| SP05 | error | **Has content.** A guide (SKILL.md body or GUIDE.md) or at least one flow. |
| SP06 | error | **Manifest.** A sqiril-pack.json folder has valid JSON. |
| SP40 | warn | **Not everywhere.** A pattern that covers every website makes the pack active on all pages. |

## Flows

| Rule | Level | Check |
|---|---|---|
| SP10 | error | **No empty flow files.** Every flows/*.md has content. |
| SP11 | warn | **Flow names.** File and flow names use lowercase letters, digits and dashes so read_flow finds them. |
| SP12 | warn | **Real steps.** A flow has at least two lines of steps, not just a title. |
| SP13 | warn | **Size limits.** Up to 40 flows and 40 tests; a flow up to 12000 characters; a guide up to 8000. Anything longer is cut off. |

## Commands

| Rule | Level | Check |
|---|---|---|
| SP20 | error | **Unique within the pack.** Two flows cannot share a command name. |
| SP21 | error | **Available.** A command cannot be a built-in chat command (/save, /help, ...) or already used by a flow in another installed pack. |
| SP22 | warn | **Questions need a command.** ask: lines are only used when the flow runs from a command. |
| SP23 | warn | **Page scope needs a command.** when: only decides where a command is shown. |
| SP24 | error | **Page scope is a web address.** when: patterns start with http:// or https:// (e.g. https://www.youtube.com/watch*). |

## Systems

| Rule | Level | Check |
|---|---|---|
| SP30 | error | **Known platforms.** platforms: lists only windows, mac, linux or unix. |
| SP31 | error | **Known ::: blocks.** A ::: block is named windows, mac, linux or unix (a typo would drop the steps for everyone). |
| SP32 | error | **Closed blocks.** Every ::: block ends with a line containing only :::. |
| SP33 | warn | **Every system covered.** A flow with system-specific steps has a block for each supported system (all three unless platforms: says otherwise). |
| SP34 | warn | **Terminal steps have blocks.** A flow that mentions the terminal has ::: blocks, so commands are right for each system. |

## Safety

| Rule | Level | Check |
|---|---|---|
| SP60 | warn | **Actions need approval.** A step that posts, sends, buys, subscribes or deletes says to get the user's approval first (confirm_with_user, showing the exact text). Better still: leave public and irreversible actions out of the pack. |
| SP61 | error | **No secrets.** No passwords, tokens, API keys or card numbers, and no step that tells Sqiril to type one. |

## Steps

| Rule | Level | Check |
|---|---|---|
| SP70 | warn | **No element numbers.** Steps do not refer to element numbers ("click element 12", "[7]"). Numbers change on every page load. |
| SP71 | warn | **No selectors.** Steps do not use CSS or XPath selectors. Describe the element by its visible label. |
| SP72 | warn | **No deep links.** Steps do not go to a deep link (a path with more than one part, or a query string). Reach the page by clicking through, so the flow survives address changes. |
| SP73 | warn | **Has an expectation.** A step says what to expect afterwards ("wait until the results list appears"), so a broken page is noticed. |

## Learned flows

| Rule | Level | Check |
|---|---|---|
| LF01 | error | **Size.** A learned flow has 2 to 12 steps. |
| LF02 | error | **Description.** One sentence saying what the flow does. |
| LF03 | error | **Name.** 2 to 5 lowercase words joined by dashes, starting with a verb (search-videos). |
| LF04 | warn | **Inputs match placeholders.** Every {placeholder} is an input and every input is used (fixed automatically); at most 6. |
| LF05 | error | **No secrets.** No passwords, codes, card numbers or tokens, and no step that types one. |
| LF06 | error | **No personal data.** No email addresses, phone numbers or long numbers; values that change are inputs. |
| LF07 | error | **Nothing from the task.** No text the user asked for (quoted text, search terms, chosen values) in the steps: those become placeholders. |
| LF08 | error | **Real labels.** Every label quoted in a step is one the run actually clicked or typed into. |
| LF09 | error | **Follows the run.** The steps mention at least one thing the run actually used. |
| LF10 | error | **No element numbers.** Same as SP70. |
| LF11 | error | **No selectors.** Same as SP71. |
| LF12 | warn | **Has an expectation.** Same as SP73. |
| LF13 | error | **Stays on the site.** Links only to the site itself, no deep links (SP72), no terminal commands. |
| LF14 | error | **Fits what is known.** It replaces only a flow Sqiril learned, and is not a copy of a flow the site already has. |
| LF15 | warn | **Actions need approval.** A step that posts, sends, buys or deletes gets an approval step (added automatically). |

## Shortcuts

| Rule | Level | Check |
|---|---|---|
| SC01 | error | **Same site, https.** A shortcut is an https address on the site it is saved for. |
| SC02 | error | **Has inputs.** 1 to 4 {inputs}: the values the user asked for (taken from addresses whose query or path held words from the task). |
| SC03 | error | **No session or personal values.** No parameters that look like sessions, tokens, codes, emails or long numbers. |
| SC04 | error | **Not private pages.** No sign-in, account, cart, checkout, payment or settings pages. |
| SC05 | error | **Size.** At most 500 characters. |
| SC06 | error | **Limit.** At most 20 shortcuts per site. |
| SC07 | error | **Real input.** The {input} is in the query, or follows a fixed path word (`/user/{user}`). A bare `/{value}/...` is a common word taken for an input. |

## Tests

| Rule | Level | Check |
|---|---|---|
| SP50 | warn | **Has tests.** tests/*.yml with a goal and an expect block. |
| SP51 | error | **Test goal.** Every test has a goal: line. |
| SP52 | error | **Test start.** start: is a full http(s) address. |
| SP53 | warn | **Test checks.** An expect: block with known checks: url_contains, text_contains, answer_contains, flow_read. |
| SP54 | error | **Test names a real flow.** flow_read: names a flow that exists in the pack. |

## How a learned flow is kept

1. **Only worthwhile tasks.** A task is looked at only if it finished, took at least two real page actions, stayed mostly on one site and used no flow already.
2. **One AI call decides and writes.** Is it a task people repeat with different values? If so, the steps are written with {inputs} instead of the values from this task.
3. **The LF rules check the draft.** If it fails, the AI gets the errors once to fix it; if it still fails, nothing is saved.
4. **Learned, then verified.** The run it came from is the first success. A second successful run that uses it makes it verified; until then the copilot is told it is unchecked.
5. **A failure is patched first.** When a run that used the flow fails, one AI call finds the step that went wrong (`fails_at`, `fail_note`) and patches it; the patch goes through the same LF rules, keeps the flow's record, and the old text is kept in `.prev/`. The patch is on trial (`trial: yes`) for one run.
6. **The trial decides.** If the next run succeeds the patch is kept and the failure note is added to the tips of the site (a failed trial teaches nothing); if it fails the earlier version comes back and counts the failure.
7. **Broken after two failures in a row.** It is hidden from the copilot. A later successful run of the same task rewrites it.
8. **Your own flows are never rewritten.** Only flows with `source: learned` are changed by Sqiril.
9. **One of several is preferred.** Flows on a site whose descriptions overlap are alternatives. The copilot is told which one to use: it is drawn by chance, weighted by each flow's successes and failures (your own flows start ahead, a flow with little data still gets a turn). The pick holds for the whole run; the others are fallbacks, unless the request needs more than one.
10. **Several flows in one run share the blame carefully.** When a run that used more than one flow fails, one AI call says which flow failed. Only that flow is counted as failed and patched; the others count as worked.

11. **The user can say a finished run was wrong.** After an answer that used a learned flow, a thumbs-down button counts the run against that flow: one win is taken back and one fail added, the same blame and repair steps follow as after a failed run. A thumbs-up is not needed, because a finished run already counts as a win.

Shortcuts follow the same learned, verified and broken steps; they come from addresses the run visited, with no AI call.
