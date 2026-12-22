// A made-up Space for the XO Cowork screenshots: Alex's Workspace and four projects. Nothing here is real.
// Rows follow the shapes xo-coworker's own test Space uses (e2e/lib/store.mjs).

export const NOW = "2026-12-08T10:30:00Z";
const at = (minutesAgo) =>
  new Date(Date.parse(NOW) - minutesAgo * 60000)
    .toISOString()
    .replace(".000Z", "Z");
const ahead = (minutes) => at(-minutes);
const HOME = "/home/alex";
const POOL = { claude_code: "claude_code:alex", codex: "codex:alex" };

const PROJECTS = [
  ["bakery-site", "Juniper Bakery"],
  ["tide-tracker", "Tide tracker"],
  ["field-notes", "Field notes"],
  ["weekly-report", "Weekly report"],
];
const chatOf = (project) => `chat_${project.replace(/-/g, "_")}`;
const WS = "chat_ws",
  BAKERY = chatOf("bakery-site"),
  TIDE = chatOf("tide-tracker"),
  NOTES = chatOf("field-notes"),
  REPORT = chatOf("weekly-report");

const owner = (mins, text, more = {}) => ({
  author_kind: "owner",
  author_id: "owner",
  text,
  created_at: at(mins),
  ...more,
});
const agent = (id, mins, text, more = {}) => ({
  author_kind: "agent",
  author_id: id,
  text,
  created_at: at(mins),
  ...more,
});
const coord = (mins, text, more) =>
  agent("project-coordinator", mins, text, more);
const ws = (mins, text, more) =>
  agent("workspace-coordinator", mins, text, more);
const thread = (mins, text, more) => agent("thread", mins, text, more);

const messages = {
  [WS]: [
    owner(1510, "Good morning! What's left over from yesterday?"),
    ws(
      1509,
      "Two things:\n\n- **Juniper Bakery**: the new photos are ready for you to look at.\n- **Tide tracker**: the weekly chart is half done. It carries on this morning.\n\nNothing is waiting on you.",
    ),
    owner(
      96,
      "Put the bakery's opening hours for the holidays on its site, and add the same dates to the weekly report.",
    ),
    ws(
      95,
      "Two projects, so I sent it to both:\n\n1. **Juniper Bakery** adds a holiday hours page.\n2. **Weekly report** gets the dates in Monday's issue.\n\nI'll tell you when both are done.",
    ),
    ws(
      52,
      "Both are done. The hours page is ready to look at, and Monday's report has a **Holiday hours** section with the same dates.",
    ),
  ],
  [BAKERY]: [
    owner(
      190,
      "The photos on the home page look dark. Can you brighten them and make the page load faster?",
    ),
    coord(
      189,
      "Started a thread for it: **Refresh the home page photos**. It brightens all six and makes the page load faster.",
      { id: "th_photos" },
    ),
    coord(
      150,
      "Done. The six photos are brighter, and the page is now 1.1 MB instead of 4.8 MB. Have a look before I put it on the main branch.",
    ),
    coord(
      94,
      "The Workspace asked for the holiday opening hours. Started a thread for it: **Add a holiday hours page**.",
      { id: "th_hours" },
    ),
    coord(60, "The holiday hours page is ready, and the footer links to it."),
    owner(
      48,
      "Lovely. Next: people should be able to order bread online and pick it up in the shop.",
    ),
    coord(
      47,
      "Started a thread for it: **Add online ordering**. It makes an order form, a pick-up time and a confirmation email.\n\nIt will ask you before it adds anything that costs money.",
      { id: "th_order" },
    ),
    owner(9, "Can customers cancel an order themselves?"),
    coord(
      8,
      "Yes, that's part of the plan. The confirmation email has a link to cancel, up to 6 pm the day before pick-up.",
    ),
  ],
  [TIDE]: [
    owner(1480, "Show a chart of the week's tides, not only today's."),
    coord(
      1479,
      "Started a thread for it: **Add a weekly chart**. It draws all seven days, high and low tides.",
      { id: "th_chart" },
    ),
    owner(130, "Also tidy the README, it still describes the first version."),
    coord(129, "Started a thread for it: **Tidy the README**.", {
      id: "th_readme",
    }),
    coord(
      101,
      "The README is done: a short intro, how to run it, and where the tide data comes from.",
    ),
  ],
  [NOTES]: [
    owner(2900, "Sort my notes from the coast trip by place."),
    coord(
      2860,
      "Done. There are 5 folders, one for each beach, and an index page that links to all 31 notes.",
    ),
  ],
  [REPORT]: [
    coord(
      94,
      "The Workspace asked for the bakery's holiday hours in Monday's issue. Started a thread for it: **Add the holiday hours**.",
      { id: "th_dates" },
    ),
    coord(55, "Done. Monday's issue has a **Holiday hours** section."),
  ],
};

const git = (branch, o = {}) => ({
  branch,
  merged: false,
  ahead: 3,
  behind: 0,
  commits: 3,
  unpushed: 0,
  pr: null,
  upstream: { pushed: true, gone: false },
  tree: {
    exists: true,
    xo: true,
    changed: 0,
    untracked: 0,
    local_commits: 0,
    would_lose: false,
    checked_at: NOW,
  },
  ...o,
});
const wt = (project, name) => `${HOME}/${project}/.xo/worktrees/thread-${name}`;
const session = (state, o = {}) => ({
  state,
  agent: "claude_code",
  model: "opus",
  effort: "medium",
  live_runs: 0,
  paused: null,
  busy: state === "running",
  waiting: null,
  ...o,
});
const T = (ts, project, title, o) => ({
  ts,
  chat_id: chatOf(project),
  title,
  session_id: `cse_${ts}`,
  cwd: o.worktree_path || `${HOME}/${project}`,
  can_delete: true,
  busy: false,
  session: session(o.state === "working" ? "running" : "cold"),
  pin: { agent: null, model: null, effort: null },
  agent_ms: 540000,
  ...o,
});

const threads = {
  [WS]: [],
  [BAKERY]: [
    T("th_order", "bakery-site", "Add online ordering", {
      state: "working",
      busy: true,
      activity: "running",
      created_at: at(47),
      updated_at: at(2),
      agent_ms: 2300000,
      branch: "xo/online-ordering",
      worktree_path: wt("bakery-site", "order"),
      git: git("xo/online-ordering", { ahead: 4, commits: 4 }),
      status_md:
        "- [x] Read the site and its styles\n- [x] Design the order form\n- [x] Add the pick-up times\n- [ ] Send the confirmation email\n- [ ] Test an order from start to finish",
      card: {
        title: "Add online ordering",
        happened:
          "The order form and pick-up times work. The confirmation email is next.",
        needs_you: "",
        updated_at: at(2),
      },
      runs: {
        running: 1,
        waiting: 0,
        done: 2,
        failed: 0,
        stopped: 0,
        lost: 0,
        total: 3,
        tokens: 48200,
      },
      session: session("running", { live_runs: 1 }),
    }),
    T("th_photos", "bakery-site", "Refresh the home page photos", {
      state: "done",
      created_at: at(189),
      updated_at: at(150),
      summary:
        "Brightened six photos and made the home page four times lighter.",
      branch: "xo/home-photos",
      worktree_path: wt("bakery-site", "photos"),
      git: git("xo/home-photos", {
        ahead: 2,
        commits: 2,
        pr: {
          number: 12,
          url: "https://github.com/example-org/bakery-site/pull/12",
          state: "open",
          draft: false,
        },
      }),
      card: {
        title: "Refresh the home page photos",
        happened:
          "Six photos are brighter and the page is 1.1 MB instead of 4.8 MB.",
        needs_you: "",
        updated_at: at(150),
      },
      status_md:
        "- [x] Brighten the six photos\n- [x] Shrink them for phones\n- [x] Measure the page before and after",
    }),
    T("th_hours", "bakery-site", "Add a holiday hours page", {
      state: "done",
      created_at: at(94),
      updated_at: at(60),
      resolved_at: at(50),
      summary: "Added a page with the hours from 20 December to 3 January.",
      branch: "xo/holiday-hours",
      git: git("xo/holiday-hours", {
        merged: true,
        merged_at: at(50),
        ahead: 0,
      }),
    }),
    T("th_form", "bakery-site", "Fix the contact form", {
      state: "done",
      created_at: at(4400),
      updated_at: at(4300),
      resolved_at: at(4290),
      summary: "Messages from the contact form arrive again.",
    }),
  ],
  [TIDE]: [
    T("th_chart", "tide-tracker", "Add a weekly chart", {
      state: "working",
      busy: true,
      activity: "running",
      created_at: at(1479),
      updated_at: at(4),
      branch: "xo/weekly-chart",
      worktree_path: wt("tide-tracker", "chart"),
      git: git("xo/weekly-chart"),
      status_md:
        "- [x] Load seven days of tides\n- [x] Draw the chart\n- [ ] Make it fit on a phone",
      session: session("running", {
        agent: "codex",
        model: "gpt-codex",
        effort: "high",
      }),
    }),
    T("th_readme", "tide-tracker", "Tidy the README", {
      state: "done",
      created_at: at(129),
      updated_at: at(101),
      summary: "Rewrote the README for the current version.",
    }),
  ],
  [NOTES]: [
    T("th_sort", "field-notes", "Sort the coast trip notes", {
      state: "done",
      created_at: at(2899),
      updated_at: at(2861),
      resolved_at: at(2800),
      summary: "Sorted 31 notes into 5 folders.",
    }),
  ],
  [REPORT]: [
    T("th_dates", "weekly-report", "Add the holiday hours", {
      state: "done",
      created_at: at(94),
      updated_at: at(56),
      summary: "Added a Holiday hours section to Monday's issue.",
    }),
  ],
};

