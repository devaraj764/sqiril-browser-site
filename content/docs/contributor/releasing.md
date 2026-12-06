---
title: Build, install and release
parent: Contributor guide
nav_order: 10
---

# Releasing installers

Run the **release** workflow (Actions, Run workflow). It builds Linux (AppImage, deb), macOS (dmg for Apple silicon and Intel) and Windows (NSIS) installers and attaches them to the run.

To publish a release, set the version in `package.json`, then push a matching tag: `git tag v0.2.0 && git push origin v0.2.0`. A version with a suffix (`0.2.0-beta`, tag `v0.2.0-beta`) is published as a pre-release. The same workflow then also creates a GitHub release with the installers. The website's download page links to these files by name, so the names are fixed in `package.json` (`artifactName`):

| File | For |
|---|---|
| `Sqiril-Browser-<version>-mac-arm64.dmg`, `…-mac-x64.dmg` | macOS, Apple silicon and Intel |
| `Sqiril-Browser-<version>-windows-x64-setup.exe` | Windows |
| `Sqiril-Browser-<version>-linux-x86_64.AppImage`, `sqiril-browser_<version>_amd64.deb` | Linux |

## Build and install on this computer

```
npm run install:app                  # builds for this OS and installs
npm run install:app -- --build-only  # just build, into release/
npm run install:app -- --dry-run     # show the steps, change nothing
```

| System | Builds | Installs |
|---|---|---|
| Linux | AppImage (any distribution) | AppImage into `~/.local/opt/sqiril` plus a launcher entry, no sudo |
| Linux, `--native` | your distribution's package: `.deb` (Debian, Ubuntu, Mint), `.pacman` (Arch, Manjaro, EndeavourOS), `.rpm` (Fedora, RHEL, openSUSE) | `sudo dpkg -i`, `sudo pacman -U` or `sudo rpm -U`. Pick one with `--format=deb\|pacman\|rpm` |
| macOS | dmg | copies the app into `/Applications` (or `~/Applications`) |
| Windows | NSIS installer | runs it silently for the current user |

The AppImage needs FUSE 2 (Arch: `pacman -S fuse2`; Ubuntu 24: `apt install libfuse2t64`), or start it with `--appimage-extract-and-run`. Building a pacman package needs `bsdtar` (`libarchive`, already on Arch) and an rpm needs `rpmbuild`. The distribution is read from `/etc/os-release`.

`--no-build` installs the newest package already in `release/`. A build must be run on the system it is for.

## Unsigned builds
With no secrets set the installers are unsigned. macOS Gatekeeper and Windows SmartScreen warn on first run. Fine for your own team; not for the public.

## Signing (needs certificates you buy; code cannot replace this)
Add these repository secrets and the same workflow signs:

| Secret | For |
|---|---|
| `CSC_LINK`, `CSC_KEY_PASSWORD` | the code-signing certificate (.p12, base64): Developer ID on macOS, an OV/EV certificate on Windows |
| `APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD`, `APPLE_TEAM_ID` | macOS notarization |

The macOS build already has the hardened runtime on, which notarization requires.

## The website and public downloads

This repository is private, so the public side lives in **devaraj764/sqiril-browser-site** (GitHub Pages: https://devaraj764.github.io/sqiril-browser-site/). On a `v*` tag the release workflow:

1. builds the installers on Linux, macOS and Windows,
2. publishes them as a release **on the site repo** (a pre-release when the version has a suffix such as `-beta`),
3. copies `docs/`, `scripts/sqiril-test.mjs` and the version (`content/version.json`) into the site repo's `content/` folder and pushes it to its `main` branch.

The website's source is in the site repo itself. Its workflow (`.github/workflows/pages.yml` there) builds the site and deploys it to Pages with the latest release's installers in `downloads/`, so the download page serves them itself. It runs on every push, including the content push that follows each release. Installers are over 100 MB, which is too big to commit, so they travel as release assets. Changes to the site's pages and design are made in the site repo; docs changes are made here and reach the site with the next release.

This needs one secret in this repository: **`SITE_TOKEN`**, a fine-grained personal access token with **Contents: Read and write** on `devaraj764/sqiril-browser-site` only.
