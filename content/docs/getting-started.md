---
title: Getting started
nav_order: 2
---

# Getting started
{: .no_toc }

Install Sqiril, then pick the guide for what you want to do.

1. TOC
{:toc}

## Install

**Download** the installer for your system from the [Download page](https://devaraj764.github.io/sqiril-browser-site/download/):

| System | File | First start |
|---|---|---|
| macOS | `.dmg` (Apple silicon or Intel) | Drag it into Applications. The build is not notarized yet, so the first time open **System Settings › Privacy & Security** and press **Open Anyway** ([details]({% link user/troubleshooting.md %})). |
| Windows | `-setup.exe` | Installs for your user, no admin rights. If SmartScreen warns, choose **More info**, then **Run anyway**. |
| Linux | `.AppImage` or `.deb` | AppImage: `chmod +x` it and run it; it needs FUSE 2 (Ubuntu 24: `sudo apt install libfuse2t64`, Arch: `sudo pacman -S fuse2`). `.deb`: `sudo apt install ./sqiril-browser_*.deb`. |

## Start it from a terminal

Opening Sqiril from your applications menu is all a normal user needs. To start it with an option such as `--dev` or `--profile=work` (used for [testing your web app]({% link developer/quick-start.md %}) and in CI), run the installed program with that option. These guides write it as `sqiril`; use the line for your system:

| System | `sqiril` is |
|---|---|
| Linux, AppImage | the file you downloaded (or `~/.local/opt/sqiril/Sqiril-Browser.AppImage`): `./Sqiril-Browser-*.AppImage --dev --profile=work` |
| Linux, `.deb` | `sqirilbrowser --dev --profile=work` |
| macOS | `"/Applications/Sqiril Browser.app/Contents/MacOS/Sqiril Browser" --dev --profile=work` |
| Windows | `& "$env:LOCALAPPDATA\Programs\Sqiril Browser\Sqiril Browser.exe" --dev --profile=work` (PowerShell) |

To type just `sqiril`, make an alias or a small script that runs the line for your system. Every option is listed in [Settings]({% link user/settings.md %}).

## Then

| I want to | Go to |
|---|---|
| Test my own web app | [Quick start]({% link developer/quick-start.md %}): a committed, passing test in a few minutes |
| Use Sqiril as my browser, with the Copilot | [First run]({% link user/first-run.md %}): the Welcome setup, step by step |
| Change Sqiril itself | [Contributor guide]({% link contributor/index.md %}) |