const threadMessages = {
  th_order: [
    thread(
      38,
      "I read the site first. It has no server of its own, so orders need somewhere to go. My plan:\n\n1. An order form that uses the site's own styles.\n2. Pick-up times that follow the opening hours.\n3. A confirmation email with a link to cancel.",
    ),
    owner(31, "Sounds good. No orders for Mondays, we're closed."),
    thread(
      29,
      "Got it. Mondays are off, and so are the holiday dates from the hours page.",
    ),
    thread(
      14,
      "The form and the pick-up times work. This is the list of times it offers:\n\n| Day | First pick-up | Last pick-up |\n| --- | --- | --- |\n| Tuesday to Friday | 8:00 | 17:30 |\n| Saturday | 8:00 | 14:00 |\n| Sunday | 9:00 | 12:00 |\n\nNext is the confirmation email.",
    ),
  ],
  th_photos: [
    thread(
      152,
      "All six photos are brighter, and the home page is **1.1 MB** instead of 4.8 MB. On a phone it opens in about 1 second instead of 4.\n\nI kept the originals in `photos/originals`, so you can go back to any of them.",
    ),
  ],
  th_hours: [
    thread(
      60,
      "The page is ready at `/holiday-hours`, and the footer links to it.",
    ),
  ],
  th_form: [
    coord(
      4400,
      "The contact form doesn't send messages. Find out why and fix it.",
    ),
    thread(4300, "Fixed. The form sent to an old address."),
  ],
  th_chart: [
    thread(
      20,
      "The chart draws all seven days. I'm making it fit on a phone now.",
    ),
  ],
  th_readme: [
    thread(
      101,
      "Done: a short intro, how to run it, and where the tide data comes from.",
    ),
  ],
  th_sort: [
    coord(2899, "Sort the coast trip notes by place."),
    thread(2861, "Done. 31 notes in 5 folders, with an index page."),
  ],
  th_dates: [thread(56, "Done. The section sits after the news.")],
};

// ids, and one ascending seq over every message
{
  let n = 0;
  const all = [
    ...Object.entries(messages),
    ...Object.entries(threadMessages),
  ].flatMap(([k, rows]) => rows.map((r) => ({ k, r })));
  all.sort((a, b) =>
    a.r.created_at < b.r.created_at
      ? -1
      : a.r.created_at > b.r.created_at
        ? 1
        : 0,
  );
  for (const { r } of all) {
    n += 1;
    r.seq = n;
    r.id = r.id || `msg_${n}`;
  }
}

const review = (o) => ({
  seq: 900,
  state: "open",
  risk: "routine",
  risk_reasons: [],
  risk_groups: [],
  blocking: true,
  why: null,
  detail: {},
  options: [],
  chat_id: BAKERY,
  thread_ts: null,
  session_id: null,
  run_id: null,
  turn_id: null,
  epoch: 1,
  origin: "agent",
  parked: false,
  created_at: at(6),
  expires_at: null,
  decision: null,
  decided_by: null,
  decided_at: null,
  delivery: null,
  annotations: [],
  subject: null,
  ...o,
});
const once = {
  id: "once",
  decision: "allow",
  scope: "once",
  label: "Allow once",
};
const deny = { id: "deny", decision: "deny", label: "Deny", note: true };
const npmRule = "Always allow npm install in Tide tracker";
const allow = [
  once,
  {
    id: "thread",
    decision: "allow",
    scope: "thread",
    label: "Allow for this thread",
    sentence: "Allow npm install in this thread",
  },
  {
    id: "rule:project:prefix",
    decision: "allow",
    scope: "rule",
    label: npmRule,
    sentence: npmRule,
  },
  deny,
];
export const REVIEWS = [
  review({
    id: "rv_mail",
    seq: 901,
    kind: "question",
    thread_ts: "th_order",
    session_id: "cse_th_order",
    created_at: at(3),
    title: "How should the shop get each order?",
    why: "The form works. I need to know where to send a new order before I write the email.",
    detail: {
      questions: [
        {
          id: "q1",
          header: null,
          question: "How should the shop get each order?",
          multi: false,
          secret: false,
          options: [
            {
              label: "One email per order",
              description: "Arrives at once. Nothing new to pay for.",
              recommended: true,
            },
            {
              label: "One list each morning at 6",
              description: "Easier to bake from, but late orders wait a day.",
            },
            {
              label: "Both",
              description: "An email per order, and the list each morning.",
            },
          ],
        },
      ],
    },
    options: [{ id: "answer", decision: "answer", label: "Answer" }],
  }),
  review({
    id: "rv_npm",
    seq: 902,
    kind: "permission",
    risk: "notable",
    origin: "cli",
    chat_id: TIDE,
    thread_ts: "th_chart",
    session_id: "cse_th_chart",
    created_at: at(5),
    title: "Install the chart library",
    why: "The weekly chart needs it. It adds 40 KB to the page.",
    detail: { command: "npm install --save-exact uplot@1.6.31" },
    options: allow,
  }),
  review({
    id: "rv_push",
    seq: 903,
    kind: "permission",
    risk: "destructive",
    risk_reasons: ["Changes the main branch on GitHub"],
    thread_ts: "th_photos",
    session_id: "cse_th_photos",
    created_at: at(12),
    title: "Put the new photos on the main branch",
    why: "You said the photos look good. This sends them to GitHub, and the site updates a few minutes later.",
    detail: {
      command: "git push origin xo/home-photos:main",
      paths: ["photos/", "index.html"],
    },
    options: [{ ...once, hold_to_confirm: true }, deny],
  }),
];

const index = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Juniper Bakery</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <header>
      <h1>Juniper Bakery</h1>
      <p>Sourdough, rye and seeded loaves, baked every morning.</p>
      <a class="button" href="/order">Order bread</a>
    </header>
  </body>
</html>
`;
const orderJs = `// The order form: what's in the basket, and when it can be picked up.
import { openingHours, closedDates } from "./hours.js";

const LAST_ORDER_HOUR = 18; // orders for tomorrow close at 6 pm

export function pickupDays(today, count = 7) {
  const days = [];
  const day = new Date(today);
  if (day.getHours() >= LAST_ORDER_HOUR) day.setDate(day.getDate() + 1);
  while (days.length < count) {
    day.setDate(day.getDate() + 1);
    const hours = openingHours[day.getDay()];
    if (hours && !closedDates.includes(day.toISOString().slice(0, 10))) days.push({ date: new Date(day), hours });
  }
  return days;
}
`;
const readme = `# Juniper Bakery

