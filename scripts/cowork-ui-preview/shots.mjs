// One entry per picture in the guide: its file name, and the clicks that lead to it.
const project = async (p, name = "bakery-site") => {
  await p.locator(`#projects [data-go="p:${name}"]`).first().click();
  await p.waitForTimeout(600);
};
const thread = async (p, ts = "th_order", name) => {
  await project(p, name);
  await p.locator(`.tc-open[data-go="t:${ts}"]`).click();
  await p.waitForTimeout(600);
};
const panel = async (p, tab) => {
  await project(p);
  await p.locator("[data-stage-toggle]").first().click();
  await p.locator(`#stg-tab-${tab}`).click();
};
const more = async (p, tab) => {
  await panel(p, "threads");
  await p.locator("[data-stg-add]").click();
  await p
    .getByRole("menuitem", { name: tab })
    .or(p.locator(`[data-add-tab="${tab.toLowerCase()}"]`))
    .first()
    .click();
};
const settings = (tab) => async (p) => {
  await p.locator("#set-side").click();
  await p.getByRole("tab", { name: tab, exact: true }).click();
};
const projectSettings = (page) => async (p) => {
  await project(p);
  await p.locator("[data-header-action=project-settings]").click();
  await p.locator(`[data-ps-page=${page}]`).click();
};
const go = (id) => (p) => p.locator(id).click();
// the button is in the page before the app is: tap it once its icon and the projects are there
const menu = async (p) => {
  await p
    .locator("#pb-menu:has(svg), #top-menu:has(svg)")
    .filter({ visible: true })
    .first()
    .tap();
  await p.waitForSelector("#app.drawer");
  await p.waitForTimeout(500);
};
const noDecisions = (data) => {
  data.routes["GET /api/chat/review"].items = [];
};
const DIALOG = "dialog[open], [role=dialog]:visible";

