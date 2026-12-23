// Takes the XO Cowork guide's screenshots: the real app, unchanged, against xo-coworker's own fake Space filled with
// the made-up projects in seed.mjs. See README.md.
//   node capture.mjs <xo-coworker checkout> [--out dir] [--part 1/4] [--only name,name] [--dump]
//   node capture.mjs --report [--out dir]   writes capture-report.json for the pictures already taken
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { pictures } from "./pictures.mjs";
import { DEPLOYING, LIVE, PERSONAS, seed, TERMS } from "./seed.mjs";
import { SHOTS } from "./shots.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const flag = (name, fallback) =>
  argv.includes(name) ? argv[argv.indexOf(name) + 1] : fallback;
const out = path.resolve(
  flag("--out", path.join(here, "../../public/images/xo-cowork")),
);
const [part, parts] = flag("--part", "1/1").split("/").map(Number);
const only = flag("--only", "")?.split(",").filter(Boolean);

// the xo-coworker commit the checked-in pictures show
const SOURCE_REVISION = "a3e0f3bc1206c4433998f43280bf17073cb03218";

if (argv.includes("--report")) {
  const files = (await readdir(out)).filter((f) => f.endsWith(".png")).sort();
  const names = SHOTS.map((s) => `${s.name}.png`);
  const wrong = [
    ...names.filter((n) => !files.includes(n)).map((n) => `not taken: ${n}`),
    ...files
      .filter((f) => !names.includes(f))
      .map((f) => `not in shots.mjs: ${f}`),
  ];
  if (wrong.length) {
    console.error(wrong.join("\n"));
    process.exit(1);
  }
  const images = [];
  for (const file of files) {
    const png = await readFile(path.join(out, file));
    images.push({
      name: file,
      width: png.readUInt32BE(16),
      height: png.readUInt32BE(20),
      bytes: png.length,
      sha256: createHash("sha256").update(png).digest("hex"),
    });
  }
  await writeFile(
    path.join(here, "capture-report.json"),
    `${JSON.stringify({ source_repository: "xo-coworker", source_revision: SOURCE_REVISION, images }, null, 2)}\n`,
  );
  console.log(`${images.length} pictures`);
  process.exit(0);
}

const source = path.resolve(argv[0]);
const git = (...args) =>
  execFileSync("git", ["-C", source, ...args], { encoding: "utf8" }).trim();
const revision = git("rev-parse", "HEAD");
if (revision !== SOURCE_REVISION) {
  console.error(
    `${source} is at ${revision}, but the pictures follow ${SOURCE_REVISION}. Check that commit out, or change SOURCE_REVISION and take every picture again.`,
  );
  process.exit(1);
}
if (git("status", "--porcelain")) {
  console.error(
    `${source} has changed files. The pictures must show the app as it was released.`,
  );
  process.exit(1);
}
const { startSpace } = await import(
  pathToFileURL(path.join(source, "e2e/lib/space.mjs"))
);
const playwright = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const { chromium } = playwright.default ?? playwright;

const PROMPT =
  "\x1b[1;32malex@xo\x1b[0m:\x1b[1;34m~/bakery-site\x1b[0m (\x1b[33mmain\x1b[0m) $ ";
const SCREEN = `${PROMPT}npm run dev\r\n\r\n> juniper-bakery@1.0.0 dev\r\n> serve --port 4000\r\n\r\n  \x1b[32m✓\x1b[0m Ready on \x1b[36mhttp://localhost:4000\x1b[0m\r\n\r\n  GET /              \x1b[32m200\x1b[0m   12 ms\r\n  GET /styles.css    \x1b[32m200\x1b[0m    3 ms\r\n  GET /order         \x1b[32m200\x1b[0m    9 ms\r\n`;
// what the app asks for and works without
const OPTIONAL = [/^GET \/api\/models\/status$/];

const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
});
const images = await pictures(browser);
await mkdir(out, { recursive: true });
let failed = 0;