The bakery's website: the home page, the menu, the opening hours and online orders.

## Run it on your machine

\`\`\`sh
npm install
npm run dev
\`\`\`

## Where things are

| Folder | What's in it |
| --- | --- |
| \`pages/\` | One file for each page |
| \`photos/\` | Photos, and the originals |
| \`src/\` | The order form and the opening hours |

## To do

- [x] Brighter photos on the home page
- [x] Holiday hours
- [ ] Online ordering
`;
const files = {
  "bakery-site": {
    "README.md": readme,
    "index.html": index,
    "package.json": '{\n  "name": "juniper-bakery",\n  "private": true\n}\n',
    "styles.css": ":root {\n  --crust: #8a4b1f;\n  --flour: #fbf6ee;\n}\n",
    "pages/menu.html": index,
    "pages/order.html": index,
    "pages/holiday-hours.html": index,
    "docs/ordering-plan.md": "# Ordering plan\n",
    "docs/launch-checklist.md": "# Launch checklist\n",
    "photos/home-page.png": "png",
    "photos/sourdough.png": "png",
    "photos/originals/sourdough.jpg": "jpg",
    "src/order.js": orderJs,
    "src/hours.js": "export const closedDates = [];\n",
    "src/email.js": "export function confirmation(order) {}\n",
    "tests/order.test.js": 'import test from "node:test";\n',
  },
  "tide-tracker": {
    "README.md": "# Tide tracker\n",
    "src/chart.js": "export function draw() {}\n",
  },
  "field-notes": { "index.md": "# Field notes\n" },
  "weekly-report": { "monday.md": "# Monday\n" },
};
const plan = `# Ordering plan

Customers order bread online and pick it up in the shop.

## How it works

1. Choose loaves on the **Order** page.
2. Pick a day and a time.
3. Get an email with the order and a link to cancel.

Orders for tomorrow close at 6 pm. The shop is closed on Mondays.
`;
const checklist =
  "# Launch checklist\n\n- [x] New photos on the home page\n- [x] Holiday hours page\n- [ ] Online orders\n- [ ] Test on a phone\n- [ ] Tell the regulars\n";
files["bakery-site"]["docs/ordering-plan.md"] = plan;
files["bakery-site"]["docs/launch-checklist.md"] = checklist;

const madeRow = (id, chat, project, path, mime, mins, title, o = {}) => ({
  id,
  chat_id: chat,
  kind: mime.startsWith("image/") ? "image" : "file",
  source: "shared",
  path: `${HOME}/${project}/${path}`,
  url: null,
  name: path.split("/").pop(),
  title,
  mime,
  bytes: 48200,
  thread_ts: null,
  created_at: at(mins),
  updated_at: at(mins),
  pinned: false,
  exists: true,
  where: "project",
  project_id: project,
  relative_path: path,
  ...o,
});
const link = (id, chat, url, mins, title, o = {}) => ({
  id,
  chat_id: chat,
  kind: "link",
  source: "shared",
  url,
  path: null,
  name: title,
  title,
  mime: null,
  created_at: at(mins),
  updated_at: at(mins),
  exists: true,
  ...o,
});
const made = {
  [BAKERY]: [
    madeRow(
      "m_plan",
      BAKERY,
      "bakery-site",
      "docs/ordering-plan.md",
      "text/markdown",
      38,
      "Ordering plan",
      { thread_ts: "th_order", pinned: true, pinned_at: at(30) },
    ),
    madeRow(
      "m_home",
      BAKERY,
      "bakery-site",
      "photos/home-page.png",
      "image/png",
      152,
      "Home page with the new photos",
      { thread_ts: "th_photos" },
    ),
    madeRow(
      "m_order",
      BAKERY,
      "bakery-site",
      "photos/order-page.png",
      "image/png",
      14,
      "Order page",
      { thread_ts: "th_order" },
    ),
    madeRow(
      "m_check",
      BAKERY,
      "bakery-site",
      "docs/launch-checklist.md",
      "text/markdown",
      1500,
      "Launch checklist",
    ),
    link(
      "m_live",
      BAKERY,
      "https://juniper-bakery.example.com",
      150,
      "Juniper Bakery, live",
      { thread_ts: "th_photos" },
    ),
  ],
  [TIDE]: [
    madeRow(
      "m_chart",
      TIDE,
      "tide-tracker",
      "docs/weekly-chart.png",
      "image/png",
      20,
      "Weekly tide chart",
      { thread_ts: "th_chart" },
    ),
    madeRow(
      "m_tides",
      TIDE,
      "tide-tracker",
      "data/tides.csv",
      "text/csv",
      1400,
      "Tides, 7 to 13 December",
      { thread_ts: "th_chart" },
    ),
  ],
  [NOTES]: [
    madeRow(
      "m_index",
      NOTES,
      "field-notes",
      "index.md",
      "text/markdown",
      2861,
      "Index of the coast trip notes",
      { thread_ts: "th_sort" },
    ),
  ],
  [REPORT]: [
    madeRow(
      "m_monday",
      REPORT,
      "weekly-report",
      "monday.md",
      "text/markdown",
      56,
      "Monday's issue",
      { thread_ts: "th_dates" },
    ),
  ],
};
files["tide-tracker"]["data/tides.csv"] =
  "day,high,low\nMon,3.9,0.6\nTue,4.1,0.5\nWed,4.3,0.4\nThu,4.4,0.4\nFri,4.4,0.5\n";
files["tide-tracker"]["docs/weekly-chart.png"] = "png";
files["bakery-site"]["photos/order-page.png"] = "png";
files["field-notes"]["index.md"] =
  "# Coast trip\n\n31 notes from 5 beaches.\n\n- North Bay: 9 notes\n- Gull Point: 7 notes\n- The Sands: 6 notes\n";
files["weekly-report"]["monday.md"] =
  "# Monday, 14 December\n\n## News\n\nThe order page is nearly ready.\n\n## Holiday hours\n\nThe bakery is closed on 25 and 26 December and on 1 January.\n";

const patch = `diff --git a/src/order.js b/src/order.js
--- a/src/order.js
+++ b/src/order.js
@@ -1,10 +1,16 @@
 // The order form: what's in the basket, and when it can be picked up.
-import { openingHours } from "./hours.js";
+import { openingHours, closedDates } from "./hours.js";
+
+const LAST_ORDER_HOUR = 18; // orders for tomorrow close at 6 pm
 
 export function pickupDays(today, count = 7) {
   const days = [];
   const day = new Date(today);
+  if (day.getHours() >= LAST_ORDER_HOUR) day.setDate(day.getDate() + 1);
   while (days.length < count) {
     day.setDate(day.getDate() + 1);
-    days.push(new Date(day));
+    const hours = openingHours[day.getDay()];
+    if (hours && !closedDates.includes(day.toISOString().slice(0, 10))) days.push({ date: new Date(day), hours });
   }
   return days;
`;
const patch2 = `diff --git a/src/hours.js b/src/hours.js
new file mode 100644
--- /dev/null
+++ b/src/hours.js
@@ -0,0 +1,3 @@
+// Closed days on top of Mondays.
+export const closedDates = ["2026-12-25", "2026-12-26", "2027-01-01"];
+export const openingHours = { 2: ["8:00", "17:30"], 6: ["8:00", "14:00"], 0: ["9:00", "12:00"] };
`;
const changes = (project, list) => ({
  project_id: project,
  worktree: null,
  root: `${HOME}/${project}`,
  base_ref: "main",
  base_commit: "4f1c2a9",
  base_source: "head",
  head_commit: "8288e36",
  computed_at: NOW,
  truncated: false,
  total_files: list.length,
  files: list.map(([path, status, additions, deletions, text]) => ({
    path,
    status,
    additions,
    deletions,
    binary: false,
    version: `sha256:${path}`,
    patch: text,
  })),
});

