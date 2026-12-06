# Sqiril Browser website

The public site for Sqiril Browser: landing page, download page and docs (Astro + Starlight), deployed to GitHub Pages at
https://devaraj764.github.io/sqiril-browser-site/. The installers are the assets of this repo's releases.

## What lives where

- **This repo:** the site itself, in `src/` (pages, components, styles), `scripts/sync-docs.mjs` and `astro.config.mjs`. Edit it here.
- **`content/`:** the docs, `sqiril-test.mjs` and the app version. The app repo's release workflow overwrites it for every
  release, so don't edit it here: change the docs in the app repo.
- **Releases:** the app repo's release workflow publishes the installers here as release `v<version>`.

`.github/workflows/pages.yml` builds the site and deploys it with the latest release's installers in `downloads/`. It runs
on every push to `main` (including the app release's content push) and by hand.

## Working on it

```sh
npm install
npm run dev                                       # http://localhost:4321, docs from content/
SQIRIL_APP=../SqirilBrowser npm run dev           # docs live from an app checkout, reloaded as you edit them
npm run build                                     # static site in dist/
npm test
```
