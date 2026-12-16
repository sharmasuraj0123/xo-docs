"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AGENTS, type Agent, type Field } from "@/lib/connect-agents";
import { BrandIcon } from "./brand-icon";
import { VideoEmbed } from "./video-embed";

// "Connect your agent", kept short: one action and one line per agent,
// anything else under "Other ways". Used on the Launchpad overview (as a
// modal) and on Use with AI agents (as a panel). The agents themselves are
// in src/lib/connect-agents.ts.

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
      {label ? (
        <p className="mb-1.5 text-xs font-medium text-fd-muted-foreground">
          {label}
        </p>
      ) : null}
      <div className="flex items-start gap-2 rounded-xl border border-fd-border bg-fd-background p-2.5 pl-3.5">
        <code
          className={`min-w-0 flex-1 overflow-x-auto font-mono text-[12.5px] leading-relaxed text-fd-foreground ${block ? "whitespace-pre" : "whitespace-pre-wrap break-words"}`}
        >
          {/* Commands joined with && wrap onto their own lines; Copy keeps one line. */}
          {block ? value : value.replaceAll(" && ", " &&\n")}
        </code>
        <button
          type="button"
          onClick={copy}
          aria-label={label ? `Copy: ${label}` : "Copy"}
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

const STORAGE_KEY = "xo-docs-agent";

/** The chosen agent, remembered for the next visit. */
function useChosenAgent() {
  const [active, setActive] = useState(AGENTS[0].id);
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && AGENTS.some((a) => a.id === saved)) setActive(saved);
  }, []);
  const choose = (id: string) => {
    setActive(id);
    window.localStorage.setItem(STORAGE_KEY, id);
  };
  return [active, choose] as const;
}

const tabClass = (on: boolean) =>
  `inline-flex shrink-0 items-center gap-2 rounded-lg border px-3 py-1.5 text-sm transition-colors ${
    on
      ? "border-fd-primary/40 bg-fd-primary/10 font-semibold text-fd-foreground"
      : "border-transparent text-fd-muted-foreground hover:bg-fd-muted hover:text-fd-foreground"
  }`;

