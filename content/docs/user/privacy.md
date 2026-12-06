---
title: Privacy and your data
parent: User guide
nav_order: 6
---

# Privacy and your data
{: .no_toc }

1. TOC
{:toc}

## Where your data lives

Sqiril keeps everything in one database file, `sqiril.db`, in the app data folder, plus site cookies and storage in Electron's own profile data. Nothing is sent to a Sqiril server. The only network traffic is the websites you visit, the coding agent you chose, the pages your page watchers check, a site's own guide for Sqiril (`https://<site>/.well-known/sqiril.json`, fetched at most once a day, only for a site the Copilot works on, without your cookies; turn it off on the Site knowledge page), and the update check: a request to GitHub for the list of Sqiril releases, which you can turn off in Settings › Browsing.

| System | Data folder |
|---|---|
| Linux | `~/.config/sqirilbrowser` |
| macOS | `~/Library/Application Support/sqirilbrowser` |
| Windows | `%APPDATA%\sqirilbrowser` |

A profile adds a suffix: `sqirilbrowser-work`. The database is readable only by your user.

## Private tabs

A private tab uses a separate session that is thrown away: no history, no saved sites. The Copilot logs actions in a private tab by name only, tests refuse to run in one, and terminal access is off while one is the active tab.

## Passwords

- Sqiril offers to save a login when you submit a form. Turn this off in Settings, or choose *Never for this site*.
- Passwords are encrypted with your operating system's keyring and decrypted only to fill a page on its **own address** when you pick the login, or to show or copy it in Sqiril's Passwords page.
- Passwords are **never exported**. On Linux without a real keyring (only an unencrypted fallback), saving is switched off and the Settings page says so.
- To bring passwords from Chrome, export a CSV from Chrome yourself and import that file.

## Addresses and cards

- Addresses and cards are saved only when you add them in **Settings › Browsing › Addresses and cards**. Sqiril does not collect them from forms you submit.
- Addresses are stored on your computer as plain text, like your history. A page gets one only when you pick it from the list that opens under a field; before that it sees nothing.
- A card's number is encrypted with your operating system's keyring and decrypted only when you pick the card on a secure (https) page. Without a real keyring, cards cannot be saved. The security code (CVC) is never saved, and private tabs never get the list.
- **Clear browsing data › Passwords, addresses and cards** deletes them.

## Problem reports

Sqiril records its own crashes and errors in a file on your computer (`problems.json` in your profile folder) so you can report them. Before anything is saved, your home folder, e-mail addresses, the path and query of web addresses, and long keys or tokens are removed. When a tab crashes, only that a tab crashed is recorded, not which page it was. Errors in the pages you visit are not recorded. Nothing is uploaded: **Report on GitHub** opens an issue you read and submit yourself, or not. See [Settings]({% link user/settings.md %}#problem-reports).

## Site permissions

Camera, microphone, location, notifications and similar are asked once per site, and your answer is remembered. Review or reset them in **Settings › Browsing** (Site permissions), or with the lock button left of the address bar for the current site. Local pages (`localhost`, `file:`) may use the microphone and camera without asking.

## What asks first

| What | Behaviour |
|---|---|
| **Site permissions** | Asked once per site, remembered (above). |
| **Terminal commands from the Copilot** | Every command asks first. Risky ones (`rm -rf`, `sudo`, `.ssh`, `.aws`, keychains, force-pushes) always ask, even with a saved permission. See [Approvals]({% link user/copilot.md %}#approvals-it-asks-before-it-acts). |
| **Saved command permissions** | Only simple commands are remembered (`git status`, not `git push`). Programs that can run anything, delete files or change the system are never remembered. |
| **Private tabs** | Terminal access is off while one is active. |
| **Development mode** | A coding agent gets only the browser and test tools; memory, saved pages, schedules and terminal commands are refused. |

## Ads and trackers

**Block ads and trackers** is on by default. It blocks requests from inside a page to a built-in list of well-known ad, tracking and fingerprinting hosts (and their subdomains). If a page breaks, turn it off in Settings.

## Profiles

A **profile** is a separate Sqiril: its own cookies, history, bookmarks, passwords, Brain and settings, in its own window. Create and switch them in **Settings › Profiles** or from More menu › Profiles. If you have more than one, a chooser can show at startup. Start a specific one from the command line with `--profile=name`.

## Import from Chrome

**Settings › Import and export** (also offered in the Welcome setup) reads a Chrome profile and brings in:

- bookmarks and the home page
- the last 90 days of history, typed addresses and searches
- your default search engine
- extensions you installed from the Chrome Web Store

It never modifies Chrome: its files are copied to a temporary folder first. It does **not** copy cookies or passwords. Two browsers sharing one sign-in makes many sites end it in both and sign you out of Chrome. Close Chrome first, because Chrome locks its files while it runs.

## Move your data

**Settings › Import and export** exports bookmarks and the Brain to a JSON file and imports them on another computer or profile. Passwords are not included.

## Clear browsing data

`Ctrl+Shift+Delete` opens the clear-data page: history, downloads list, cookies and site data, and more.
