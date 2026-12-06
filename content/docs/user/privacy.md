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

Sqiril keeps everything in one database file, `sqiril.db`, in the app data folder, plus site cookies and storage in Electron's own profile data. Nothing is sent to a Sqiril server. The only network traffic is the websites you visit and the coding agent you chose.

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