const window_ = (utilization, minutes) => ({
  state: utilization > 0.8 ? "warn" : "open",
  utilization,
  resets_at: ahead(minutes),
});
const runtime = (name, isDefault, version, account, windows) => ({
  name,
  default: isDefault,
  health: {
    agent: name,
    usable: true,
    why_not: null,
    installed: true,
    logged_in: true,
    account,
    cli_version: version,
    pool: POOL[name],
    limit: "open",
    resets_at: null,
    windows,
    error: null,
    checked_at: NOW,
  },
  cli: { version, logged_in: true, account, limits: {} },
  features: {
    agent: name,
    cli_version: version,
    contract_version: "1.0",
    features: {
      model: { support: "native", values: [] },
      effort: { support: "native", values: ["low", "medium", "high"] },
    },
  },
});
const missing = (name) => ({
  name,
  default: false,
  health: {
    agent: name,
    usable: false,
    why_not: "not installed",
    installed: false,
    logged_in: false,
    account: null,
    cli_version: null,
    pool: null,
    limit: "open",
    resets_at: null,
    windows: {},
    error: null,
    checked_at: NOW,
  },
  cli: { version: null, logged_in: false, account: null, limits: {} },
  features: { agent: name, cli_version: null, features: {} },
});
const windowsOf = {
  claude_code: {
    five_hour: window_(0.42, 130),
    seven_day: window_(0.61, 4300),
  },
  codex: { five_hour: window_(0.18, 200), weekly: window_(0.33, 6100) },
};
const effortOptions = [
  ["low", "Low", "Quick answers"],
  ["medium", "Medium", "A good balance"],
  ["high", "High", "Takes its time"],
].map(([id, label, description]) => ({ id, label, description }));
const model = (id, name, description, o = {}) => ({
  id,
  name,
  description,
  efforts: ["low", "medium", "high"],
  effort_options: effortOptions,
  default_effort: "medium",
  context_window: 200000,
  is_default: false,
  takes_effort: true,
  family: id,
  family_default: true,
  offered: true,
  ...o,
});

const tokens = (n) => ({
  input: Math.round(n * 0.02),
  output: Math.round(n * 0.05),
  cache_read: Math.round(n * 0.85),
  cache_write: Math.round(n * 0.08),
  reasoning: 0,
});
const day = (i) =>
  new Date(Date.parse(NOW) - i * 86400000).toISOString().slice(0, 10);
const WAVE = [
  5.1, 7.4, 3.2, 0.9, 1.4, 6.8, 8.3, 9.1, 6.2, 4.4, 1.1, 0.7, 5.9, 7.7, 8.8,
  5.3, 6.1, 1.8, 0.6, 4.9, 7.2, 9.6, 8.1, 5.5, 1.2, 0.8, 6.4, 7.9, 5.8, 6.6,
];
const usage = (scale, models) => {
  const daily = WAVE.map((w, i) => ({
    date: day(29 - i),
    tokens: Math.round(w * scale * 1e6),
    cost: +(w * scale * 1.4).toFixed(2),
    total_tokens: tokens(w * scale * 1e6),
  }));
  const total = daily.reduce((a, d) => a + d.tokens, 0),
    cost = +daily.reduce((a, d) => a + d.cost, 0).toFixed(2);
  return {
    total_cost: cost,
    total_tokens: tokens(total),
    daily,
    by_model: models.map(([model_id, share]) => ({
      model_id,
      total_tokens: tokens(total * share),
      total_cost: +(cost * share).toFixed(2),
      message_count: Math.round(900 * share),
    })),
  };
};

const job = (
  id,
  name,
  project,
  prompt,
  schedule,
  next,
  last,
  persona = null,
) => ({
  id,
  kind: "agent",
  name,
  description: null,
  chat: chatOf(project),
  prompt,
  agent: null,
  model: null,
  effort: null,
  every_seconds: null,
  first_run_at: null,
  utc_offset: "+00:00",
  enabled: true,
  state: "armed",
  state_reason: null,
  created_by: { kind: "person" },
  approved_by: null,
  next_run: next[0] ?? null,
  last_result: last,
  schedule: { tz: "Europe/London", ...schedule },
  persona,
  icon: null,
  upcoming: next,
  running: false,
});
const fire = (mins, chat, ts, found, summary) => ({
  at: at(mins),
  status: "ok",
  trigger: "schedule",
  chat_id: chat,
  thread_ts: ts,
  found,
  summary,
  thread: { chat_id: chat, ts },
});
const days = (hour, list) =>
  list.map((d) => `2026-12-${String(d).padStart(2, "0")}T${hour}:00Z`);
const jobs = [
  job(
    "morning-check",
    "Morning check of the site",
    "bakery-site",
    "Open every page of the site and check that it loads, that the links work and that the opening hours are right. Tell me only if something is wrong.",
    { days: "weekdays", time: "07:00" },
    days("07:00", [9, 10, 11, 14, 15, 16]),
    fire(
      210,
      BAKERY,
      "th_hours",
      false,
      "All 6 pages load, and every link works.",
    ),
    { name: "site-checker", level: "project" },
  ),
  job(
    "weekly-draft",
    "Draft Monday's report",
    "weekly-report",
    "Collect what changed in every project this week and write a first draft of Monday's issue.",
    { days: ["fri"], time: "15:00" },
    days("15:00", [11, 18, 25]),
    fire(
      5490,
      REPORT,
      "th_dates",
      true,
      "The draft is ready. Two projects have news.",
    ),
  ),
  job(
    "tide-data",
    "Get next week's tides",
    "tide-tracker",
    "Download next week's tide times and save them in data/tides.csv.",
    { days: ["sun"], time: "18:00" },
    days("18:00", [13, 20, 27]),
    fire(2430, TIDE, "th_chart", true, "Saved the tides for 7 to 13 December."),
  ),
  {
    ...job(
      "photo-backup",
      "Back up the photos",
      "bakery-site",
      "Copy new photos to the shared drive.",
      { day_of_month: 1, time: "20:00" },
      [],
      null,
    ),
    enabled: false,
    state: "off",
    next_run: null,
  },
];
const runRow = (mins, found, summary, ts = "th_hours") => ({
  fire_at: at(mins),
  trigger: "schedule",
  status: "ok",
  reason: null,
  found,
  summary,
  thread: { chat_id: BAKERY, ts, state: "done" },
});

const persona = (name, level, description, o = {}) => ({
  name,
  description,
  level,
  path: `${name}.md`,
  version: "v1",
  runtime: null,
  model: null,
  effort: null,
  tools: null,
  disallowedTools: [],
  mcpServers: null,
  shadows: null,
  shadowed: null,
  used_by: { jobs: [] },
  problems: [],
  ...o,
});
const personas = [
  persona(
    "site-checker",
    "project",
    "Checks every page of the bakery's site and reports what's broken.",
    {
      tools: ["read", "search", "list", "web_fetch"],
      runtime: "claude_code",
      model: "sonnet",
      used_by: {
        jobs: [{ id: "morning-check", name: "Morning check of the site" }],
      },
    },
  ),
  persona(
    "copy-editor",
    "space",
    "Reads text for spelling, tone and length, and suggests edits.",
    { tools: ["read", "search", "list"], model: "opus", effort: "high" },
  ),
  persona(
    "reviewer",
    "space",
    "Reads a change before it goes to the main branch and lists the risks.",
    { tools: ["read", "search", "list", "shell"] },
  ),
];
const may = {
  read: { label: "Read the project", tools: ["read", "search", "list"] },
  edit: { label: "Change files", tools: ["edit", "create", "delete"] },
  run: { label: "Run commands", tools: ["shell"] },
  web: { label: "Use the web", tools: ["web_fetch", "web_search"] },
};

const inboxItem = (
  id,
  mins,
  source,
  kind,
  title,
  body,
  project,
  status = "new",
  o = {},
) => ({
  id,
  ts: at(mins),
  source,
  kind,
  title,
  body,
  project_id: project,
  link: project ? { project } : null,
  url: null,
  status,
  key: null,
  ...o,
});
const inbox = [
  inboxItem(
    "ib_1",
    25,
    "github",
    "mention",
    "You were mentioned in #14",
    "Could the order page also take cake orders?",
    "bakery-site",
    "new",
    { url: "https://github.com/example-org/bakery-site/issues/14" },
  ),
  inboxItem(
    "ib_2",
    160,
    "project-sharing",
    "share",
    "bakery-site has 2 new commits",
    "Another Space added commits to a project you share.",
    "bakery-site",
  ),
  inboxItem(
    "ib_3",
    210,
    "schedule",
    "job",
    "Morning check of the site ran",
    "All 6 pages load, and every link works.",
    "bakery-site",
    "seen",
  ),
];

