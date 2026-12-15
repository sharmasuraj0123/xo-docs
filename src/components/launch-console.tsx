"use client";
import { useEffect, useRef, useState } from "react";
import "./launchpad-home.css";

// Preview D: a mission-control console that replays one deploy, and a rollback,
// plus the sections under it.

const URL_HOST = "orders-api-xo-k3j9d2a.apps.hello-xo.nl";

const ICONS: Record<string, string> = {
  robot: "icon-[ph--robot-fill]",
  github: "icon-[ph--github-logo-fill]",
  docker: "icon-[lineicons--docker]",
  template: "icon-[ph--squares-four-fill]",
  check: "icon-[ph--check-circle-fill]",
  lock: "icon-[ph--lock-key-fill]",
  arrow: "icon-[ph--arrow-right-bold]",
  rocket: "icon-[ph--rocket-fill]",
};

function Icon({ name, className }: { name: string; className?: string }) {
  return (
    <span
      className={`${ICONS[name] ?? "icon-[ph--circle-fill]"} ${className ?? ""}`}
      aria-hidden="true"
    />
  );
}

/* ───────────────────────── the console ───────────────────────── */

type Stage = { label: string; detail: string; countdown: string };

const STAGES: Stage[] = [
  {
    label: "Plan approved",
    detail: "orders-api · Small · port 3000",
    countdown: "T-5",
  },
  { label: "Image built", detail: "linux/amd64", countdown: "T-4" },
  { label: "Image pushed", detail: "registry.xo.builders", countdown: "T-3" },
  { label: "Release r14 rolling out", detail: "Deploying", countdown: "T-2" },
  {
    label: "Health check passed",
    detail: "GET /health → 200",
    countdown: "T-1",
  },
  { label: "Live", detail: URL_HOST, countdown: "LIFTOFF" },
];

type Who = "you" | "agent" | "docker" | "launchpad" | "live";
type Log = { who: Who; text: string };
type Stamped = Log & { t: number };

const DEPLOY_LOGS: Log[][] = [
  [
    { who: "you", text: "Deploy this app to Launchpad." },
    {
      who: "agent",
      text: "plan: orders-api · Small (1 CPU, 2 GB) · port 3000 · you said yes",
    },
  ],
  [
    {
      who: "docker",
      text: "build --platform linux/amd64 -t orders-api:latest .",
    },
    { who: "docker", text: "✓ built" },
  ],
  [
    {
      who: "docker",
      text: "push registry.xo.builders/orders-api-xo-k3j9d2a/app:latest",
    },
    { who: "docker", text: "✓ pushed · sha256:9f2c…e41" },
  ],
  [{ who: "launchpad", text: "release r14 · Deploying" }],
  [{ who: "launchpad", text: "GET /health → 200 OK · sending traffic" }],
  [{ who: "live", text: `https://${URL_HOST}` }],
];

const ROLLBACK_LOGS: Log[][] = [
  [
    { who: "you", text: "The last release is broken. Roll it back." },
    { who: "agent", text: "roll back orders-api to r13? · you said yes" },
  ],
  [{ who: "launchpad", text: "rolling back to r13's image · Deploying" }],
  [{ who: "launchpad", text: "GET /health → 200 OK · sending traffic" }],
  [
    {
      who: "live",
      text: "r13 is back · only the image changed, not data or settings",
    },
  ],
];

type Phase =
  | { kind: "idle" }
  | { kind: "deploy"; step: number }
  | { kind: "live" }
  | { kind: "rollback"; step: number }
  | { kind: "restored" };

const STEP_MS = 1100;

const WHO_STYLE: Record<Who, string> = {
  you: "text-[var(--lc-accent)]",
  agent: "text-sky-700 dark:text-sky-300",
  docker: "text-[var(--lc-fg)]/45",
  launchpad: "text-amber-600 dark:text-amber-300",
  live: "text-[var(--lc-accent)]",
};

