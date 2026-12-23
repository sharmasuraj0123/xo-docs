# XO Cowork guide screenshots

The pictures in `public/images/xo-cowork/` show the real, unmodified XO Cowork app in
a browser. They are not mock-ups. Everything in them is made up: the owner "Alex
Example", the projects, messages, decisions, usage, services and keys.

They follow xo-coworker commit `a3e0f3bc1206c4433998f43280bf17073cb03218` (the
December 22, 2026 release). `capture-report.json` records that commit and each
picture's size and hash.

## How it works

- `capture.mjs` starts xo-coworker's own fake Space (`e2e/lib/space.mjs`), which serves
  the app and answers its API from a list of prepared answers. No agent, server or
  account is involved. Requests to any other machine are blocked.
- `seed.mjs` holds the made-up data. The clock is fixed at December 8, 2026, 10:30 UTC.
- `pictures.mjs` draws the few pictures the made-up projects contain.
- `shots.mjs` lists each picture and the clicks that lead to it.

A picture fails when the page reports an error, or asks for something the seed doesn't
have. The failed page is saved as `/tmp/failed-<name>.png`.

## Take them again

You need Node.js 20 or later, Playwright with Chromium, and a separate xo-coworker
checkout at the commit above. The script refuses another commit, or a checkout with
changed files. From this repository:

```sh
node scripts/cowork-ui-preview/capture.mjs ../xo-coworker
node scripts/cowork-ui-preview/capture.mjs --report
```

- `--only inbox,usage` takes just those.
- `--part 1/2` and `--part 2/2` split the list. Run no more parts at once than the
  machine has processors, or pages time out.
- `--dump` prints the buttons on the page, to help find the next click.
- `PLAYWRIGHT_MODULE` is the path to Playwright's `index.mjs` when it's installed
  elsewhere. `PLAYWRIGHT_CHROMIUM_EXECUTABLE` picks another Chromium.

For a newer release, use its checkout, change `SOURCE_REVISION` in `capture.mjs`, take
them all again and look at every one: a changed screen can pass without an error.

## What they don't show

The answers are prepared, so the pictures prove how the app looks, not that a deploy,
a sign-in or a sent message works. Four answers are made in `capture.mjs` rather than
in the seed: which agents belong to a project, the deploy's progress, that a Markdown
file is Markdown, and that only OpenCode uses local models.
