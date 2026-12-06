---
title: The renderer
parent: Contributor guide
nav_order: 6
---

# The renderer
{: .no_toc }

1. TOC
{:toc}

`src/renderer/src` is a React 19 and TypeScript app built by Vite (through electron-vite) and styled with Tailwind CSS 4. Components are shadcn on Base UI, in `components/ui`.

## Layout

| Path | What |
|---|---|
| `main.tsx`, `App.tsx` | entry; the window layout (toolbar, tab strip, page area, chat panel) |
| `internal-page.tsx` | renders the `sqiril://` pages (settings, history, ...) |
| `components/` | `toolbar`, `tab-strip`, `chat-panel`, `new-tab`, `welcome`, `settings-panel`, `browser-settings`, `knowledge-panel` (the Brain), `site-knowledge-page`, `history-downloads`, `usage-panel`, `store-bar`, `menu-layer`, ... |
| `components/ui/` | shadcn primitives: `button`, `input`, `select`, `dropdown-menu`, `context-menu`, `dialog`, `tooltip`, `tabs`, `textarea`, `label` |
| `lib/` | `utils.ts` (`cn`), `usage.ts`, `keys.ts` (shortcut labels) |
| `env.d.ts` | the type of `window.sqiril` |

## The bridge

`src/preload/index.js` exposes `window.sqiril` with `contextBridge`. Each method is one IPC call to a handler in `src/main/index.js`: `ipcRenderer.send` for fire and forget, `invoke` for a reply, and `on(channel, cb)` returning an unsubscribe function for events from main (use it in `useEffect`). To add a feature:

1. Add the `ipcMain.handle` or `ipcMain.on` in `index.js`.
2. Expose it in `src/preload/index.js`.
3. Type it in `env.d.ts`.
4. Call it from a component.

Check the sender in main for anything sensitive (`fromApp(e)`): only Sqiril's own UI should be able to call it.

## Conventions

- **Menus, selects and right-click menus use shadcn** (`dropdown-menu`, `ui/select`, `context-menu`) or the app's `menuPopup`. No native `<select>`, no hand-rolled popups.
- **Anything that must appear above a page** has to go through the overlay or menu layer, because the page is a native view (see [Architecture]({% link contributor/architecture.md %})). Plain `z-index` will not cover it.
- **Shortcut text** goes through `kbd()` from `lib/keys.ts` (the `Tip` and `DropdownMenuShortcut` components do it for you). Write `Ctrl+X`; it shows as `⌘X` on a Mac.
- **Platform differences** in the UI use `isMac` (from the user agent, which main sets per OS). On a Mac the tab strip leaves room on the left for the window buttons; elsewhere it leaves room on the right.
- Keep UI strings plain and free of internal terms.

## Theme

`theme-provider.tsx` handles light and dark. When it changes, the UI tells main (`ui:dark`) so the Windows and Linux window-button overlay can match (macOS has no overlay).