const issue = (number, title, mins, labels = [], o = {}) => ({
  node_id: `i_${number}`,
  number,
  title,
  url: `https://github.com/example-org/bakery-site/issues/${number}`,
  state: "open",
  state_reason: null,
  assignees: [{ login: "alex-example", avatar_url: null }],
  labels,
  updated_at: at(mins),
  adopted: false,
  workitem_id: null,
  in_progress: false,
  ...o,
});
const issues = [
  issue(14, "Take cake orders too", 25, ["idea"]),
  issue(13, "Order bread online", 47, ["feature"], { in_progress: true }),
  issue(9, "The menu is hard to read on a phone", 2900, ["bug"]),
];
const noRepo = (project_id) => ({
  project_id,
  repo: null,
  fetched_at: null,
  error: null,
  issues: [],
  tracked: 0,
  untracked: 0,
  state: "no_remote",
});

const deployCheck = (project, o = {}) => ({
  schema: 1,
  project,
  state: "ready",
  summary: `Ready to deploy as ${project} on port 3000.`,
  reasons: [],
  blockers: [],
  warnings: [],
  config: null,
  config_error: null,
  fields: {
    name: { value: project, source: "the project folder" },
    port: { value: 3000, source: "Dockerfile EXPOSE", confident: true },
    health_path: { value: null, source: "default" },
    env: [
      {
        name: "SHOP_EMAIL",
        sensitive: false,
        source: ".env.example",
        default: "orders@example.com",
      },
      { name: "MAIL_API_KEY", sensitive: true, source: ".env.example" },
    ],
    repo: {
      full_name: null,
      remote: null,
      branch: "main",
      origin: "example-org/bakery-site",
      new_repo_name: project,
    },
    size: { value: null, source: "template" },
    storage: { value: null, source: "none" },
  },
  git: {
    repo: true,
    branch: "main",
    head: "8288e36",
    deployed_head: null,
    origin_github: "example-org/bakery-site",
  },
  prerequisites: {
    github_connected: true,
    github_source: "gh",
    launchpad_key: true,
    launchpad_url: true,
    launchpad_cli: true,
  },
  running: null,
  last: null,
  launchpad_web_url: "https://launchpad.example.com",
  ...o,
});
export const LIVE_URL = "https://juniper-bakery-xo-8288e36.apps.example.com";
const preflight = (app) => ({
  state: "ready",
  github: {
    connected: true,
    source: "gh",
    login: "alex-example",
    scopes: ["repo", "workflow"],
    scopes_known: true,
    workflow_scope: true,
  },
  repo: {
    branch: "main",
    origin: "example-org/bakery-site",
    is_admin: true,
    default_branch: "main",
    mode: "origin",
    full_name: "example-org/bakery-site",
    remote: "origin",
  },
  launchpad: {
    key: true,
    url: "https://launchpad.example.com",
    cli: true,
    name_free: true,
    ...(app ? { app } : {}),
    sizes: {
      template: "github",
      default: "xo.small",
      allowed: ["xo.small", "xo.medium"],
      fixed_after_create: true,
      source: "flow.json",
      tiers: [
        { name: "xo.small", label: "Small", cpu: 1, memory_gb: 2 },
        { name: "xo.medium", label: "Medium", cpu: 2, memory_gb: 4 },
      ],
    },
  },
});
export const LIVE = {
  check: deployCheck("bakery-site", {
    state: "linked",
    config: {
      app_id: "app_1",
      name: "bakery-site",
      slug: "bakery-site",
      url: LIVE_URL,
      repo: { full_name: "example-org/bakery-site", branch: "main" },
      port: 3000,
      env: [],
    },
    git: {
      repo: true,
      branch: "main",
      head: "8288e36",
      deployed_head: "8288e36",
      origin_github: "example-org/bakery-site",
    },
  }),
  preflight: preflight({
    id: "app_1",
    name: "bakery-site",
    status: "running",
    url: LIVE_URL,
    exists: true,
    release: 3,
    rollout: "ready",
    last_deploy_at: at(35),
    ready: 1,
    desired: 1,
    size: "xo.small",
    size_label: "Small, 1 CPU and 2 GB memory",
  }),
};
LIVE.preflight.launchpad.env_set = { SHOP_EMAIL: true, MAIL_API_KEY: true };
/** A deploy under way: Launchpad's own event stream, up to the build ("building") or to a build that failed ("failed"). */
export const DEPLOYING = {
  check: deployCheck("bakery-site", {
    running: { run_id: "r1", kind: "deploy" },
  }),
  watch(kind) {
    const start = Date.parse(NOW) - 84000,
      run_url = "https://github.com/example-org/bakery-site/actions/runs/128";
    const ts = (seconds) => new Date(start + seconds * 1000).toISOString();
    const step = (seconds, name, status, message = "") => ({
      type: "step",
      ts: ts(seconds),
      step: name,
      title: name,
      status,
      message,
      elapsed: 0,
    });
    const events = [
      {
        type: "run",
        ts: ts(0),
        run_id: "r1",
        kind: "deploy",
        attached: false,
        started_at: ts(0),
      },
      step(0, "check", "running"),
      step(1, "check", "done"),
      step(1, "credentials", "running"),
      step(2, "credentials", "done"),
      step(2, "repo", "running", "Using your repository"),
      step(3, "repo", "done"),
      step(3, "app", "running"),
      step(4, "app", "done"),
      step(4, "prepare", "running"),
      step(5, "prepare", "done"),
      step(5, "push", "running", "Pushing main to GitHub"),
      step(9, "push", "done", "Pushed 8288e36 to main"),
      step(9, "create", "running", "Creating bakery-site on Launchpad"),
      step(12, "create", "done"),
      step(12, "env", "running", "Setting 2 values"),
      step(13, "env", "done"),
      step(14, "build", "running", "Building on GitHub Actions"),
      {
        type: "progress",
        ts: ts(16),
        step: "build",
        message: "Building: Build and push",
        data: { run_id: 128, run_url, status: "in_progress" },
      },
    ];
    if (kind === "failed")
      events.push({
        type: "error",
        ts: NOW,
        step: "build",
        code: "build_failed",
        message: "npm ci exited with code 1",
        fix: "Read the log, fix the cause, push again.",
        data: {
          run_url,
          failed_step: "RUN npm ci",
          conclusion: "failure",
          log_tail: [
            "#12 [build 4/7] RUN npm ci",
            "npm error code EUSAGE",
            "npm error package.json and package-lock.json are not in sync",
          ],
        },
      });
    return events.map((e) => `data: ${JSON.stringify(e)}\n\n`).join("");
  },
};
const apps = [
  ["app_1", "bakery-site", "running", ["name"]],
  ["app_2", "tide-tracker", "running", []],
  ["app_3", "recipe-box", "progressing", []],
  ["app_4", "old-menu", "failed", []],
].map(([id, name, status, match]) => ({
  id,
  name,
  slug: name,
  source: "github",
  status,
  url: `https://${name}-xo.apps.example.com`,
  repo: `example-org/${name}`,
  branch: "main",
  port: 3000,
  match,
  linkable: true,
}));

const term = (id, name, scope, project, o = {}) => ({
  id,
  name,
  scope,
  project,
  path: project ? `${HOME}/${project}` : HOME,
  cwd: project ? `${HOME}/${project}` : HOME,
  status: "running",
  exit_code: null,
  ended_reason: null,
  foreground: "bash",
  viewers: 0,
  size: { rows: 24, cols: 80 },
  created_at: at(40),
  last_attached_at: null,
  last_output_at: null,
  detached_since: at(12),
  closes_at: ahead(1300),
  ended_at: null,
  ...o,
});
export const TERMS = [
  term("sh_1", "Preview", "project", "bakery-site", { foreground: "npm" }),
  term("sh_2", "Workspace", "workspace", null),
];