function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(m.matches);
    const on = () => setReduce(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return reduce;
}

const clock = (s: number) => `T+${String(s).padStart(2, "0")}s`;

export function LaunchConsole() {
  const [phase, setPhase] = useState<Phase>({ kind: "idle" });
  const [logs, setLogs] = useState<Stamped[]>([]);
  const logBox = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const started = useRef(0);
  const reduce = useReducedMotion();

  // Advance the deploy or the rollback one stage at a time.
  useEffect(() => {
    if (phase.kind !== "deploy" && phase.kind !== "rollback") return;
    const table = phase.kind === "deploy" ? DEPLOY_LOGS : ROLLBACK_LOGS;
    const t = Math.round((Date.now() - started.current) / 1000);
    setLogs((l) => [...l, ...table[phase.step].map((x) => ({ ...x, t }))]);
    const last = phase.step === table.length - 1;
    const timer = setTimeout(
      () => {
        if (last) {
          setPhase({ kind: phase.kind === "deploy" ? "live" : "restored" });
        } else {
          setPhase({ kind: phase.kind, step: phase.step + 1 });
        }
      },
      reduce ? 250 : STEP_MS,
    );
    return () => clearTimeout(timer);
  }, [phase, reduce]);

  useEffect(() => {
    const box = logBox.current;
    if (!box || logs.length === 0) return;
    box.scrollTo({
      top: box.scrollHeight,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [logs, reduce]);

  // Bring the whole console into view, so the telemetry isn't hidden on short screens.
  const center = () =>
    root.current?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "center",
    });

  const launch = () => {
    center();
    started.current = Date.now();
    setLogs([]);
    setPhase({ kind: "deploy", step: 0 });
  };
  const rollback = () => {
    center();
    setPhase({ kind: "rollback", step: 0 });
  };

  const doneUpTo =
    phase.kind === "deploy"
      ? phase.step - 1
      : phase.kind === "idle"
        ? -1
        : STAGES.length - 1;
  const running = phase.kind === "deploy" ? phase.step : -1;

  const airborne =
    phase.kind === "live" ||
    phase.kind === "restored" ||
    (phase.kind === "deploy" && phase.step >= 5);
  const dipping = phase.kind === "rollback" && phase.step < 3;
  const flame =
    (phase.kind === "deploy" && phase.step >= 3) ||
    phase.kind === "rollback" ||
    airborne;

  const status =
    phase.kind === "idle"
      ? { text: "READY", cls: "bg-[var(--lc-fg)]/10 text-[var(--lc-fg)]/70" }
      : phase.kind === "deploy"
        ? {
            text: "DEPLOYING",
            cls: "bg-amber-400/15 text-amber-600 dark:text-amber-300",
          }
        : phase.kind === "rollback"
          ? {
              text: "ROLLING BACK",
              cls: "bg-sky-400/15 text-sky-700 dark:text-sky-300",
            }
          : {
              text: "● LIVE",
              cls: "bg-[var(--lc-accent)]/15 text-[var(--lc-accent)]",
            };

  const countdown =
    phase.kind === "deploy"
      ? STAGES[phase.step].countdown
      : phase.kind === "idle"
        ? "T-6"
        : phase.kind === "rollback"
          ? "RETURN"
          : "IN ORBIT";

  const release =
    phase.kind === "rollback" || phase.kind === "restored" ? "r13" : "r14";
  const rocketY = airborne ? -150 : dipping ? -70 : 0;
  const busy = phase.kind === "deploy" || phase.kind === "rollback";

  return (
    <div
      ref={root}
      className="lp-console not-prose overflow-hidden rounded-3xl border border-[var(--lc-fg)]/10 bg-[var(--lc-bg)] text-[var(--lc-fg)] shadow-2xl shadow-[var(--lc-accent)]/5"
    >
      {/* top bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--lc-fg)]/10 px-5 py-2.5 font-mono text-[11px]">
        <span className="tracking-[0.25em] text-[var(--lc-fg)]/45">
          MISSION CONTROL ·{" "}
          <span className="text-[var(--lc-fg)]">orders-api</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="text-[var(--lc-fg)]/40">release</span>
          <span className="rounded bg-[var(--lc-fg)]/10 px-1.5 py-0.5 text-[var(--lc-fg)]">
            {release}
          </span>
          <span className={`rounded px-2 py-0.5 font-semibold ${status.cls}`}>
            {status.text}
          </span>
        </span>
      </div>

      <div className="grid md:grid-cols-[270px_1fr]">
        {/* stages */}
        <ol className="flex h-[310px] flex-col justify-between overflow-hidden border-[var(--lc-fg)]/10 px-3 py-2.5 md:border-r">
          {STAGES.map((s, i) => {
            const done = i <= doneUpTo;
            const now = i === running;
            return (
              <li
                key={s.label}
                className={`flex gap-2.5 rounded-md px-2 py-1.5 leading-tight transition-colors ${now ? "bg-[var(--lc-fg)]/5" : ""}`}
              >
                <span
                  className={`mt-1 size-2 shrink-0 rounded-full ${
                    done
                      ? "bg-[var(--lc-accent)] shadow-[0_0_8px_var(--lc-accent)]"
                      : now
                        ? "lp-pulse bg-amber-300 shadow-[0_0_8px_#fcd34d]"
                        : "bg-[var(--lc-fg)]/15"
                  }`}
                />
                <span className="min-w-0">
                  <span
                    className={`block text-[13px] font-medium ${done || now ? "text-[var(--lc-fg)]" : "text-[var(--lc-fg)]/40"}`}
                  >
                    {s.label}
                  </span>
                  <span className="mt-0.5 block truncate font-mono text-[10px] leading-tight text-[var(--lc-fg)]/35">
                    {s.detail}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>

        {/* launch pad */}
        <div className="lp-stars relative h-[310px] overflow-hidden">
          <div className="absolute top-4 left-5 font-mono">
            <p className="text-[9px] tracking-[0.3em] text-[var(--lc-fg)]/40">
              COUNTDOWN
            </p>
            <p className="text-3xl font-bold tracking-tight text-[var(--lc-fg)]">
              {countdown}
            </p>
          </div>
          <div className="absolute top-4 right-5 text-right font-mono">
            <p className="text-[9px] tracking-[0.3em] text-[var(--lc-fg)]/40">
              URL
            </p>
            <p
              className={`text-[11px] transition-opacity duration-700 ${airborne ? "text-[var(--lc-accent)] opacity-100" : "opacity-0"}`}
            >
              {URL_HOST}
            </p>
          </div>

          {/* tower and pad */}
          <div className="absolute bottom-9 left-1/2 h-48 w-4 -translate-x-[96px] border-x border-[var(--lc-fg)]/15 bg-[repeating-linear-gradient(45deg,transparent_0_6px,rgba(127,127,127,0.25)_6px_7px)]" />
          <div className="absolute right-0 bottom-0 left-0 h-9 border-t border-[var(--lc-fg)]/10 bg-gradient-to-b from-[var(--lc-fg)]/5 to-transparent" />
          <div className="absolute bottom-9 left-1/2 h-2 w-52 -translate-x-1/2 rounded bg-[var(--lc-fg)]/20" />

          {/* rocket */}
          <div
            className="absolute bottom-[42px] left-1/2"
            style={{
              transform: `translate(-50%, ${rocketY}px)`,
              transition: reduce
                ? "none"
                : "transform 1.4s cubic-bezier(0.6, 0, 0.3, 1)",
            }}
          >
            <Icon
              name="rocket"
              className="block size-16 text-[var(--lc-fg)] drop-shadow-[0_0_20px_color-mix(in_oklab,var(--lc-accent)_35%,transparent)]"
            />
            <span
              className={`absolute top-full left-1/2 -mt-1.5 h-11 w-4 -translate-x-1/2 rounded-b-full bg-gradient-to-b from-amber-200 via-orange-400 to-transparent transition-opacity duration-300 ${flame ? "lp-flame opacity-100" : "opacity-0"}`}
            />
          </div>

          {/* controls */}
          <div className="absolute right-4 bottom-3 flex items-center gap-2">
            {phase.kind === "idle" ? (
              <button
                type="button"
                onClick={launch}
                className="lp-glow rounded-md border border-[var(--lc-accent)]/60 bg-[var(--lc-accent)]/10 px-4 py-1.5 font-mono text-xs font-semibold tracking-[0.2em] text-[var(--lc-accent)] transition-colors hover:bg-[var(--lc-accent)] hover:text-[var(--lc-on-accent)]"
              >
                LAUNCH
              </button>
            ) : null}
            {phase.kind === "live" ? (
              <button
                type="button"
                onClick={rollback}
                className="rounded-lg border border-sky-600/40 dark:border-sky-300/40 bg-[var(--lc-sunk)] px-3.5 py-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300 backdrop-blur hover:bg-sky-500/10"
              >
                Roll back to r13
              </button>
            ) : null}
            {phase.kind === "live" || phase.kind === "restored" ? (
              <button
                type="button"
                onClick={launch}
                className="rounded-lg border border-[var(--lc-fg)]/15 bg-[var(--lc-sunk)] px-3.5 py-1.5 text-xs text-[var(--lc-fg)]/80 backdrop-blur hover:bg-[var(--lc-fg)]/5"
              >
                Launch again
              </button>
            ) : null}
            {busy ? (
              <span className="font-mono text-[11px] text-[var(--lc-fg)]/50">
                {phase.kind === "deploy" ? "deploying…" : "rolling back…"}
              </span>
            ) : null}
          </div>
        </div>
      </div>

      {/* telemetry */}
      <div className="border-t border-[var(--lc-fg)]/10 bg-[var(--lc-sunk)]">
        <div className="flex items-center justify-between px-5 pt-2.5 font-mono text-[9px] tracking-[0.25em] text-[var(--lc-fg)]/40">
          <span className="flex items-center gap-1.5">
            <span
              className={`size-1.5 rounded-full ${busy ? "lp-pulse bg-amber-300" : logs.length ? "bg-[var(--lc-accent)]" : "bg-[var(--lc-fg)]/25"}`}
            />
            TELEMETRY
          </span>
          <span className="normal-case tracking-normal">
            A replay of what your agent does. Nothing is deployed.
          </span>
        </div>
        <div
          ref={logBox}
          className="lp-scroll h-[104px] overflow-y-auto px-5 pt-2 pb-3 font-mono text-[12px] leading-[1.7]"
          aria-live="polite"
        >
          {logs.length === 0 ? (
            <p className="text-[var(--lc-fg)]/30">
              <span className="lp-caret mr-2 inline-block h-3 w-1.5 translate-y-0.5 bg-[var(--lc-accent)]" />
              waiting for launch
            </p>
          ) : null}
          {logs.map((l, i) => (
            <p
              // biome-ignore lint/suspicious/noArrayIndexKey: an append-only log
              key={i}
              className="lp-log-line flex gap-3"
            >
              <span className="w-12 shrink-0 text-[var(--lc-fg)]/25">
                {clock(l.t)}
              </span>
              <span className={`w-20 shrink-0 ${WHO_STYLE[l.who]}`}>
                {l.who === "live" ? "● live" : l.who}
              </span>
              <span
                className={`min-w-0 truncate ${l.who === "live" ? "text-[var(--lc-accent)]" : "text-[var(--lc-fg)]/80"}`}
              >
                {l.who === "you" ? `> ${l.text}` : l.text}
              </span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
