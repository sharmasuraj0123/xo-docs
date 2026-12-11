"use client";

import Link from "fumadocs-core/link";
import type { ReactNode } from "react";
import { useState } from "react";
import { BrandIcon } from "./brand-icon";

// Building blocks for the Launchpad overview page. The text lives in the MDX
// (as props and children), so it stays in the page's Markdown and llms.txt.

const LAUNCHPAD_URL = "https://app.xo.builders/launchpad";
const PLUGIN_STEPS = [
  "claude plugin marketplace add quirq-ai/xo-plugins",
  "claude plugin install xo@xo",
];
const PLUGIN_INSTALL = PLUGIN_STEPS.join(" && ");

// Literal class names, so Tailwind's icon plugin picks them up.
const ICONS: Record<string, string> = {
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
  rocket: "icon-[ph--rocket-launch-fill]",
  push: "icon-[ph--upload-simple-fill]",
  create: "icon-[ph--package-fill]",
  arrow: "icon-[ph--arrow-right-bold]",
  copy: "icon-[ph--copy-bold]",
  check: "icon-[ph--check-bold]",
  robot: "icon-[ph--robot-fill]",
  shield: "icon-[ph--shield-check-fill]",
  approve: "icon-[ph--check-circle-fill]",
  chat: "icon-[ph--chat-circle-dots-fill]",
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

export function LaunchpadHero({
  title,
  tagline,
  children,
}: {
  title: string;
  tagline?: string;
  children: ReactNode;
}) {
  return (
    <section className="not-prose mx-auto mb-14 max-w-3xl pt-6 text-center">
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-muted/50 px-3 py-1 text-xs font-medium text-fd-foreground">
        <Icon name="rocket" className="size-3.5 text-fd-primary" />
        <span>Launchpad</span>
        <span className="text-fd-muted-foreground">· by XO</span>
      </div>
      <h1 className="text-balance text-3xl font-bold tracking-tight text-fd-foreground sm:text-5xl">
        {title}
      </h1>
      {tagline ? (
        <p className="mt-3 text-balance text-xl font-medium text-fd-foreground/80 sm:text-2xl">
          {tagline}
        </p>
      ) : null}
      <div className="mx-auto mt-5 max-w-2xl text-balance text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
        {children}
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/docs/launchpad/quickstart" className={primaryButton}>
          <Icon name="rocket" className="size-4" />
          Deploy your first app
        </Link>
        <Link
          href="/docs/launchpad/ai/install-plugin"
          className={secondaryButton}
        >
          <Icon name="robot" className="size-4" />
          Connect your AI agent
        </Link>
        <a
          href={LAUNCHPAD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={secondaryButton}
        >
          Open Launchpad
          <Icon name="arrow" className="size-3.5" />
        </a>
      </div>
    </section>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="not-prose mb-6 mt-16 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-fd-primary">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-fd-foreground">
        {title}
      </h2>
      {children ? (
        <p className="mx-auto mt-2 max-w-xl text-sm text-fd-muted-foreground">
          {children}
        </p>
      ) : null}
    </div>
  );
}

export function PathGrid({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {children}
    </div>
  );
}

export function Path({
  icon,
  title,
  href,
  bring,
  featured,
  children,
}: {
  icon: string;
  title: string;
  href: string;
  bring: string;
  featured?: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`group flex flex-col rounded-2xl border p-5 transition-colors hover:border-fd-primary/50 hover:bg-fd-accent/40 ${
        featured
          ? "border-fd-primary/40 bg-fd-primary/5"
          : "border-fd-border bg-fd-card"
      }`}
    >
      <span className="mb-4 flex items-center justify-between">
        <span className="flex size-11 items-center justify-center rounded-xl bg-fd-primary/10 text-fd-primary">
          <Icon name={icon} className="size-6" />
        </span>
        {featured ? (
          <span className="rounded-full bg-fd-primary px-2 py-0.5 text-[11px] font-semibold text-fd-primary-foreground">
            Fastest
          </span>
        ) : null}
      </span>
      <span className="text-base font-semibold text-fd-foreground">
        {title}
      </span>
      <span className="mt-1.5 flex-1 text-sm leading-relaxed text-fd-muted-foreground">
        {children}
      </span>
      <span className="mt-4 border-t border-fd-border pt-3 text-xs text-fd-muted-foreground">
        You bring: <span className="text-fd-foreground">{bring}</span>
      </span>
      <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-fd-primary">
        Get started
        <Icon
          name="arrow"
          className="size-3.5 transition-transform group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}

export function Flow({ children }: { children: ReactNode }) {
  return <ol className="not-prose grid gap-4 md:grid-cols-3">{children}</ol>;
}

export function FlowStep({
  n,
  icon,
  title,
  children,
}: {
  n: number;
  icon: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <li className="relative rounded-2xl border border-fd-border bg-fd-card p-5">
      <div className="mb-3 flex items-center gap-3">
        <span className="flex size-8 items-center justify-center rounded-full bg-fd-primary text-sm font-bold text-fd-primary-foreground">
          {n}
        </span>
        <Icon name={icon} className="size-5 text-fd-muted-foreground" />
      </div>
      <p className="text-base font-semibold text-fd-foreground">{title}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-fd-muted-foreground">
        {children}
      </p>
    </li>
  );
}

export function FeatureGrid({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose grid gap-x-6 gap-y-5 rounded-2xl border border-fd-border bg-fd-card p-6 sm:grid-cols-2 lg:grid-cols-3">
      {children}
    </div>
  );
}

export function Feature({
  icon,
  title,
  children,
}: {
  icon: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-fd-primary/10 text-fd-primary">
        <Icon name={icon} className="size-4" />
      </span>
      <div>
        <p className="text-sm font-semibold text-fd-foreground">{title}</p>
        <p className="mt-0.5 text-sm leading-relaxed text-fd-muted-foreground">
          {children}
        </p>
      </div>
    </div>
  );
}

const AGENTS = [
  { slug: "claude-code", label: "Claude Code" },
  { slug: "codex", label: "Codex" },
  { slug: "cursor", label: "Cursor" },
  { slug: "antigravity", label: "Antigravity" },
  { slug: "mcp", label: "Any MCP client" },
];

export function AgentPanel({ children }: { children: ReactNode }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(PLUGIN_INSTALL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="not-prose rounded-2xl border border-fd-primary/25 bg-fd-primary/5 p-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
        <div className="flex-1">
          <p className="text-lg font-semibold text-fd-foreground">
            Works with your AI agent
          </p>
          <div className="mt-1.5 text-sm leading-relaxed text-fd-muted-foreground [&_a]:font-medium [&_a]:text-fd-primary [&_a]:underline [&_a]:underline-offset-2">
            {children}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {AGENTS.map((a) => (
              <span
                key={a.slug}
                className="inline-flex items-center gap-1.5 rounded-full border border-fd-border bg-fd-background px-2.5 py-1 text-xs text-fd-foreground"
              >
                <BrandIcon name={a.slug} size={12} />
                {a.label}
              </span>
            ))}
          </div>
        </div>
        <div className="lg:w-[46%]">
          <p className="mb-2 text-xs font-medium text-fd-muted-foreground">
            Claude Code
          </p>
          <div className="flex items-start justify-between gap-3 rounded-xl border border-fd-border bg-fd-card p-3">
            <code className="flex flex-col font-mono text-xs leading-relaxed text-fd-foreground">
              {PLUGIN_STEPS.map((step) => (
                <span key={step}>
                  <span className="font-bold text-fd-primary">$ </span>
                  {step}
                </span>
              ))}
            </code>
            <button
              type="button"
              onClick={copy}
              aria-label="Copy install command"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-fd-border bg-fd-muted px-2.5 py-1.5 text-xs font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
            >
              <Icon name={copied ? "check" : "copy"} className="size-3.5" />
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <Link
            href="/docs/launchpad/ai/install-plugin"
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-fd-primary"
          >
            Other agents and the MCP server
            <Icon name="arrow" className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