export const SHOTS = [
  { name: "workspace", run: go("#nv-ws") },
  { name: "new-project", crop: DIALOG, run: go("#side-add") },
  { name: "project-chat", run: (p) => project(p) },
  {
    name: "mention-project",
    run: async (p) => {
      await p.locator("#nv-ws").click();
      await p.locator("#say").pressSequentially("Add the holiday dates to @");
    },
  },
  { name: "project-settings", crop: DIALOG, run: projectSettings("project") },
  { name: "project-skills", crop: DIALOG, run: projectSettings("skills") },
  { name: "project-sharing", crop: DIALOG, run: projectSettings("sharing") },
  { name: "thread", seed: noDecisions, run: (p) => thread(p) },
  {
    name: "sub-agent",
    run: async (p) => {
      await thread(p);
      await p.locator('[data-run="run_3"]').first().click();
    },
  },
  { name: "decision-question", run: (p) => thread(p) },
  {
    name: "decision-permission",
    run: (p) => thread(p, "th_chart", "tide-tracker"),
  },
  { name: "decision-hold", run: (p) => thread(p, "th_photos") },
  {
    name: "decision-rule",
    run: async (p) => {
      await thread(p, "th_chart", "tide-tracker");
      await p.locator("[data-act=teach]").first().click();
    },
  },
  {
    name: "needs-you",
    run: async (p) => {
      await p.locator("#nv-inbox").click();
      await p.locator("[data-decide].b-go").first().click();
    },
  },
  { name: "inbox", run: go("#nv-inbox") },
  {
    name: "inbox-everything-else",
    run: async (p) => {
      await p.locator("#nv-inbox").click();
      await p.locator("[data-ib=refresh]").scrollIntoViewIfNeeded();
      await p.mouse.move(850, 600);
      await p.mouse.wheel(0, 3000);
    },
  },
  { name: "panel-threads", run: (p) => panel(p, "threads") },
  { name: "panel-changes", run: (p) => panel(p, "changes") },
  { name: "panel-artifacts", run: (p) => panel(p, "artifacts") },
  { name: "panel-files", run: (p) => panel(p, "files") },
  {
    name: "file-open",
    run: async (p) => {
      await panel(p, "files");
      await p.locator("#stage").getByText("README.md", { exact: true }).click();
      await p.waitForTimeout(3000);
    },
  },
  { name: "panel-map", run: (p) => more(p, "Map") },
  { name: "panel-github", run: (p) => more(p, "GitHub") },
  { name: "artifacts", run: go("#nv-arts") },
  {
    name: "artifact-open",
    run: async (p) => {
      await p.locator("#nv-arts").click();
      await p.locator('[data-made-file="m_order"]').first().click();
    },
  },
  {
    name: "shells",
    run: async (p) => {
      await project(p);
      await p.locator("#nv-shells").click();
      await p.locator('[data-sh-open="sh_1"]').click();
      await p.waitForTimeout(800);
    },
  },
  { name: "automations", run: go("#nv-auto") },
  {
    name: "automation-new",
    crop: DIALOG,
    run: async (p) => {
      await p.locator("#nv-auto").click();
      await p.locator("[data-au-act=new]").first().click();
    },
  },
  {
    name: "automation-runs",
    run: async (p) => {
      await p.locator("#nv-auto").click();
      await p.locator('[data-au-act=open][data-au-id="morning-check"]').click();
    },
  },
  {
    name: "agents",
    run: async (p) => {
      await p.locator("#nv-auto").click();
      await p.locator('[data-au-mode="agents"]').click();
    },
  },
  {
    name: "agent-new",
    run: async (p) => {
      await p.locator("#nv-auto").click();
      await p.locator('[data-au-mode="agents"]').click();
      await p
        .locator("[data-au-act=new], [data-ag-act=new]")
        .or(p.getByRole("button", { name: "Create agent" }))
        .first()
        .click();
    },
  },
  {
    name: "launchpad",
    live: true,
    run: async (p) => {
      await p.locator("#nv-more").click();
      await p.locator("#side-more [data-go=launchpad]").click();
    },
  },
  {
    name: "deploy",
    crop: DIALOG,
    run: async (p) => {
      await project(p);
      await p.locator("[data-lp-open]").first().click();
    },
  },
  {
    name: "deploy-live",
    crop: DIALOG,
    live: true,
    run: async (p) => {
      await project(p);
      await p.locator("[data-lp-open]").first().click();
    },
  },
  {
    name: "deploy-building",
    crop: DIALOG,
    deploying: "building",
    run: async (p) => {
      await project(p);
      await p.locator("[data-lp-open]").first().click();
    },
  },
  {
    name: "deploy-failed",
    crop: DIALOG,
    deploying: "failed",
    run: async (p) => {
      await project(p);
      await p.locator("[data-lp-open]").first().click();
    },
  },
  { name: "runtimes", run: settings("Runtimes") },
  {
    name: "model-picker",
    run: async (p) => {
      await project(p);
      await p.locator("#iq").click();
    },
  },
  {
    name: "permissions",
    run: async (p) => {
      await project(p);
      await p.locator("#iq").click();
      await p
        .locator("button")
        .filter({ hasText: /^Permissions/ })
        .last()
        .click();
    },
  },
  {
    name: "message-not-sent",
    before: (p) =>
      p.route(/\/api\/chat\/.*messages/, (r) =>
        r.request().method() === "POST"
          ? r.fulfill({
              status: 503,
              json: { detail: "The server is restarting." },
            })
          : r.fallback(),
      ),
    run: async (p) => {
      await project(p);
      await p
        .locator("#say")
        .fill("Please add gluten-free loaves to the menu page.");
      await p.locator("#send").click();
    },
  },
  { name: "routing", run: settings("Routing") },
  { name: "connectors", run: settings("Connectors") },
  { name: "secrets", run: settings("Secrets") },
  { name: "rules", run: settings("Rules") },
  { name: "worktrees", run: settings("Worktrees") },
  { name: "usage", run: settings("Usage") },
  { name: "appearance", run: settings("Appearance") },
  { name: "shape", run: settings("Shape") },
  {
    name: "light-mode",
    storage: { "cv-theme": "light" },
    run: (p) => project(p),
  },
  {
    name: "shortcuts",
    run: async (p) => {
      await p.locator("body").press("?");
    },
  },
  { name: "keyboard", run: settings("Keyboard") },
  { name: "updates", run: settings("Updates & server") },
  { name: "workspace-settings", run: settings("Workspace") },
  {
    name: "phone-chat",
    phone: true,
    run: async (p) => {
      await menu(p);
      await p.locator('#projects [data-go="p:bakery-site"]').first().tap();
    },
  },
  {
    name: "phone-decision",
    phone: true,
    run: async (p) => {
      await menu(p);
      await p.locator("#nv-inbox").tap();
      await p.waitForTimeout(500);
      await p.locator("[data-decide].b-go").first().tap();
    },
  },
  { name: "phone-menu", phone: true, run: menu },
];
