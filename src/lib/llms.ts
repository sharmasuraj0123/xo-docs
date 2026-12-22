import { siteUrl } from "@/lib/shared";
import { getLLMText, source } from "@/lib/source";

// AI-readable docs, small and navigable: /llms.txt says what XO is and links
// to one index and one full-text file per section, so an AI reads only the
// section it needs instead of the whole site.

type Page = (typeof source)["$inferPage"];

/** Sections in the order an AI should see them. Others follow, A to Z. */
const ORDER = ["launchpad", "xo-cowork", "space", "cloud", "agents", "setup"];
const NAMES: Record<string, string> = {
  launchpad: "Launchpad",
  "xo-cowork": "XO Cowork",
  space: "XO Space",
  cloud: "Cloud Space (Managed)",
  agents: "AI agent guides",
  setup: "Space configuration",
  troubleshooting: "Troubleshooting",
  quirq: "quirq",
  more: "Platform",
  general: "General",
};
const GENERAL = "general";

/** A folder with pages is a section; its index page belongs to it. */
function sectionKeys() {
  return new Set(
    source
      .getPages()
      .filter((p) => p.slugs.length > 1)
      .map((p) => p.slugs[0]),
  );
}

const markdownUrl = (page: Page) => `${siteUrl}${page.url}.mdx`;

const oneLine = (text?: string) => (text ?? "").replace(/\s+/g, " ").trim();

type TreeNode = {
  type: string;
  url?: string;
  index?: TreeNode;
  children?: TreeNode[];
};

/** Page URLs in sidebar order. */
function sidebarOrder() {
  const order = new Map<string, number>();
  const walk = (node: TreeNode) => {
    if (node.url && !order.has(node.url)) order.set(node.url, order.size);
    if (node.index) walk(node.index);
    for (const child of node.children ?? []) walk(child);
  };
  walk(source.getPageTree() as unknown as TreeNode);
  return order;
}

export function llmsSections() {
  const order = sidebarOrder();
  const position = (p: Page) => order.get(p.url) ?? Number.MAX_SAFE_INTEGER;
  const keys = sectionKeys();
  const sectionOf = (p: Page) =>
    p.slugs.length > 0 && keys.has(p.slugs[0]) ? p.slugs[0] : GENERAL;
  const groups = new Map<string, Page[]>();
  const pages = [...source.getPages()].sort(
    (a, b) => position(a) - position(b),
  );
  for (const page of pages) {
    const key = sectionOf(page);
    groups.set(key, [...(groups.get(key) ?? []), page]);
  }
  const rank = (k: string) => {
    const i = ORDER.indexOf(k);
    return i === -1 ? ORDER.length + (k === GENERAL ? 1 : 0) : i;
  };
  return [...groups.entries()]
    .sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b))
    .map(([key, pages]) => {
      const index = pages.find(
        (p) => p.slugs.length === 1 && p.slugs[0] === key,
      );
      return {
        key,
        name: NAMES[key] ?? key,
        summary:
          oneLine(index?.data.ogDescription ?? index?.data.description) ||
          `${pages.map((p) => p.data.title).join(", ")}.`,
        pages,
      };
    });
}

/** /llms.txt: what XO is, how to read these docs, and every section. */
export function llmsRoot() {
  const sections = llmsSections();
  const lines = [
    "# XO Documentation",
    "",
    "> XO runs AI coding agents and your apps. XO Space is the environment where agents work; Launchpad runs your apps on XO, as hosting that works with your coding agent.",
    "",
    "How to read these docs: pick the section you need, read its index, then fetch only the pages you need. Every page is also available as Markdown at its URL plus `.mdx`. Each section also has one full-text file.",
    "",
    "## Sections",
    "",
  ];
  for (const s of sections) {
    lines.push(
      `- [${s.name}](${siteUrl}/llms/${s.key}.txt): ${s.summary || `${s.pages.length} pages`} Full text: ${siteUrl}/llms/${s.key}-full.txt`,
    );
  }
  return lines.join("\n");
}

/** /llms/<section>.txt: the section's pages, one line each. */
export function llmsSectionIndex(key: string) {
  const section = llmsSections().find((s) => s.key === key);
  if (!section) return null;
  const lines = [
    `# ${section.name}`,
    "",
    section.summary ? `> ${section.summary}` : "",
    "",
    `Full text of this section: ${siteUrl}/llms/${key}-full.txt`,
    "",
    "## Pages",
    "",
    ...section.pages.map(
      (p) =>
        `- [${p.data.title}](${markdownUrl(p)}): ${oneLine(p.data.description)}`,
    ),
  ];
  return lines.join("\n");
}

/** /llms/<section>-full.txt: every page of the section, as Markdown. */
export async function llmsSectionFull(key: string) {
  const section = llmsSections().find((s) => s.key === key);
  if (!section) return null;
  const texts = await Promise.all(section.pages.map(getLLMText));
  return texts.join("\n\n");
}
