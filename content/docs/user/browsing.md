---
title: Browsing
parent: User guide
nav_order: 3
---

# Browsing
{: .no_toc }

1. TOC
{:toc}

## Opening pages

Press `Ctrl+L` (or click the address bar), type, and press Enter.

- **A web address** (`example.org`, `https://example.org/page`) opens that page. `https://` is added if you leave it off; for `localhost` and `127.0.0.1` it is `http://`, because local servers rarely have a certificate.
- **Anything else** is searched with your search engine.
- **Suggestions** appear as you type, from your history, the addresses you typed before and your past searches. Use the arrow keys to move through them and Enter to open one.
- **A page that cannot be opened** (no connection, unknown address, refused, bad certificate) shows a plain error page with the reason. Reloading uses the real address.

Press `Alt+←` and `Alt+→` for back and forward, `Ctrl+R` or `F5` to reload.

## Tabs

| To | Do |
|---|---|
| Open a tab | `Ctrl+T` or the **+** button. The new-tab page shows tiles for the sites you visit most. |
| Close a tab | `Ctrl+W`, the **×**, or middle-click it |
| Bring back a closed tab | `Ctrl+Shift+T` (it remembers recently closed tabs) |
| Switch | Click it, `Ctrl+Tab` / `Ctrl+Shift+Tab` for next and previous, `Ctrl+1`…`Ctrl+8` for that position, `Ctrl+9` for the last |
| Find a tab by name | `Ctrl+Shift+A`, then type part of its title or address |
| Reorder | Drag it |
| Pin, mute, close others | Right-click the tab |

**Pinned tabs** are small and stay at the start. **Muting** a tab silences it; the speaker on a tab means it is playing sound.

**Reopen my tabs when Sqiril starts** is on by default: the tabs you had open are back next time.

**Unused tabs sleep.** After 15 minutes without use a tab is put to sleep to save memory (Settings › Browsing). It reloads when you click it.

### Private tabs

`Ctrl+Shift+N` opens a private tab: a separate, temporary session. Nothing from it goes into your history or the new-tab tiles, and the Copilot's activity log records only the name of what it did there. See [Privacy]({% link user/privacy.md %}).

## Bookmarks

- **Add or remove**: `Ctrl+D` or the star in the toolbar.
- **Browse and search**: `Ctrl+Shift+B` opens the Bookmarks page. Use the folder button to organise them into folders.
- **Bookmarks bar**: turn it on in Settings › Browsing to keep them one click away.
- **Move them**: Settings › Import and export saves bookmarks to a file or brings them in from Chrome.

## History

`Ctrl+H` opens History: the pages you opened, newest first, with search. Sqiril keeps 90 days. Delete single entries from the list, or everything from **Clear browsing data**.

## Downloads

Files go to your Downloads folder. `Ctrl+J` opens the list: open a finished file, show it in its folder, or clear the entry.

## Find, zoom, print and save

| To | Do |
|---|---|
| Find text on the page | `Ctrl+F` (Enter next, Shift+Enter previous, Esc to close) |
| Zoom in, out, reset | `Ctrl++`, `Ctrl+-`, `Ctrl+0`. Zoom is remembered **per site**. |
| Print | `Ctrl+P` |
| Save the page | `Ctrl+S`, or More menu › More tools › **Save page as…** (HTML) or **Save as PDF…** |
| View the page's source | `Ctrl+U` |
| Developer tools | `F12` |

## More tools

In the More menu under **More tools**:

- **Reader view** strips the page to its article text in place; reload or leave the page to get the original back.
- **Picture in picture** floats a playing video above your other windows.
- **Translate page with Sqiril Copilot** asks the Copilot to translate the page (needs the Copilot set up).
- **Watch for changes** (right-click a page) checks a part of the page or the whole page in the background and notifies you when it changes. See [Page watchers]({% link user/copilot.md %}#page-watchers).
- **Save page to Brain** keeps the page, with a summary, in your [Brain]({% link user/brain-and-flows.md %}).

## Fill in addresses and cards

Add your addresses and cards in **Settings › Browsing › Addresses and cards**. On a form, click an empty field for a name, an address, an email or phone number, or a card number. A small list of what you saved opens under the field; pick one and Sqiril fills the related fields of that form, including state and country dropdowns. Nothing is filled until you pick.

- Fields you already typed in are left as they are.
- Cards are offered only on secure (https) pages. Type the security code (CVC) yourself: Sqiril never saves it.
- Login forms show your saved logins instead, and private tabs show neither.

## Select text for a quick question

Select text on a page and a small Sqiril bar appears. **Ask** lets you ask about it, **Explain** and **Summarize** do what they say, **Translate** translates it. In an editable field you can have the selection rewritten; if the text changed meanwhile, the new version is copied to your clipboard so you can paste it. Turn the bar off in Settings › Browsing. These use the Copilot, so they need an agent connected ([The Copilot]({% link user/copilot.md %})).

## Extensions

Sqiril loads Chrome extensions. Electron supports only part of the extension API: content scripts, many background features and storage work; some things, such as toolbar popups of certain extensions, may not.

- **From the Chrome Web Store**: open an extension's page. A bar appears at the bottom, **Add *name* to Sqiril Browser?** Press **Add extension**.
- **From a folder**: Settings › Chrome Extensions lets you add an unpacked extension (a folder containing `manifest.json`).
- **From Chrome**: the Welcome setup (or Import and export) can bring over extensions you installed from the Web Store.
- **Toolbar buttons**: added extensions show buttons in the toolbar; you can hide one in Settings › Chrome Extensions.

## Keyboard shortcuts

| Action | Shortcut |
|---|---|
| New tab / new private tab | `Ctrl+T` / `Ctrl+Shift+N` |
| Close tab / reopen closed tab | `Ctrl+W` / `Ctrl+Shift+T` |
| Next / previous tab | `Ctrl+Tab` / `Ctrl+Shift+Tab` |
| Go to tab 1 to 8 / last tab | `Ctrl+1`…`8` / `Ctrl+9` |
| Search tabs | `Ctrl+Shift+A` |
| Address bar | `Ctrl+L` |
| Find in page | `Ctrl+F` |
| Reload | `Ctrl+R`, `F5` |
| Back / forward | `Alt+←` / `Alt+→` |
| Bookmark this page / Bookmarks | `Ctrl+D` / `Ctrl+Shift+B` |
| History / Downloads | `Ctrl+H` / `Ctrl+J` |
| Zoom in / out / reset | `Ctrl++` / `Ctrl+-` / `Ctrl+0` |
| Print / Save page / View source | `Ctrl+P` / `Ctrl+S` / `Ctrl+U` |
| Developer tools | `F12` |
| Clear browsing data | `Ctrl+Shift+Delete` |
| Settings | `Ctrl+,` |
| Show or hide the Copilot | `Ctrl+E` |

On a Mac use **⌘** instead of **Ctrl** (and **⇧** for Shift).
