"use client";

import { useState } from "react";
import { BrandIcon } from "./brand-icon";
import { VideoEmbed } from "./video-embed";

// "Connect your agent": the same choices as Launchpad's Agents → + Add menu
// (xo-swarm `McpAgentsMenu`), with copy buttons. Used on the Launchpad
// overview and on Use with AI agents.

const MCP_URL = "https://app.xo.builders/mcp";
const SERVER = "xo";

type Field = { label: string; value: string; block?: boolean };
type Agent = {
  id: string;
  name: string;
  /** A logo in public/icons, or an iconify class. */
  logo: { brand: string } | { icon: string };
  intro?: string;
  fields?: Field[];
  steps?: string[];
  link?: { label: string; href: string };
  signIn: string;
  note?: string;
  video?: { src: string; title: string };
};

const cursorConfig = JSON.stringify({ url: MCP_URL });

const AGENTS: Agent[] = [
  {
    id: "claude-code",
    name: "Claude Code",
    logo: { brand: "claude-code" },
    intro:
      "The XO plugin: the MCP server, plus skills that teach Claude to work with Launchpad safely and to use your Agents Hub.",
    fields: [
      {
        label: "Plugin",
        value:
          "claude plugin marketplace add quirq-ai/xo-plugins && claude plugin install xo@xo",
      },
      {
        label: "Or the MCP server only",
        value: `claude mcp add --transport http ${SERVER} ${MCP_URL}`,
      },
    ],
    signIn:
      "Then ask Claude anything about your deployments. The first time, it asks you to sign in with your XO account.",
    note: "Already added the marketplace? Run claude plugin marketplace update xo first.",
    video: {
      src: "/videos/launchpad/connect-claude-code.mp4",
      title: "Connect Claude Code to Launchpad",
    },
  },
  {
    id: "claude-app",
    name: "Claude app",
    logo: { brand: "anthropic" },
    intro: "claude.ai, Claude Desktop and Claude on mobile.",
    steps: [
      "Open Settings → Connectors and click Add custom connector.",
      "Name it XO and paste the URL below.",
      "Click Connect and sign in with your XO account.",
    ],
    fields: [{ label: "Connector URL", value: MCP_URL }],
    signIn:
      "Add it on claude.ai or in Claude Desktop, and it's in Claude on mobile too.",
  },
  {
    id: "codex",
    name: "Codex",
    logo: { brand: "codex" },
    intro:
      "The XO plugin for Codex: the MCP server, plus the launchpad and agents-hub skills.",
    fields: [
      {
        label: "Plugin",
        value:
          "codex plugin marketplace add quirq-ai/xo-plugins && codex plugin add xo@xo",
      },
      { label: "Sign in", value: `codex mcp login ${SERVER}` },
    ],
    signIn:
      "Codex doesn't sign in on its own: run the login command, or click Authenticate next to xo in the Codex app's MCP settings.",
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    logo: { brand: "openai" },
    intro:
      "Needs developer mode. What's available depends on your ChatGPT plan.",
    steps: [
      "Open Settings → Apps → Advanced settings and turn on Developer mode.",
      "Click Create, name it XO and paste the URL below.",
      "Choose OAuth, then sign in with your XO account.",
    ],
    fields: [{ label: "MCP server URL", value: MCP_URL }],
    signIn: "In a new chat, pick XO from the tools menu to use it.",
  },
  {
    id: "cursor",
    name: "Cursor",
    logo: { brand: "cursor" },
    link: {
      label: "Add to Cursor",
      href: `cursor://anysphere.cursor-deeplink/mcp/install?name=${SERVER}&config=${typeof btoa === "function" ? btoa(cursorConfig) : Buffer.from(cursorConfig).toString("base64")}`,
    },
    fields: [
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
    signIn: "Then sign in with your XO account when Cursor asks for xo.",
  },
  {
    id: "vscode",
    name: "VS Code",
    logo: { icon: "icon-[mingcute--vscode-fill]" },
    fields: [
      {
        label: "Terminal",
        value: `code --add-mcp '${JSON.stringify({ name: SERVER, type: "http", url: MCP_URL })}'`,
      },
    ],
    signIn: "Then sign in with your XO account when VS Code asks for xo.",
  },
  {
    id: "antigravity",
    name: "Antigravity",
    logo: { brand: "antigravity" },
    fields: [{ label: "Terminal", value: `agy mcp add ${SERVER} ${MCP_URL}` }],
    signIn: "Then sign in with your XO account when Antigravity asks for xo.",
  },
  {
    id: "other",
    name: "Other",
    logo: { brand: "mcp" },
    intro: "Any MCP client that supports remote servers with OAuth sign-in.",
    fields: [
      { label: "Server URL (Streamable HTTP, OAuth)", value: MCP_URL },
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
    signIn: "Sign in with your XO account when the client asks. No API key.",
  },
];

function Logo({ logo, size }: { logo: Agent["logo"]; size: number }) {
  if ("brand" in logo) return <BrandIcon name={logo.brand} size={size} />;
  return (
    <span
      className={`${logo.icon} block`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  );
}

function CopyField({ label, value, block }: Field) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div>
      <p className="mb-1.5 text-xs font-medium text-fd-muted-foreground">
        {label}
      </p>
      <div className="flex items-start gap-2 rounded-xl border border-fd-border bg-fd-background p-2.5 pl-3.5">
        <code
          className={`min-w-0 flex-1 font-mono text-[12.5px] leading-relaxed text-fd-foreground ${block ? "whitespace-pre" : "break-all"} overflow-x-auto`}
        >
          {value}
        </code>
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy: ${label}`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-fd-border bg-fd-muted px-2.5 py-1 text-xs font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
        >
          <span
            className={`${copied ? "icon-[ph--check-bold] text-fd-primary" : "icon-[ph--copy-bold]"} size-3.5`}
            aria-hidden="true"
          />
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}

export function ConnectAgent({
  id,
  videos = false,
}: {
  /** The element id, so a button can scroll to it. */
  id?: string;
  /** Show the walkthrough video in the tabs that have one. */
  videos?: boolean;
}) {
  const [active, setActive] = useState(AGENTS[0].id);
  const agent = AGENTS.find((a) => a.id === active) ?? AGENTS[0];

  return (
    <section
      id={id}
      className="not-prose scroll-mt-24 overflow-hidden rounded-2xl border border-fd-border bg-fd-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-fd-border px-5 py-4">
        <div>
          <p className="text-base font-semibold text-fd-foreground">
            Connect your agent
          </p>
          <p className="mt-0.5 text-sm text-fd-muted-foreground">
            Once, then sign in with your XO account. The same commands are in
            Launchpad under <b className="text-fd-foreground">Agents → + Add</b>
            .
          </p>
        </div>
      </div>

      {/* tabs */}
      <div
        role="tablist"
        aria-label="Agents"
        className="flex gap-1.5 overflow-x-auto border-b border-fd-border px-3 py-2.5"
      >
        {AGENTS.map((a) => {
          const on = a.id === active;
          return (
            <button
              key={a.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActive(a.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                on
                  ? "border-fd-primary/40 bg-fd-primary/10 font-semibold text-fd-foreground"
                  : "border-transparent text-fd-muted-foreground hover:bg-fd-muted hover:text-fd-foreground"
              }`}
            >
              <span className={on ? "text-fd-primary" : ""}>
                <Logo logo={a.logo} size={15} />
              </span>
              {a.name}
            </button>
          );
        })}
      </div>

      {/* the chosen agent */}
      <div role="tabpanel" className="space-y-4 p-5">
        {agent.intro ? (
          <p className="text-sm text-fd-muted-foreground">{agent.intro}</p>
        ) : null}
        {agent.steps ? (
          <ol className="space-y-1.5">
            {agent.steps.map((s, i) => (
              <li key={s} className="flex gap-2.5 text-sm text-fd-foreground">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-fd-primary/15 font-mono text-[11px] font-semibold text-fd-primary">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
        ) : null}
        {agent.link ? (
          <a
            href={agent.link.href}
            className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-4 py-2 text-sm font-semibold text-fd-primary-foreground transition-opacity hover:opacity-90"
          >
            <Logo logo={agent.logo} size={14} />
            {agent.link.label}
          </a>
        ) : null}
        {agent.fields?.map((f) => (
          <CopyField key={f.label} {...f} />
        ))}
        <p className="flex gap-2 text-sm text-fd-muted-foreground">
          <span
            className="icon-[ph--sign-in-bold] mt-0.5 size-4 shrink-0 text-fd-primary"
            aria-hidden="true"
          />
          {agent.signIn}
        </p>
        {agent.note ? (
          <p className="text-xs text-fd-muted-foreground">{agent.note}</p>
        ) : null}
        {videos && agent.video ? (
          <VideoEmbed src={agent.video.src} title={agent.video.title} />
        ) : null}
      </div>
    </section>
  );
}
