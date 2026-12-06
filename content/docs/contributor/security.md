---
title: Security model
parent: Contributor guide
nav_order: 5
---

# Security model
{: .no_toc }

1. TOC
{:toc}

## Principles

- **Sqiril holds no AI keys.** It runs the coding agent CLIs the user has already signed in to.
- **Every side effect is asked about.** Terminal commands, purchases and other irreversible actions go through `approvals.js`. Unattended runs pass a `confirm` that denies.
- **The agent is boxed in.** In a Copilot run the agent's own shell and file tools are disabled; it can only use the run's local MCP server.
- **Development mode is narrow.** A testing agent gets only browser and test tools.

## Approvals (`approvals.js`, `command-rules.js`)

The question is asked inside the chat: Allow once, Always allow, Allow all this session, Deny. A pending question expires after five minutes.

`command-rules.js` is plain logic with no Electron dependency, so it is unit-tested identically on every OS (`test/platform.test.mjs`):

- `commandKey(command)` returns what may be remembered, or `''`. `git status -s` becomes `git status`. Anything with shell chaining or expansion (`; & | < > ` ( ) { } $ % ^` and newlines), PowerShell cmdlets (`Verb-Noun`), and programs on `NEVER_REMEMBER` (shells, interpreters, `curl`, `ssh`, `rm`, `dd`, `sudo`, and the Windows and macOS equivalents) return `''`.
- `isRisky(command)` is a list of patterns that **always ask**, even in automatic mode: recursive delete, `sudo`, `mkfs`, `dd of=`, shutdown, `curl | sh`, force-push, `reset --hard`, fork bombs, and reads of `.ssh`, `.aws`, `.kube`, `.netrc`, Windows credentials and macOS keychains.

When you change either list, add a case to `test/platform.test.mjs`.

## Terminal (`tools.js`, `runShell`)

Runs through `/bin/sh -c` (or `cmd /d /s /c` on Windows) in a chosen folder, with a timeout (default 60 s, max 300 s) and capped output. Output returns to the model wrapped as untrusted data. Disabled while a private tab is active.

## The MCP server

See [MCP server and tools]({% link contributor/mcp.md %}): loopback only, bearer token, `Host` check, dev-mode tool list.

## Files that hold secrets

`private-file.js` (`lockFile`): mode `0600` on Linux and macOS; on Windows the inherited permissions are removed with `icacls` and only the current user is granted access. Applied to `sqiril.db`, `mcp.json` and the per-run agent config.

## Web content isolation

- Tab views: `sandbox: true`, `contextIsolation: true`, `nodeIntegration: false`.
- `autofill.js` runs in an isolated world; the page cannot see it. Passwords are handed over only when the user picks one, and only for the page's own address.
- Private tabs use a separate partition and are logged by action name only.
- The built-in blocklist (`blocklist.js`) stops requests to known ad and tracking hosts.
- Test logs hide secrets in URLs (see [Test runner internals]({% link contributor/test-runner.md %})).

## Prompt injection

Page text, command output and tool results are data. Wrappers such as `<command_output>` and the `<user_message>` markers say so in the prompt, and the in-app agent can only act through gated tools. Treat any new tool that returns web or file content the same way.

## Known gaps

- Installers are unsigned until certificates are added ([Build, install and release]({% link contributor/releasing.md %})).
- Windows file protection uses `icacls`, which has only unit-test coverage.
