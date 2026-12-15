"use client";

import Link from "fumadocs-core/link";
import type { ReactNode } from "react";
import { useCallback, useState } from "react";
import { BrandIcon } from "./brand-icon";
import { ConnectAgentModal } from "./connect-agent";
import "./launchpad-home.css";

// Preview-only overview variants (B, C, D) for comparing directions.

const ICONS: Record<string, string> = {
  rocket: "icon-[ph--rocket-launch-fill]",
  robot: "icon-[ph--robot-fill]",
  docker: "icon-[lineicons--docker]",
  github: "icon-[ph--github-logo-fill]",
  template: "icon-[ph--squares-four-fill]",
  globe: "icon-[ph--globe-fill]",
  history: "icon-[ph--clock-counter-clockwise-fill]",
  logs: "icon-[ph--scroll-fill]",
  secret: "icon-[ph--lock-key-fill]",
  domain: "icon-[ph--link-fill]",
  disk: "icon-[ph--hard-drive-fill]",
  health: "icon-[ph--heartbeat-fill]",
  shield: "icon-[ph--shield-check-fill]",
  bug: "icon-[ph--bug-fill]",
  rewind: "icon-[ph--rewind-fill]",
  plug: "icon-[ph--plug-fill]",
  wrench: "icon-[ph--wrench-fill]",
  search: "icon-[ph--magnifying-glass-bold]",
  enter: "icon-[ph--arrow-elbow-down-left-bold]",
  arrow: "icon-[ph--arrow-right-bold]",
  check: "icon-[ph--check-bold]",
  terminal: "icon-[ph--terminal-window-fill]",
  cursor: "icon-[ph--cursor-click-fill]",
};

function Icon({ name, className }: { name: string; className?: string }) {
  return (
    <span
      className={`${ICONS[name] ?? "icon-[ph--circle-fill]"} ${className ?? ""}`}
      aria-hidden="true"
    />
  );
}

const primaryButton =
  "inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-semibold text-fd-primary-foreground transition-opacity hover:opacity-90";
const secondaryButton =
  "inline-flex items-center gap-2 rounded-lg border border-fd-border bg-fd-background px-5 py-2.5 text-sm font-semibold text-fd-foreground transition-colors hover:bg-fd-muted";

const _LAUNCHPAD_URL = "https://app.xo.builders/launchpad";

/* ───────────────────────── B: See it working ───────────────────────── */

type Line =
  | { kind: "you"; text: string }
  | { kind: "tool"; text: string }
  | { kind: "agent"; text: ReactNode };

const SESSION: Line[] = [
  { kind: "you", text: "Deploy this app to Launchpad." },
  { kind: "tool", text: "list_templates · get_template blank" },
  {
    kind: "agent",
    text: (
      <>
        I'll create <b>orders-api</b>: Small (1 CPU, 2 GB), port 3000. Go ahead?
      </>
    ),
  },
  { kind: "you", text: "Yes." },
  {
    kind: "tool",
    text: "create_app · docker build · docker push · get_app_status",
  },
  {
    kind: "agent",
    text: (
      <>
        <span className="text-fd-primary">● Live</span> at{" "}
        <u>orders-api-xo-k3j9d2a.apps.hello-xo.nl</u>
      </>
    ),
  },
];

function Terminal() {
  return (
    <div className="lp-term overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f0c] text-left shadow-2xl shadow-fd-primary/10">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex items-center gap-1.5 font-mono text-xs text-white/50">
          <BrandIcon name="claude-code" size={12} /> claude · ~/orders-api
        </span>
      </div>
      <div className="space-y-3 p-5 font-mono text-[13px] leading-relaxed">
        {SESSION.map((line, i) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: a fixed script; lines never reorder
            key={`${line.kind}-${i}`}
            className="lp-term-line"
            style={{ animationDelay: `${0.35 + i * 0.55}s` }}
          >
            {line.kind === "you" ? (
              <p className="text-white">
                <span className="mr-2 text-fd-primary">&gt;</span>
                {line.text}
              </p>
            ) : line.kind === "tool" ? (
              <p className="pl-4 text-white/40">⎿ {line.text}</p>
            ) : (
              <p className="pl-4 text-white/85">{line.text}</p>
            )}
          </div>
        ))}
        <span className="lp-caret inline-block h-4 w-2 translate-y-0.5 bg-fd-primary" />
      </div>
    </div>
  );
}

export function HeroSession({
  title = "Run your apps on XO",
  tagline = "Hosting that works with your coding agent",
  children,
}: {
  title?: string;
  tagline?: string;
  children?: ReactNode;
}) {
  const [connectOpen, setConnectOpen] = useState(false);
  const closeConnect = useCallback(() => setConnectOpen(false), []);
  return (
    <section className="not-prose mb-16 grid items-center gap-10 pt-4 lg:grid-cols-[1fr_1.15fr]">
      <div>
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-fd-border px-3 py-1 text-xs font-medium text-fd-muted-foreground">
          <Icon name="rocket" className="size-3.5 text-fd-primary" />
          Launchpad · by XO
        </p>
        <h1 className="text-balance text-4xl font-bold tracking-tight text-fd-foreground sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 text-xl font-medium text-fd-foreground/75">
          {tagline}
        </p>
        <div className="mt-5 max-w-md text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
          {children ??
            "Say what you want. Your agent plans it, asks you once, then ships it and hands you the URL."}
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setConnectOpen(true)}
            className={primaryButton}
          >
            <Icon name="robot" className="size-4" />
            Connect your AI agent
          </button>
          <Link href="/docs/launchpad/quickstart" className={secondaryButton}>
            Deploy your first app
          </Link>
        </div>
      </div>
      <Terminal />
      <ConnectAgentModal open={connectOpen} onClose={closeConnect} />
    </section>
  );
}