const run = (id, title, state, o = {}) => ({
  id,
  seq: 1,
  session_id: "cse_th_order",
  turn_id: "turn_order",
  parent_run_id: null,
  native_run_id: id,
  spawn_call_id: null,
  kind: "subagent",
  agent_type: "general-purpose",
  title,
  background: false,
  depth: 0,
  state,
  source: "native",
  started_at: at(9),
  ended_at: state === "done" ? at(6) : null,
  last_activity_at: at(1),
  tokens: 16400,
  tool_calls: 12,
  last_tool: "read",
  summary: null,
  transcript_ref: null,
  stop_requested_at: null,
  stopped_by: null,
  epoch: 1,
  can_stop: state === "running",
  children: [],
  child_counts: { total: 0, running: 0, waiting: 0 },
  ...o,
});
const runs = [
  run("run_1", "Read how the site's forms are built", "done", {
    started_at: at(40),
    ended_at: at(37),
    summary: "All forms share one style sheet.",
  }),
  run("run_2", "Check the pick-up times against the opening hours", "done", {
    started_at: at(20),
    ended_at: at(16),
    summary: "All 5 cases match. Mondays and holidays are off.",
  }),
  run("run_3", "Test the confirmation email in three mail apps", "running", {
    started_at: at(2),
  }),
];
const step = (id, type, text, o = {}) => ({
  id,
  type,
  ts: at(20),
  text,
  steps: [],
  duration_ms: null,
  call_id: null,
  tool: null,
  kind: null,
  title: null,
  target: null,
  plan: [],
  status: null,
  bytes: null,
  truncated: false,
  ...o,
});
const transcript = {
  run_id: "run_2",
  next: null,
  items: [
    step(
      "s1",
      "input",
      "Check that the pick-up times the form offers match the opening hours, holidays included.",
    ),
    step("s2", "tool", null, {
      tool: "Read",
      kind: "read",
      title: "Read src/hours.js",
      target: "src/hours.js",
      status: "ok",
    }),
    step("s3", "tool", null, {
      tool: "Bash",
      kind: "command",
      title: "Ran the order tests",
      target: "node --test tests/order.test.js",
      status: "ok",
    }),
    step(
      "s4",
      "text",
      "All 5 cases match. Mondays, 25 and 26 December and 1 January are off.",
    ),
  ],
};

const worktrees = [
  ["order", "th_order", "xo/online-ordering", "working", false],
  ["photos", "th_photos", "xo/home-photos", "done", false],
  ["form", "th_form", "xo/contact-form", "resolved", true],
].map(([n, ts, branch, thread_state, removable]) => ({
  chat_id: BAKERY,
  thread_ts: ts,
  branch,
  path: wt("bakery-site", n),
  base_commit: "4f1c2a9",
  removable,
  would_lose: null,
  xo: true,
  exists: true,
  session_state: thread_state === "working" ? "running" : "cold",
  thread_state,
  resolved_at: null,
  session_id: `cse_${ts}`,
  git: git(branch),
  checked_at: NOW,
}));

const toolkit = (id, name, status, on) => ({
  id,
  slug: id.toUpperCase(),
  display_name: name,
  schemes: ["OAUTH2"],
  status,
  connected_account_id: status === "ACTIVE" ? `ca_${id}` : null,
  scheme: status === "ACTIVE" ? "OAUTH2" : null,
  supports_action_prefs: true,
  alias: null,
  account_count: status === "ACTIVE" ? 1 : 0,
  workspace_enabled: on,
  pinned_account_ids: [],
});
const versionRow = (n, mins, by, version, current) => ({
  id: `edit_${n}`,
  n,
  path: "README.md",
  worktree: null,
  kind: "edit",
  version,
  prev_version: `sha256:v${n - 1}`,
  at: at(mins),
  by,
  size_bytes: 640,
  content_kept: true,
  old_path: null,
  current,
  restores: null,
});
const actor = (kind, thread_ts = null) => ({
  kind,
  thread_ts,
  session_id: null,
  turn_id: null,
  message_id: null,
});
const skill = (name, description, level, runtimes, repo) => ({
  name,
  description,
  level,
  seen_by: runtimes.map((r) => ({
    runtime: r,
    path: `.claude/skills/${name}`,
  })),
  source: repo ? { repo, commit: "4f1c2a9" } : null,
  problems: [],
});
const branches = ["main", "beta"];

const watch = {
  agent_name: "claude_code",
  watcher_enabled: true,
  watcher_interval_seconds: 2,
  watcher_source_mode: "all",
};
const place = { xo_projects_root: HOME, quirq_state_root: `${HOME}/.quirq` };
const watched = (name, binary, dir, active, available) => ({
  name,
  active,
  watched: true,
  binary,
  binary_available: available,
  bootstrap_available: true,
  install_url: null,
  home: {
    container_path: `${HOME}/${dir}`,
    host_path: "",
    exists: available,
    readable: available,
    writable: available,
  },
  session_files: available ? 84 : 0,
  latest_session_file: null,
  secrets: [],
});
const runtimeConfig = {
  usage_reporting: null,
  configured: watch,
  applied: watch,
  restart_required: false,
  restart_reasons: [],
  restart_supported: true,
  restart_mode: "managed",
  managed_container: false,
  network: { listen_port: 5002, public_url: "" },
  roots: {
    applied: place,
    configured: place,
    change_required: false,
    applied_on_restart: true,
    apply_command: 'cd "/opt/xo-space" && ./install.sh',
    config_file: `${HOME}/.quirq/settings/roots.env`,
  },
  agents: [
    watched("antigravity", "antigravity", ".gemini/antigravity", false, false),
    watched("claude_code", "claude", ".claude", true, true),
    watched("codex", "codex", ".codex", false, true),
  ],
  paths: {},
};

export const PERSONAS = { "bakery-site": { personas, may } };

