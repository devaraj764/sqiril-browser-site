---
title: Contributing
parent: Contributor guide
nav_order: 7
---

# Contributing
{: .no_toc }

1. TOC
{:toc}

## Set up

Node 22 or newer.

```
git clone https://github.com/devaraj764/sqiril-browser.git
cd sqiril-browser
npm install
npm run dev:mode          # window with the dev badge and the MCP server
```

If `npm run dev` stops with `Electron uninstall`, the Electron binary was not downloaded (install scripts were off); run `node node_modules/electron/install.js` (details in [Troubleshooting]({% link user/troubleshooting.md %})).

Use a separate profile so your test data stays apart: `npm run dev:mode -- --profile=work`. If the dev server says the sandbox is unavailable (some Linux setups), use `npm run dev:nosandbox`.

## Commands

| Command | What |
|---|---|
| `npm run dev` | electron-vite dev, normal mode |
| `npm run dev:mode` | the same in development mode |
| `npm run build` | build `out/` (needed before `npx electron .`) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | unit tests (`node --test`) |
| `npm run docs:gen` / `docs:check` | write / verify the generated module reference |
| `npm run install:app` | build and install for this computer |
| `node scripts/sqiril-test.mjs tests/ci` | run the UI smoke tests against a running Sqiril |

After editing `src/main/*.js`, run `npx electron-vite build` before launching with `npx electron .`: it runs the built `out/` folder.

## Tests

- **Unit** (`test/*.test.mjs`): the markdown format (`test-md.test.mjs`) and per-platform logic (`platform.test.mjs`: agent CLI resolution on Windows, command rules, the `icacls` command, Chrome folders, Linux family). Modules that need Electron cannot be imported in `node --test`, so put testable logic in plain modules (as `command-rules.js` and `bin.js` are).
- **UI** (`tests/ci/*.md`): run in a real Sqiril. The smoke test runs headless. The real-input test needs a visible window, because hidden windows drop real keys and hover.
- **CI** (`.github/workflows/platforms.yml`): on Ubuntu, macOS and Windows it runs `npm test`, builds, starts Sqiril headless, runs the smoke test, then starts a visible window and runs the real-input test.

## Verify your change in the real app

A passing type check is not enough for UI work. Run the app, do the thing, and look at it. On a Linux machine you can use a virtual screen: `xvfb-run -a -s "-screen 0 1400x900x24" ...` with Electron started as `--no-sandbox --ozone-platform=x11 --dev --profile=<name>`, then capture it. Do not kill an instance you did not start (your own `--profile=work`).

## Conventions

- Main process code is ESM (`import`), plain JavaScript with a header comment on every file saying what it is for; `npm run docs:gen` turns those into the [Module reference]({% link contributor/modules.md %}), and CI fails when it is stale.
- Menus and selects use shadcn (see [The renderer]({% link contributor/renderer.md %})).
- Platform-specific code: check `process.platform` in one place, pass the value in so it can be tested, and keep the generic path first.
- Anything with side effects asks through `approvals.js`.
- A new setting goes in `DEFAULTS` in `settings.js`, the settings page, and the [Settings reference]({% link user/settings.md %}).
- Do not hand-write starter packs or guides for popular websites. Sqiril learns site knowledge from use; publishing or selling it is later work.
- Treat user details (name, email) as private: never put them in docs, logs, test data or requests to outside services.

## Adding things

| To add | Start in | Then |
|---|---|---|
| A tool for agents | `tools.js` or `webtest.js` | schema, dev-mode decision, skill text ([MCP]({% link contributor/mcp.md %})) |
| A test step or check | `webtest.js` | schema, `test-md.js`, round-trip test, docs ([Test runner]({% link contributor/test-runner.md %})) |
| A table | `db.js` `MIGRATIONS` | module, docs ([Data]({% link contributor/data.md %})) |
| A UI feature | `index.js` handler | preload, `env.d.ts`, component ([Renderer]({% link contributor/renderer.md %})) |
| A platform difference | the module | a pure function plus a test in `platform.test.mjs` |

## Documentation

The docs site is `docs/` (Jekyll, `just-the-docs`), published by GitHub Pages from `main` and `/docs`. Links between pages use `{% raw %}{% link path.md %}{% endraw %}`.

The public website (landing page, download page and these docs as an Astro + Starlight site) lives in its own repo, **devaraj764/sqiril-browser-site**. Each release copies `docs/`, `scripts/sqiril-test.mjs` and the version into its `content/` folder. Always edit the docs here. To preview them in the site as you write, check out the site repo next to this one and run:

```sh
cd ../sqiril-browser-site && npm install
SQIRIL_APP=../SqirilBrowser npm run dev   # http://localhost:4321, reloads when a file in docs/ changes
```

The site's `scripts/sync-docs.mjs` turns `{% raw %}{% link %}{% endraw %}`, `{: .note }` and the table-of-contents markers into Starlight's forms. The sidebar comes from `nav_order`, `parent` and `has_children`.

## Troubleshooting a source build

**`Error: Electron uninstall` when running `npm run dev`.** Electron's binary was never downloaded. First check your Node version with `node -v`: Sqiril needs **Node 22.12 or newer** (the repository has an `.nvmrc`, so `nvm use` picks the right one). Otherwise this happens when `npm install` ran with scripts turned off (`--ignore-scripts`, `ignore-scripts=true` in `~/.npmrc`, or a package manager that blocks install scripts), or when the download was blocked or interrupted. Fix it:

```
node node_modules/electron/install.js
```

Check `npm config get ignore-scripts` prints `false`. **On a Mac**, also check: (1) `node -p process.arch` should print `arm64` on an Apple Silicon Mac; `x64` means an Intel Node running under Rosetta, so install the native arm64 Node. (2) A half-downloaded file may be cached; clear it with `rm -rf ~/Library/Caches/electron` and run the install command again. (3) If macOS then says Electron "cannot be checked for malware", see the Gatekeeper entry below.

If the download itself fails (network, proxy, firewall), use a mirror: `ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/ node node_modules/electron/install.js`. If it is still broken, delete `node_modules` and run `npm install` again. `npm run dev` now checks for this first and prints these steps.

**"Sandbox" error on Linux.** Some distributions restrict the sandbox. Use `npm run dev:nosandbox` or `npm run start:nosandbox`.

**macOS says Electron cannot be checked for malware.** The app that opens is the generic `Electron.app` inside `node_modules`. Electron's official builds are signed, so the warning usually means the binary was fetched another way: from a mirror (`ELECTRON_MIRROR`), through a proxy that altered it, or by a download that was interrupted and resumed. Remove the quarantine flag from your checkout:

```
xattr -dr com.apple.quarantine node_modules/electron/dist/Electron.app
```

If it still complains, delete the broken download and fetch it again from the official source:

```
rm -rf node_modules/electron
npm install
```


