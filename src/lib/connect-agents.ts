// The agents in "Connect your agent", in one place: the panel and the modal
// (src/components/connect-agent.tsx) draw them, and the AI-readable text
// (llms.txt, page Markdown) is written from them, so both always agree.
// The commands match Launchpad's own Agents → + Add menu (xo-swarm
// `McpAgentsMenu`) and the xo-plugins README.

export const MCP_URL = "https://app.xo.builders/mcp";
const SERVER = "xo";
export const MARKETPLACE = "quirq-ai/xo-plugins";

export type Field = { label?: string; value: string; block?: boolean };
export type Agent = {
  id: string;
  name: string;
  /** A logo in public/icons, or an iconify class. */
  logo: { brand: string } | { icon: string };
  /** Short app steps, shown before the field. */
  steps?: string[];
  /** The one thing to copy. */
  field?: Field;
  /** Show the field after this many steps, instead of after all of them. */
  fieldAfterStep?: number;
  link?: { label: string; href: string };
  /** One short line. */
  hint: string;
  /** Alternatives, collapsed under "Other ways". */
  other?: (Field | string)[];
  video?: { src: string; title: string };
  /** Listed under "More" instead of as its own tab. */
  more?: boolean;
};

const cursorConfig = JSON.stringify({ url: MCP_URL });
const cursorLink = `cursor://anysphere.cursor-deeplink/mcp/install?name=${SERVER}&config=${typeof btoa === "function" ? btoa(cursorConfig) : Buffer.from(cursorConfig).toString("base64")}`;

export const AGENTS: Agent[] = [
  {
    id: "claude-code",
    name: "Claude Code",
    logo: { brand: "claude-code" },
    field: {
      value: `claude plugin marketplace add ${MARKETPLACE} && claude plugin install xo@xo`,
    },
    hint: "Claude signs you in with XO the first time.",
    other: [
      {
        label: "MCP server only, without the skills",
        value: `claude mcp add --transport http ${SERVER} ${MCP_URL}`,
      },
      "Added the marketplace before? Run claude plugin marketplace update xo first.",
    ],
    video: {
      src: "/videos/launchpad/connect-claude-code.mp4",
      title: "Connect Claude Code to Launchpad",
    },
  },
  {
    id: "claude-app",
    name: "Claude app",
    logo: { brand: "anthropic" },
    steps: [
      "Open Plugins: in the sidebar, or Settings → Plugins",
      "Click Add → Add custom connector",
      "Name it XO, paste the URL, click Connect",
    ],
    field: { value: MCP_URL },
    hint: "Then sign in with XO. Works on claude.ai, Desktop and mobile.",
    other: [
      `With the skills too: in Plugins, click Add → Add marketplace, enter ${MARKETPLACE}, then install XO.`,
    ],
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    logo: { brand: "openai" },
    steps: [
      "Customize → Plugins → Add → Add plugin marketplace",
      "Paste the source, leave the rest empty, click Add marketplace",
      "Install XO, then Authenticate",
    ],
    field: { value: MARKETPLACE },
    fieldAfterStep: 2,
    hint: "Sign in with XO when it asks.",
  },
  {
    id: "codex",
    name: "Codex CLI",
    logo: { brand: "codex" },
    field: {
      value: `codex plugin marketplace add ${MARKETPLACE} && codex plugin add xo@xo && codex mcp login ${SERVER}`,
    },
    hint: "The last command signs you in with XO.",
  },
  {
    id: "cursor",
    name: "Cursor",
    logo: { brand: "cursor" },
    more: true,
    link: { label: "Add to Cursor", href: cursorLink },
    hint: "Then sign in with XO when Cursor asks.",
    other: [
      {
        label: "Or add to ~/.cursor/mcp.json",
        value: JSON.stringify(
          { mcpServers: { [SERVER]: { url: MCP_URL } } },
          null,
          2,
        ),
        block: true,
      },
    ],
  },
  {
    id: "vscode",
    name: "VS Code",
    logo: { icon: "icon-[mingcute--vscode-fill]" },
    more: true,
    field: {
      value: `code --add-mcp '${JSON.stringify({ name: SERVER, type: "http", url: MCP_URL })}'`,
    },
    hint: "Then sign in with XO when VS Code asks.",
  },
  {
    id: "antigravity",
    name: "Antigravity",
    logo: { brand: "antigravity" },
    more: true,
    field: {
      value: "agy plugin install https://github.com/quirq-ai/xo-plugins",
    },
    hint: "Then in agy, run /mcp, choose xo_xo and Authenticate with XO. Needs Antigravity CLI 1.5.9 or later.",
    other: [
      {
        label: "MCP server only, without the skills",
        value: `agy mcp add ${SERVER} ${MCP_URL}`,
      },
    ],
  },
  {
    id: "other",
    name: "Other MCP client",
    logo: { brand: "mcp" },
    more: true,
    field: { value: MCP_URL },
    hint: "Streamable HTTP with OAuth. Sign in with XO, no API key.",
    other: [
      {
        label: "MCP config",
        value: JSON.stringify(
          { mcpServers: { [SERVER]: { type: "http", url: MCP_URL } } },
          null,
          2,
        ),
        block: true,
      },
    ],
  },
];

const fence = (f: Field) => {
  const lang = f.block
    ? "json"
    : /^(claude|codex|code|agy) /.test(f.value)
      ? "bash"
      : "text";
  return `\`\`\`${lang}\n${f.value}\n\`\`\``;
};

/** The agents as Markdown, for AI tools reading the docs. */
export function connectAgentsMarkdown() {
  const parts = [
    "## Connect your agent",
    "",
    `Connect your agent once, then sign in with your XO account. Every agent connects to the XO MCP server at ${MCP_URL} (Streamable HTTP, OAuth sign-in, no API key). The same commands are in Launchpad under Agents → + Add.`,
  ];
  for (const a of AGENTS) {
    parts.push("", `### ${a.name}`, "");
    const steps = a.steps ?? [];
    const split = a.fieldAfterStep ?? steps.length;
    const list = (from: number, to: number) => {
      if (to <= from) return;
      for (let i = from; i < to; i++) parts.push(`${i + 1}. ${steps[i]}`);
      parts.push("");
    };
    list(0, split);
    if (a.link)
      parts.push(
        `${a.link.label}: open this link in ${a.name}: ${a.link.href}`,
        "",
      );
    if (a.field) parts.push(fence(a.field), "");
    list(split, steps.length);
    parts.push(a.hint);
    if (a.other?.length) {
      parts.push("", "Other ways:", "");
      for (const o of a.other) {
        if (typeof o === "string") parts.push(`- ${o}`);
        else parts.push(`- ${o.label ?? "Or"}:`, "", fence(o), "");
      }
    }
  }
  return parts.join("\n");
}
