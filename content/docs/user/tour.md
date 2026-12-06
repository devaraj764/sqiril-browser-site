---
title: A tour of the window
parent: User guide
nav_order: 2
---

# A tour of the window
{: .no_toc }

Everything you can see, from top to bottom.

1. TOC
{:toc}

```
┌───────────────────────────────────────────────────────────────┬────────────┐
│ [tab] [tab] [tab] [+]                       (memory use)      │            │
├───────────────────────────────────────────────────────────────┤  Copilot   │
│ ←  →  ⟳   [ address bar                         ] ☆ [ext] ⋯ 💬 │   chat     │
├───────────────────────────────────────────────────────────────┤   panel    │
│ bookmarks bar (when switched on)                              │            │
├───────────────────────────────────────────────────────────────┤            │
│                                                               │            │
│                      the web page                             │            │
│                                                               │            │
└───────────────────────────────────────────────────────────────┴────────────┘
```

## The tab strip

The top row shows your tabs.

- A tab shows the page's icon and title. **Click** it to switch, **middle-click** (not for pinned tabs) or click the **×** to close it, or **drag** it to reorder.
- **Right-click a tab** for its menu: pin or unpin, mute or unmute, close other tabs, and more.
- A **pinned** tab shrinks to just its icon and stays at the start.
- A tab playing sound shows a **speaker**; click it to mute.
- A **private** tab shows a mask icon.
- The **+** button opens a new tab.
- On the right, a small readout shows **memory and CPU use**; hover it for the breakdown by tab.
- An amber **Development mode** badge appears when Sqiril was started with `--dev`, `--mcp` or `--headless`, and the strip is tinted amber.
- On a Mac the window buttons (close, minimize, zoom) sit at the left of this row; on Windows and Linux they sit at the right.

## The toolbar

| Control | What it does |
|---|---|
| **Back** `Alt+←` | Previous page in this tab |
| **Forward** `Alt+→` | Next page |
| **Reload** `Ctrl+R` | Reload the page |
| **Lock button** (left of the address bar) | The connection, the site's cookies, blocked trackers and the permissions this site has; you can clear its cookies and change its permissions there |
| **Address bar** `Ctrl+L` | Type an address or search words |
| **Bookmark** (star) `Ctrl+D` | Add or remove a bookmark for this page |
| **Extension buttons** | The toolbar buttons of extensions you added |
| **More menu** (⋯) | All the less common actions (below) |
| **Toggle chat** `Ctrl+E` | Show or hide the Copilot panel |

While you type, a list of suggestions drops down from your history, the addresses you typed before and your past searches.

### Find in page

`Ctrl+F` replaces the address bar with a find box. **Enter** goes to the next match and **Shift+Enter** to the previous one; the counter shows the match number. **Esc** closes it.

### The More menu

| Item | What it does |
|---|---|
| New tab, New private tab | `Ctrl+T`, `Ctrl+Shift+N` |
| Search tabs | `Ctrl+Shift+A` |
| Reopen closed tab | `Ctrl+Shift+T`; greyed out when nothing was closed |
| Bookmark this page, Bookmarks | `Ctrl+D`, `Ctrl+Shift+B` |
| History, Downloads | `Ctrl+H`, `Ctrl+J` |
| Passwords | Your saved logins |
| Profiles | Switch or open another profile |
| Brain | What Sqiril remembers |
| Find in page | `Ctrl+F` |
| Zoom | In, out, actual size |
| Print… | `Ctrl+P` |
| More tools: Save page as…, Save as PDF…, View page source, Picture in picture, Reader view, Translate page with Sqiril Copilot, Save page to Brain | Page tools; see [Browsing]({% link user/browsing.md %}) |
| Clear browsing data… | `Ctrl+Shift+Delete` |
| Developer tools | `F12` |
| Settings | `Ctrl+,` |

## The bookmarks bar

A row of your bookmarks under the toolbar. It is off by default: turn it on in **Settings › Browsing**.

## The page

The website itself. Right-click anywhere on it for the page menu: Back, Forward, Reload, Copy, Paste, Select all, and extras. These menus are drawn by Sqiril, not by your operating system, so they look the same everywhere.

Select text and a small Sqiril bar appears with **Ask**, **Explain**, **Summarize** and **Translate**.

## The Copilot panel

The panel on the right, opened with `Ctrl+E`. It has the chat, a message box and, when relevant, cards for approvals and for resuming a flow. You can drag its left edge to resize it (double-click the edge to reset it). See [The Copilot]({% link user/copilot.md %}).

## Pages inside Sqiril

Some pages are Sqiril's own and have addresses starting with `sqiril://`: `settings`, `welcome`, `newtab`, `history`, `downloads`, `bookmarks`, `passwords`, `clear` (clear browsing data), `knowledge` (the Brain) and `packs` (site knowledge). You normally reach them from the menu or a shortcut.

## On a Chrome Web Store page

When you open a page for an extension on the Chrome Web Store, a bar appears at the bottom: **Add *name* to Sqiril Browser?** with an **Add extension** button. After adding, it says **Added**. Dismiss it with the **×**.
