---
title: Running in CI
parent: Developer guide
nav_order: 8
---

# Running in CI
{: .no_toc }

1. TOC
{:toc}

Sqiril tests run with no AI, so CI needs only Sqiril, your app and the markdown files.

## What a CI job does

1. Install Sqiril on the runner.
2. Start your app and wait until its port answers.
3. Start Sqiril and wait for its connection file to appear.
4. Run the tests with `--quit`.
5. The job fails if the exit code is not `0`.

| Exit code | Meaning |
|---|---|
| `0` | all tests passed |
| `1` | a test failed |
| `2` | Sqiril could not be started |

## Starting Sqiril

| Situation | Command |
|---|---|
| Tests that need no real keyboard or hover | `sqiril --headless --profile=ci` |
| Linux server, headless | `xvfb-run -a sqiril --headless --profile=ci` |
| Tests that need real hover or key presses | a visible window: `xvfb-run -a sqiril --dev --profile=ci` on Linux; `sqiril --dev --profile=ci` on macOS and Windows runners |

Hidden windows drop real key presses and hover, and Sqiril falls back to script events there. That is fine for most tests, but `key by key` and hover-menu tests are only meaningful in a visible window.

The connection file appears at `<data>/sqirilbrowser-ci/mcp.json` (`~/.config` on Linux, `~/Library/Application Support` on macOS, `%APPDATA%` on Windows). Wait for it before running tests.

## The ready-made GitHub Action

On a Linux runner, one step installs Sqiril, starts your app, runs the tests and uploads an HTML report:

```yaml
name: ui-tests
on: [push, pull_request]
jobs:
  ui:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npm ci
      - uses: devaraj764/sqiril-browser-site@main
        with:
          tests: .sqiril/tests
          version: 0.2.2-beta              # pin it; "latest" takes the newest release
          start: npm run dev -- --port 5173
          wait-for: http://localhost:5173
```

| Input | Default | What it does |
|---|---|---|
| `tests` | the project's `.sqiril/tests` | A folder or one test file |
| `version` | `latest` | The Sqiril version to install |
| `start` | | A command that starts your app in the background |
| `wait-for` | | An address to wait for (up to 2 minutes) before testing |
| `window` | `hidden` | `visible` for visual checks (`to look like`) and real key presses |
| `args` | | More arguments for the runner, such as `--lenient port=5173` |
| `report` | `sqiril-report.html` | The HTML report |
| `junit` | `sqiril-results.xml` | JUnit results, for test-result viewers |
| `upload` | `true` | Upload the report, the JUnit file and failure screenshots as the artifact `sqiril-report` |
| `publish` | | The folder your site serves as is, such as `public`. When every test passes, `<folder>/.well-known/sqiril.json` is written for Sqiril users ([Publish your site's knowledge]({% link developer/project-folder.md %}#publish-it-for-sqiril-users)); deploy it in a later step of the same job |

The job fails when a test fails. The report shows every test with its steps; a failed test is opened, with the screenshot, the last requests and the console messages. To do it by hand, or on macOS and Windows, use the steps below.

## Reports

`sqiril-test.mjs` writes reports when you ask for them, on any system:

```sh
node sqiril-test.mjs --quit --report=report.html --junit=results.xml
```

- `--report=file.html`: one self-contained page (screenshots included) with every test, its steps and timings. A failed test also shows the page's last requests (faked ones marked) and its console errors and warnings.
- `--update-screens`: accept changed pictures of visual checks as the new baselines (see [Looks the same](sentence-reference.md#looks-the-same-visual-checks)). Visual checks need a visible window, so start Sqiril with `--dev` under `xvfb-run` for them, not `--headless`.
- `--junit=file.xml`: JUnit XML, which GitHub (through a test-report action), GitLab (`artifacts: reports: junit:`) and Jenkins show as test results.

## GitHub Actions by hand (Linux)

```yaml
name: ui-tests
on: [push, pull_request]
jobs:
  ui:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npm ci

      # Install Sqiril (see "Getting Sqiril onto the runner" below)
      - run: ./ci/install-sqiril.sh

      - name: Start the app
        run: |
          npm run dev -- --port 5173 &
          npx wait-on http://localhost:5173

      - name: Start Sqiril
        run: |
          xvfb-run -a sqiril --headless --profile=ci &
          for i in $(seq 1 60); do [ -f ~/.config/sqirilbrowser-ci/mcp.json ] && break; sleep 1; done

      - name: Run the UI tests
        run: node sqiril-test.mjs --profile=ci --quit
```

`sqiril-test.mjs` is the runner. Download it once from the [Download page](https://devaraj764.github.io/sqiril-browser-site/download/) and commit it at the root of your repo: it is one file, needs Node 22 and no packages, and talks to Sqiril over its local connection.

## macOS and Windows runners

Sqiril runs headless on both without a wrapper:

```yaml
      - name: Start Sqiril
        shell: bash
        run: |
          sqiril --headless --profile=ci &
          # then wait for mcp.json as above, using the data folder for the system
```

Sqiril's own repository runs this on Ubuntu, macOS and Windows in `.github/workflows/platforms.yml`; use it as a worked example.

## GitLab CI

```yaml
ui-tests:
  image: node:22
  script:
    - ./ci/install-sqiril.sh
    - npm ci && (npm run dev -- --port 5173 &) && npx wait-on http://localhost:5173
    - (xvfb-run -a sqiril --headless --profile=ci &) 
    - for i in $(seq 1 60); do [ -f ~/.config/sqirilbrowser-ci/mcp.json ] && break; sleep 1; done
    - node sqiril-test.mjs --profile=ci --quit
```

The image needs the libraries Electron requires (`xvfb`, GTK and NSS libraries); on Debian-based images install `xvfb libgtk-3-0 libnss3 libasound2`.

## Getting Sqiril onto the runner

Fetch the installer from the [Download page](https://devaraj764.github.io/sqiril-browser-site/download/) in the job and install it, in `ci/install-sqiril.sh` (the file names are on that page, with the version in them). On Linux the `.deb` is simplest (`sudo apt install ./sqiril-browser_*.deb`, then `sqirilbrowser` is the command; the examples above write `sqiril`). An AppImage needs FUSE 2, or run it with `--appimage-extract-and-run`. Pin the version in the URL so a new release cannot change your results.

## Keep the failures

Failed runs print a screenshot path on the runner. Upload the Pictures folder as an artifact so you can look at it:

```yaml
      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: sqiril-screenshots
          path: ~/Pictures/Sqiril Browser/
```
