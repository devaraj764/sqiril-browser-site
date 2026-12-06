---
title: Troubleshooting
parent: User guide
nav_order: 8
---

# Troubleshooting
{: .no_toc }

1. TOC
{:toc}

## Reporting a problem

More menu › **Report a problem…** opens Settings › Browsing › Problem reports. There you can see the crashes and errors Sqiril recorded and open a prefilled GitHub issue to send them, with a note about what went wrong. See [Problem reports]({% link user/settings.md %}#problem-reports).

## The Copilot says the agent is not found

The provider cards in **Settings › Sqiril Copilot** show whether each command (`claude`, `codex`, `agy`, `opencode`) was found, with its version. Install it, sign in to it in a terminal once, and reopen Settings. On Windows, npm-installed commands are `.cmd` wrappers; Sqiril finds them through your `PATH`, so make sure the folder npm installs into is on it.

## The Install button on a Copilot card fails

The card shows the error and a next step. The usual ones:

- **npm cannot write to its global folder** (`EACCES`): run the command from the card in a terminal with `sudo`, or give npm a folder of your own: `npm config set prefix ~/.npm-global` and add `~/.npm-global/bin` to your `PATH`.
- **npm was not found:** install Node.js from nodejs.org, then press Install again.
- **The download failed:** check your internet connection and any proxy.

After a successful install, open the agent once in a terminal to sign in. If Sqiril still says it is not installed, restart Sqiril: an app started from the Dock or Start menu does not always see the `PATH` your terminal has.

## OpenCode fails while loading a plugin

The error mentions a plugin in `~/.config/opencode/opencode.json`. Run `opencode upgrade`, or pin or remove that plugin, then try again.

## An AppImage does not start (Linux)

It needs FUSE 2. Arch: `sudo pacman -S fuse2`. Ubuntu 24: `sudo apt install libfuse2t64`. Or start it with `--appimage-extract-and-run`.

## Passwords will not save (Linux)

Saving needs a system keyring (GNOME Keyring or KWallet). Without one, Sqiril refuses rather than store passwords in plain text.

## A page looks broken

Turn off **Block ads and trackers** for a moment. Some sites load needed scripts from a host on the block list.

## Importing from Chrome fails

Close Chrome and try again. Chrome keeps its history file locked while it runs.

## macOS says "Electron" or "Sqiril Browser" cannot be opened because Apple cannot check it for malware

This is macOS Gatekeeper, not a virus finding. It appears when an app came from a download and is not signed and notarized by a developer Apple knows.

Sqiril's installers are not signed yet, so macOS warns the first time. Either open **System Settings › Privacy & Security**, scroll to the message about Sqiril Browser and press **Open Anyway**, or run `xattr -dr com.apple.quarantine "/Applications/Sqiril Browser.app"`. (On recent macOS versions right-click › Open no longer bypasses the check.) Signing the builds is tracked in [Build, install and release]({% link contributor/releasing.md %}).

Only do this for a Sqiril download you got from the Sqiril website, never for an app of unknown origin.

## macOS or Windows warns that the app is from an unknown developer

Installers are unsigned until the project is given a signing certificate. On macOS right-click the app and choose **Open** once. On Windows choose **More info → Run anyway**.

## Tests

Problems running tests, hidden-window input and strict mode are covered in [Writing and running tests]({% link developer/writing-tests.md %}) and [Platforms]({% link developer/platforms.md %}).