for (const shot of SHOTS.filter((s, i) =>
  only.length ? only.includes(s.name) : i % parts === part - 1,
)) {
  const data = structuredClone(seed);
  if (shot.live) {
    data.routes["GET /api/deploy/bakery-site/check"] = LIVE.check;
    data.routes["GET /api/deploy/bakery-site/preflight"] = LIVE.preflight;
  }
  if (shot.deploying) {
    data.routes["GET /api/deploy/bakery-site/check"] = DEPLOYING.check;
    data.routes["GET /api/deploy/bakery-site/preflight"] = LIVE.preflight;
  }
  shot.seed?.(data);
  const space = await startSpace({ root: source, seed: data });
  const phone = shot.phone && {
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  };
  const context = await browser.newContext({
    viewport: { width: 1440, height: shot.height ?? 1000 },
    reducedMotion: "reduce",
    locale: "en-GB",
    timezoneId: "UTC",
    ...phone,
  });
  const problems = [];
  try {
    await context.clock.setFixedTime(new Date(data.now));
    await context.addInitScript((storage) => {
      for (const [k, v] of Object.entries(storage)) localStorage.setItem(k, v);
    }, shot.storage ?? {});
    const page = await context.newPage();
    page.setDefaultTimeout(6000);
    page.on("pageerror", (e) =>
      problems.push(`page error: ${e.message.slice(0, 300)}`),
    );
    await page.route(/^https?:\/\/(?!(127\.0\.0\.1|localhost)[:/])/, (route) =>
      route.abort(),
    ); // nothing leaves this machine
    await page.route(/\/api\/xo-projects\/[^/]+\/image\b/, (route) => {
      const body =
        images[
          path.basename(
            new URL(route.request().url()).searchParams.get("relative_path") ??
              "",
            ".png",
          )
        ];
      return body
        ? route.fulfill({ contentType: "image/png", body })
        : route.fallback();
    });
    // the fake Space calls every file code; the real one says when it's Markdown, and the app then shows it formatted
    await page.route(
      /\/api\/xo-projects\/[^/]+\/file\?.*\.md\b/,
      async (route) => {
        const response = await route.fetch(),
          json = await response.json();
        const file = json.data ?? json;
        Object.assign(
          file,
          { kind: "markdown" },
          file.name === "README.md" && { version: "sha256:v4" },
        ); // v4: the newest in the seeded history
        return route.fulfill({ response, json });
      },
    );
    // three answers the fake Space's fixed routes can't give: a refusal, one that depends on the query, and a stream
    await page.route(
      /\/api\/chat\/runtimes\/(?!opencode\/)[^/]+\/model-servers$/,
      (route) =>
        route.fulfill({
          status: 404,
          json: { detail: { code: "no_model_servers", message: "" } },
        }),
    ); // only OpenCode uses local models
    await page.route(/\/api\/personas\?/, (route) => {
      const json =
        PERSONAS[new URL(route.request().url()).searchParams.get("project")];
      return json ? route.fulfill({ json }) : route.fallback();
    });
    let watched = false; // once: the app reconnects when a stream ends, and a replay would send the deploy back to its first step
    if (shot.deploying)
      await page.route(/\/api\/deploy\/bakery-site\/watch\b/, (route) => {
        if (watched) return; // left waiting, as a quiet stream would be
        watched = true;
        return route.fulfill({
          contentType: "text/event-stream",
          body: DEPLOYING.watch(shot.deploying),
        });
      });
    await page.route(/\/api\/terminal\/sessions\/[^/]+\/attach$/, (route) =>
      route.fulfill({ json: { ticket: "example", ticket_expires_in: 30 } }),
    );
    await page.routeWebSocket(/\/api\/terminal\/sessions\/[^/]+\/ws/, (ws) => {
      const id = /sessions\/([^/]+)\/ws/.exec(ws.url())[1];
      ws.onMessage((message) => {
        if (typeof message !== "string" || !message.includes('"auth"')) return;
        ws.send(
          JSON.stringify({
            type: "ready",
            terminal: TERMS.find((t) => t.id === id),
          }),
        );
        ws.send(Buffer.from(SCREEN));
      });
    });
    await shot.before?.(page, space);
    await page.goto(`${space.base}/`);
    await page.waitForSelector("#projects button", {
      timeout: 25000,
      state: shot.phone ? "attached" : "visible",
    });
    await page.waitForTimeout(500);
    await shot.run(page, space);
    await page.waitForTimeout(2000); // the sidebar settles after the page's own content
    if (argv.includes("--dump"))
      console.log(
        await page.evaluate(() =>
          [
            ...document.querySelectorAll(
              "button,[role=tab],[role=menuitem],[role=option],input,textarea,select,summary",
            ),
          ]
            .filter((e) => e.getClientRects().length && !e.closest("#side"))
            .map(
              (e) =>
                `${e.tagName.toLowerCase()}#${e.id}.${e.className} ${[
                  ...e.attributes,
                ]
                  .filter((a) => a.name.startsWith("data-"))
                  .map((a) => `${a.name}=${a.value.slice(0, 40)}`)
                  .join(
                    " ",
                  )} «${(e.getAttribute("aria-label") || e.innerText || e.placeholder || "").replace(/\s+/g, " ").slice(0, 50)}»`,
            )
            .join("\n"),
        ),
      );
    await (shot.crop ? page.locator(shot.crop).first() : page).screenshot({
      path: path.join(out, `${shot.name}.png`),
    });
  } catch (error) {
    problems.push(error.message.split("\n").slice(0, 3).join(" "));
    await context
      .pages()[0]
      ?.screenshot({ path: `/tmp/failed-${shot.name}.png` })
      .catch(() => {});
  }
  problems.push(
    ...new Set(
      space.misses
        .filter((m) => !OPTIONAL.some((o) => o.test(m)))
        .map((m) => `not in the seed: ${m}`),
    ),
  );
  problems.push(
    ...space.store.writes
      .filter((w) => w.unknown)
      .map((w) => `write not in the seed: ${w.method} ${w.path}`),
  );
  console.log(
    problems.length ? "PROBLEM" : "ok",
    shot.name,
    problems.join(" | "),
  );
  if (problems.length) failed += 1;
  await context.close().catch(() => {});
  await space.close();
}
await browser.close();
process.exit(failed ? 1 : 0);