/** The "More" tab: the less common agents in a small menu. */
function MoreTab({
  active,
  choose,
}: {
  active: Agent;
  choose: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const on = Boolean(active.more);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        role="tab"
        aria-selected={on}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={tabClass(on)}
      >
        {on ? (
          <span className="text-fd-primary">
            <Logo logo={active.logo} size={15} />
          </span>
        ) : null}
        {on ? active.name : "More"}
        <span
          className={`icon-[ph--caret-down-bold] size-3 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      {open ? (
        <div
          role="menu"
          className="absolute top-full right-0 z-10 mt-1.5 w-52 rounded-xl border border-fd-border bg-fd-popover p-1.5 shadow-xl"
        >
          {AGENTS.filter((a) => a.more).map((a) => (
            <button
              key={a.id}
              type="button"
              role="menuitem"
              onClick={() => {
                choose(a.id);
                setOpen(false);
              }}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-fd-foreground hover:bg-fd-muted"
            >
              <Logo logo={a.logo} size={15} />
              {a.name}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Steps from..to of an agent, numbered from from + 1. */
function StepList({
  steps,
  from,
  to,
}: {
  steps?: string[];
  from: number;
  to: number;
}) {
  if (!steps || to <= from) return null;
  return (
    <ol className="space-y-1.5">
      {steps.slice(from, to).map((s, i) => (
        <li key={s} className="flex gap-2.5 text-sm text-fd-foreground">
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-fd-primary/15 font-mono text-[11px] font-semibold text-fd-primary">
            {from + i + 1}
          </span>
          {s}
        </li>
      ))}
    </ol>
  );
}

/** The agent tabs and the chosen agent's one action. */
function AgentPicker({
  videos,
  otherOpen,
}: {
  videos?: boolean;
  /** Show "Other ways" open, as on the full guide page. */
  otherOpen?: boolean;
}) {
  const [activeId, choose] = useChosenAgent();
  const agent = AGENTS.find((a) => a.id === activeId) ?? AGENTS[0];
  const stepCount = agent.steps?.length ?? 0;
  const split = agent.fieldAfterStep ?? stepCount;

  return (
    <>
      <div
        role="tablist"
        aria-label="Agents"
        className="flex flex-wrap gap-1.5 border-b border-fd-border px-4 py-3"
      >
        {AGENTS.filter((a) => !a.more).map((a) => {
          const on = a.id === agent.id;
          return (
            <button
              key={a.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => choose(a.id)}
              className={tabClass(on)}
            >
              <span className={on ? "text-fd-primary" : ""}>
                <Logo logo={a.logo} size={15} />
              </span>
              {a.name}
            </button>
          );
        })}
        <MoreTab active={agent} choose={choose} />
      </div>

      <div role="tabpanel" key={agent.id} className="lp-tab-in space-y-3.5 p-5">
        <StepList steps={agent.steps} from={0} to={split} />
        {agent.link ? (
          <a
            href={agent.link.href}
            className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-4 py-2 text-sm font-semibold text-fd-primary-foreground transition-opacity hover:opacity-90"
          >
            <Logo logo={agent.logo} size={14} />
            {agent.link.label}
          </a>
        ) : null}
        {agent.field ? <CopyField {...agent.field} /> : null}
        <StepList steps={agent.steps} from={split} to={stepCount} />
        <p className="flex gap-2 text-sm text-fd-muted-foreground">
          <span
            className="icon-[ph--sign-in-bold] mt-0.5 size-4 shrink-0 text-fd-primary"
            aria-hidden="true"
          />
          {agent.hint}
        </p>
        {agent.other ? (
          <details open={otherOpen} className="group">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 text-sm font-medium text-fd-muted-foreground hover:text-fd-foreground">
              <span
                className="icon-[ph--caret-right-bold] size-3 transition-transform group-open:rotate-90"
                aria-hidden="true"
              />
              Other ways
            </summary>
            <div className="mt-3 space-y-3">
              {agent.other.map((o) =>
                typeof o === "string" ? (
                  <p key={o} className="text-sm text-fd-muted-foreground">
                    {o}
                  </p>
                ) : (
                  <CopyField key={o.value} {...o} />
                ),
              )}
            </div>
          </details>
        ) : null}
        {videos && agent.video ? (
          <VideoEmbed src={agent.video.src} title={agent.video.title} />
        ) : null}
      </div>
    </>
  );
}

/** Connect your agent, as a panel in the page. */
export function ConnectAgent({
  id,
  videos = false,
}: {
  /** The element id, so a link can point at it. */
  id?: string;
  /** Show the walkthrough video, and "Other ways" open: the full guide. */
  videos?: boolean;
}) {
  return (
    <section
      id={id}
      className="not-prose scroll-mt-24 overflow-hidden rounded-2xl border border-fd-border bg-fd-card"
    >
      <p className="border-b border-fd-border px-5 py-3.5 text-base font-semibold text-fd-foreground">
        Connect your agent
      </p>
      <AgentPicker videos={videos} otherOpen={videos} />
    </section>
  );
}

/** Connect your agent, as a modal over the page. */
export function ConnectAgentModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const titleId = useId();
  const card = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Esc closes; the page behind doesn't scroll; focus moves into the card
  // and back to the button that opened it.
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && card.current) {
        const items = card.current.querySelectorAll<HTMLElement>(
          'button, a[href], summary, [tabindex]:not([tabindex="-1"])',
        );
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    closeButton.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Close"
        tabIndex={-1}
        onClick={onClose}
        className="lp-fade-in absolute inset-0 cursor-default bg-black/55 backdrop-blur-sm"
      />
      <div
        ref={card}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="lp-pop-in relative flex max-h-[92vh] w-full max-w-[680px] flex-col overflow-hidden rounded-t-3xl border border-fd-border bg-fd-card shadow-2xl shadow-black/40 sm:rounded-3xl"
      >
        <div className="relative flex items-center justify-between border-b border-fd-border px-5 py-4">
          <div className="pointer-events-none absolute inset-x-0 -top-24 h-40 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-fd-primary)_20%,transparent),transparent)]" />
          <h2
            id={titleId}
            className="relative flex items-center gap-2.5 text-lg font-semibold tracking-tight text-fd-foreground"
          >
            <span className="flex size-8 items-center justify-center rounded-xl bg-fd-primary/15 text-fd-primary">
              <span
                className="icon-[ph--plug-fill] size-4"
                aria-hidden="true"
              />
            </span>
            Connect your AI agent
          </h2>
          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="relative inline-flex size-8 items-center justify-center rounded-lg text-fd-muted-foreground transition-colors hover:bg-fd-muted hover:text-fd-foreground"
          >
            <span className="icon-[ph--x-bold] size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto">
          <AgentPicker />
        </div>

        <div className="flex justify-end border-t border-fd-border px-5 py-3">
          <a
            href="/docs/launchpad/ai#connect-your-agent"
            className="inline-flex items-center gap-1 text-sm font-medium text-fd-primary hover:underline"
          >
            Full guide
            <span
              className="icon-[ph--arrow-right-bold] size-3"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}