const routes = {
  "GET /api/chat/review": { items: REVIEWS, next_after_seq: null },
  "GET /api/chat/active": {
    turns: [
      {
        session_id: "cse_th_order",
        agent: "claude_code",
        role: "thread",
        chat_id: BAKERY,
        thread_ts: "th_order",
        turn_id: "turn_order",
        origin: "message",
        started_at: at(9),
      },
      {
        session_id: "cse_th_chart",
        agent: "codex",
        role: "thread",
        chat_id: TIDE,
        thread_ts: "th_chart",
        turn_id: "turn_chart",
        origin: "message",
        started_at: at(22),
      },
    ],
  },
  "GET /api/chat/runtimes": {
    runtimes: [
      runtime(
        "claude_code",
        true,
        "2.1.90",
        "alex@example.com",
        windowsOf.claude_code,
      ),
      runtime("codex", false, "0.71.0", "alex@example.com", windowsOf.codex),
      missing("grok_build"),
      missing("antigravity"),
      missing("opencode"),
      missing("antigravity"),
    ],
  },
  "GET /api/chat/runtimes/claude_code/models": {
    name: "claude_code",
    models: [
      model("opus", "Opus", "For complex work", { is_default: true }),
      model("sonnet", "Sonnet", "Quick and capable"),
      model("haiku", "Haiku", "The fastest"),
    ],
  },
  "GET /api/chat/runtimes/codex/models": {
    name: "codex",
    models: [
      model("gpt-codex", "GPT Codex", "For coding work", { is_default: true }),
    ],
  },
  "GET /api/chat/runtimes/claude_code/usage": usage(1, [
    ["opus", 0.62],
    ["sonnet", 0.3],
    ["haiku", 0.08],
  ]),
  "GET /api/chat/runtimes/codex/usage": usage(0.35, [["gpt-codex", 1]]),
  "GET /api/chat/status": {
    sessions: {
      by_state: { cold: 3, running: 2, warm: 1 },
      live: 3,
      warm: 1,
      released: 0,
      parked: 0,
      held_back: [],
      paused: {},
      store_failed: [],
      backing_off: {},
      waiting_for_decision: {},
    },
    queue: {
      by_priority: { now: 0, next: 0, later: 0 },
      by_pool: {},
      waiting: {},
    },
    pools: [
      {
        id: POOL.claude_code,
        state: "open",
        resets_at: null,
        reason: null,
        windows: windowsOf.claude_code,
      },
      {
        id: POOL.codex,
        state: "open",
        resets_at: null,
        reason: null,
        windows: windowsOf.codex,
      },
    ],
  },
  "GET /api/advisory": {
    version: 1,
    as_of: NOW,
    served_at: NOW,
    accounts: [
      ["claude_code", "Max"],
      ["codex", "Plus"],
    ].map(([a, plan_]) => ({
      agent: a,
      account: "alex@example.com",
      plan: {
        value: plan_,
        known: true,
        source: "cli",
        observed_at: NOW,
        age_s: 0,
      },
      windows: Object.fromEntries(
        Object.entries(windowsOf[a]).map(([k, w]) => [
          k,
          {
            utilization: { value: w.utilization, known: true },
            resets_at: { value: w.resets_at, known: true },
          },
        ]),
      ),
      paid: {
        possible: { value: true, known: true },
        in_use: { value: false, known: true },
        credits: {
          value: null,
          known: false,
          source: "unseen",
          observed_at: null,
          age_s: null,
        },
      },
    })),
    machine: {},
    sessions: {},
  },
  "GET /api/chat/intent": {
    intents: [
      {
        scope: "space",
        scope_id: "",
        key: "paid",
        value: "ask",
        until: null,
        cites: null,
        set_at: at(9000),
      },
    ],
    pools: Object.entries(POOL).map(([a, pool]) => ({
      pool,
      agent: a,
      mode: "ask",
      source: "space",
      state: "open",
      reason: null,
      resets_at: null,
      asking: null,
    })),
  },
  "GET /api/chat/router": {
    mode: "agent",
    decision_model: null,
    abstain_below: 0.5,
  },
  "GET /api/chat/router/models": {
    models: [
      {
        id: "levanto",
        provider: "levanto",
        label: "Levanto Sage",
        docs_url: "https://example.com/levanto",
        model: "sage-1",
        connected: false,
      },
    ],
  },
  "GET /api/chat/rules": {
    rules: [
      {
        id: "r1",
        sentence: "Install packages with npm in Juniper Bakery",
        scope: "project",
        project_pid: "pid_bakery-site",
        effect: "allow",
        uses: 6,
        created_at: at(7000),
      },
      {
        id: "r2",
        sentence: "Read tide times from tides.example.com",
        scope: "project",
        project_pid: "pid_tide-tracker",
        effect: "allow",
        uses: 14,
        created_at: at(12000),
      },
      {
        id: "r3",
        sentence: "Open pages on this machine in a browser",
        scope: "space",
        effect: "allow",
        uses: 31,
        created_at: at(20000),
      },
    ],
    defaults: [
      {
        id: "d1",
        sentence: "Read inside the project",
        default: true,
        revoked_at: null,
      },
      {
        id: "d2",
        sentence: "Change files inside the project",
        default: true,
        revoked_at: null,
      },
    ],
    next_after_seq: null,
  },
  "GET /api/chat/worktrees": {
    worktrees,
    reported: [],
    removed: [],
    next_cursor: null,
  },
  "GET /api/terminal/status": {
    enabled: true,
    reason: null,
    max_sessions: 8,
    detached_ttl_seconds: 86400,
    running: 2,
    attached: 0,
  },
  "GET /api/terminal/sessions": { terminals: TERMS },
  "GET /api/config/workspace": {
    roots: { claude_code: HOME },
    default: "claude_code",
  },
  "GET /api/schedules": { jobs },
  "GET /api/schedules/time-zone": { tz: "Europe/London" },
  "GET /api/schedules/morning-check": jobs[0],
  "GET /api/schedules/morning-check/runs": {
    job_id: "morning-check",
    log_path: null,
    runs: [
      runRow(210, false, "All 6 pages load, and every link works."),
      runRow(
        1650,
        true,
        "The link to the menu was broken. I started a thread to fix it.",
        "th_form",
      ),
      runRow(5970, false, "All 6 pages load, and every link works."),
      runRow(7410, false, "All 5 pages load, and every link works."),
    ],
  },
  "PUT /api/schedules/time-zone": { tz: "Europe/London" },
  "GET /api/runtime-config": runtimeConfig,
  "GET /api/personas": {
    personas: personas.filter((x) => x.level === "space"),
    may,
  },
  "GET /api/personas/importable": {
    importable: [
      {
        id: "space:tester",
        level: "space",
        source: `${HOME}/.claude/agents/tester.md`,
        name: "tester",
        text: "---\nname: tester\ndescription: Writes and runs tests.\n---\n\nWrite tests for the change.\n",
        dropped: [],
        adapter: "claude_code",
        from: "Claude Code",
        problems: [],
      },
    ],
  },
  "GET /api/inbox": {
    schema: 1,
    updated_at: NOW,
    counts: { new: 2, seen: 1, done: 0 },
    items: inbox,
  },
  "GET /api/secrets": {
    items: ["MAIL_API_KEY", "TIDES_TOKEN"].map((key) => ({
      key,
      is_set: true,
      preview: "••••••••",
    })),
    total: 2,
  },
  "GET /api/connectors/github/status": {
    status: "connected",
    username: "alex-example",
    name: "Alex Example",
    avatar_url: "",
    scopes: "repo, workflow",
    auth_method: "gh_cli",
    valid: true,
  },
  "GET /api/connectors/vercel/status": { status: "needs_auth" },
  "GET /api/connectors/magicpath/status": {
    skill_installed: true,
    cli_installed: true,
    cli_version: "1.0.0",
    logged_in: false,
    user: null,
  },
  "GET /api/connectors/gdrive/remotes": {
    remotes: [
      {
        name: "bakery-drive",
        type: "drive",
        scope: "drive.file",
        complete: true,
      },
    ],
  },
  "GET /api/connectors/onedrive/remotes": { remotes: [] },
  "GET /api/connectors/composio/toolkits": {
    toolkits: [
      toolkit("gmail", "Gmail", "ACTIVE", true),
      toolkit("notion", "Notion", "ACTIVE", false),
      toolkit("slack", "Slack", "NEEDS_AUTH", false),
      toolkit("googlecalendar", "Google Calendar", "NEEDS_AUTH", false),
    ],
    multi_account: { enable: false },
    max_accounts_per_toolkit: 5,
    key_configured: true,
    key_source: "file",
  },
  "GET /api/space/setup/status": {
    checked_at: NOW,
    space: {
      status: "configured",
      id: "spc_example01",
      label: "Alex's Space",
      owner: "Alex Example",
    },
    xo: { status: "connected", user_id: "alex-example" },
    github: {
      status: "connected",
      username: "alex-example",
      source: "connector",
    },
  },
  "GET /api/space/server/status": {
    status: "ok",
    instance_id: `${Date.parse(at(2900))}000000`,
    restart_mode: "managed",
  },
  "GET /api/coworker/updates/status": {
    space: {
      branch: "main",
      latest: "8288e36",
      changed_files: 12,
      branches,
      update_available: true,
    },
    coworker: {
      branch: "main",
      latest: "4f1c2a9",
      changed_files: 7,
      branches,
      update_available: true,
    },
    update_available: true,
    running: false,
  },
  "GET /api/coworker/updates/runs/latest": {
    run_id: "run_example",
    phase: "ok",
    message: "Updated",
    at: at(9000),
  },
  "GET /api/doctor": {
    checked_at: NOW,
    level: "OK",
    checks: ["config", "storage", "runtimes", "projects", "schedules"].map(
      (id) => ({ id, level: "OK", findings: [] }),
    ),
    coverage: { complete: true },
  },
  "GET /api/project-sharing/status": {
    enabled: true,
    reason: null,
    cadence: "running",
    last_poll_at: at(1),
    last_poll_ok: true,
    repos: {
      "github.com/example-org/bakery-site": {
        project: "bakery-site",
        shared: true,
        available: false,
        members: 2,
        last_fetch_at: at(3),
        last_error: null,
      },
      "github.com/example-org/tide-tracker": {
        project: "tide-tracker",
        shared: true,
        available: false,
        members: 2,
        last_fetch_at: at(3),
        last_error: null,
      },
    },
    recent: [],
    own_workspace_id: "spc_example01",
    watch_branch: "main",
  },
  "GET /api/xo-projects/bakery-site/commits": {
    project_id: "bakery-site",
    branch: "main",
    source: "origin/main",
    behind: 2,
    path: `${HOME}/bakery-site`,
    commits: [
      ["4f1c2a9", "Add rye to the menu"],
      ["37ec5cd", "Fix a typo on the About page"],
      ["b114583", "Add the holiday hours page"],
    ].map(([hash, subject], i) => ({
      hash,
      subject,
      author: i < 2 ? "Sam Example" : "Alex Example",
      date: at(160 + i * 300),
    })),
  },
  "GET /api/xo-projects/bakery-site/members": {
    project_id: "bakery-site",
    repo: "github.com/example-org/bakery-site",
    own_workspace_id: "spc_example01",
    members: [
      {
        workspace_id: "spc_example01",
        role: "owner",
        status: "active",
        bound: true,
      },
      {
        workspace_id: "spc_example02",
        role: "member",
        status: "active",
        bound: true,
      },
    ],
  },
  "GET /api/xo-projects/bakery-site/skills": {
    project: "bakery-site",
    runtimes: [
      { id: "claude_code", label: "Claude Code", project_skills: true },
      { id: "codex", label: "Codex", project_skills: true },
    ],
    skills: [
      skill(
        "photo-tidy",
        "Brightens, crops and shrinks photos for the web.",
        "project",
        ["claude_code", "codex"],
        "example-skills/photo-tidy",
      ),
      skill(
        "plain-words",
        "Rewrites text in plain words.",
        "user",
        ["claude_code"],
        null,
      ),
    ],
    problems: [],
    truncated: false,
  },
  "GET /api/xo-projects/bakery-site/usage/summary": {
    input: 420000,
    output: 910000,
    cacheRead: 21400000,
    cacheWrite: 1900000,
    totalTokens: 24630000,
    sessionCount: 9,
    dailyBreakdown: WAVE.slice(-14).map((w, i) => ({
      date: day(13 - i),
      tokens: Math.round(w * 3e5),
    })),
    sessions: [],
  },
  "GET /api/skills/catalog": { recipes: [], skills: [] },
  "GET /api/xo-projects/bakery-site/github/issues": {
    project_id: "bakery-site",
    repo: "example-org/bakery-site",
    fetched_at: at(4),
    error: null,
    issues,
    tracked: 0,
    untracked: 3,
    state: "ok",
  },
  "GET /api/xo-projects/bakery-site/github/pulls": {
    pulls: [
      {
        number: 12,
        title: "Brighter, lighter photos on the home page",
        url: "https://github.com/example-org/bakery-site/pull/12",
        state: "OPEN",
        updatedAt: at(150),
        author: { login: "alex-example" },
        comments: 2,
        isDraft: false,
        headRefName: "xo/home-photos",
        baseRefName: "main",
        checks: "success",
        additions: 38,
        deletions: 21,
        changedFiles: 9,
      },
    ],
    open_total: 1,
  },
  "GET /api/xo-projects/bakery-site/github/issues/13": {
    body: "Customers ask for this every week. Pick-up in the shop is enough to start with.",
    comments: [
      {
        author: { login: "sam-example" },
        created_at: at(300),
        body: "Please leave Mondays out, we're closed.",
      },
    ],
  },
  "GET /api/xo-projects/tide-tracker/github/issues": noRepo("tide-tracker"),
  "GET /api/xo-projects/field-notes/github/issues": noRepo("field-notes"),
  "GET /api/xo-projects/weekly-report/github/issues": noRepo("weekly-report"),
  "GET /api/xo-projects/bakery-site/changes": changes("bakery-site", [
    ["src/order.js", "modified", 6, 2, patch],
    ["src/hours.js", "added", 3, 0, patch2],
  ]),
  "GET /api/xo-projects/bakery-site/versions": {
    relative_path: "README.md",
    versions: [
      versionRow(4, 50, actor("agent", "th_hours"), "sha256:v4", true),
      versionRow(3, 152, actor("agent", "th_photos"), "sha256:v3", false),
      versionRow(2, 1500, actor("ui"), "sha256:v2", false),
      versionRow(1, 4300, actor("agent", "th_form"), "sha256:v1", false),
    ],
    head: { commit: "8288e36", version: "sha256:v3" },
    more: false,
  },
  "GET /api/deploy/bakery-site/check": deployCheck("bakery-site"),
  "GET /api/deploy/bakery-site/preflight": preflight(null),
  "GET /api/deploy/bakery-site/apps": {
    apps,
    linked: null,
    name: "bakery-site",
  },
  "GET /api/chat/sessions/cse_th_order/runs": {
    session_id: "cse_th_order",
    runs,
    counts: {
      running: 1,
      waiting: 0,
      done: 2,
      failed: 0,
      stopped: 0,
      lost: 0,
      total: 3,
      tokens: 48200,
    },
    next_after_seq: null,
  },
  "GET /api/chat/runs/run_2": {
    ...runs[1],
    ancestry: {
      chat: {
        id: BAKERY,
        kind: "project",
        project_pid: "pid_bakery-site",
        name: "Juniper Bakery",
      },
      thread: { title: "Add online ordering" },
      session: { id: "cse_th_order" },
      runs: [],
    },
  },
  "GET /api/chat/runs/run_3": {
    ...runs[2],
    ancestry: {
      chat: {
        id: BAKERY,
        kind: "project",
        project_pid: "pid_bakery-site",
        name: "Juniper Bakery",
      },
      thread: { title: "Add online ordering" },
      session: { id: "cse_th_order" },
      runs: [],
    },
  },
  "GET /api/chat/runs/run_2/transcript": transcript,
  "GET /api/chat/runs/run_3/transcript": {
    run_id: "run_3",
    next: null,
    items: [
      step(
        "e1",
        "input",
        "Send the confirmation email to the test inbox and check that it reads well in three mail apps.",
      ),
      step("e2", "tool", null, {
        tool: "Read",
        kind: "read",
        title: "Read src/order.js",
        target: "src/order.js",
        status: "ok",
      }),
      step(
        "e3",
        "text",
        "The email reads well in the first two apps. The third one hides the link to cancel, so I'm looking at its styles.",
      ),
      step("e4", "tool", null, {
        tool: "Read",
        kind: "read",
        title: "Read src/email.html",
        target: "src/email.html",
        status: "ok",
      }),
    ],
  },
};
for (const name of [
  "claude_code",
  "codex",
  "antigravity",
  "grok_build",
  "opencode",
])
  routes[`GET /api/chat/runtimes/${name}/model-servers`] = {
    servers: [],
    found: [],
  };
for (const [project] of PROJECTS) {
  const chat = chatOf(project),
    paths = Object.keys(files[project]);
  routes[`GET /api/chat/chats/${chat}/made`] = {
    made: made[chat],
    next_before: null,
  };
  routes[`GET /api/coworker/xo-projects/${project}/paths`] = {
    root: `${HOME}/${project}`,
    paths,
    dirs: [
      ...new Set(
        paths
          .filter((p) => p.includes("/"))
          .map((p) => p.slice(0, p.lastIndexOf("/"))),
      ),
    ],
    truncated: false,
    stamp: "example",
  };
}

export const seed = {
  now: NOW,
  chats: [
    {
      id: WS,
      kind: "workspace",
      pin: { agent: null, model: null, effort: null },
    },
    ...PROJECTS.map(([project, name]) => ({
      id: chatOf(project),
      kind: "project",
      project,
      settings: { display_name: name },
      created_at: at(30000),
    })),
  ],
  messages,
  threads,
  threadMessages,
  files,
  routes,
};
export const IDS = { WS, BAKERY, TIDE, NOTES, REPORT };
