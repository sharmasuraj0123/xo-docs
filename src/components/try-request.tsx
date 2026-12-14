"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { CopyButton } from "./copy-button";

type ReadRequest = {
  name: string;
  about: string;
  path: string;
  field?: { name: string; initial: string; help: string };
};

// Requests that only read. Anything that runs an agent, changes files or
// touches secrets stays out of this list.
const REQUESTS: ReadRequest[] = [
  {
    name: "Check that Space answers",
    about: "Returns a short status message.",
    path: "/",
  },
  {
    name: "List projects",
    about: "Returns every project in your Space, newest first.",
    path: "/api/xo-projects",
  },
  {
    name: "List sessions",
    about: "Returns the sessions of your Space's own agent.",
    path: "/api/sessions",
    field: {
      name: "limit",
      initial: "20",
      help: "How many to return. The default is 50.",
    },
  },
  {
    name: "Search sessions",
    about: "Finds sessions by title.",
    path: "/api/sessions/search",
    field: { name: "q", initial: "", help: "The text to look for in titles." },
  },
  {
    name: "Read messages",
    about: "Returns the messages of one session.",
    path: "/api/messages/{session_id}",
    field: {
      name: "session_id",
      initial: "",
      help: "Copy an ID from List sessions.",
    },
  },
  {
    name: "Find the projects folder",
    about: "Returns the folders your Space uses, and its own agent.",
    path: "/api/config/workspace",
  },
  {
    name: "Read inbox items",
    about: "Returns inbox items.",
    path: "/api/inbox",
    field: {
      name: "status",
      initial: "open",
      help: "Use open, done or all.",
    },
  },
];

type Result =
  | { state: "idle" | "loading" | "blocked" }
  | { state: "done"; title: string; body: string };

function requestUrl(address: string, request: ReadRequest, value: string) {
  const base = address.trim().replace(/\/+$/, "");
  if (!request.field) return base + request.path;
  const encoded = encodeURIComponent(value.trim());
  const slot = `{${request.field.name}}`;
  return request.path.includes(slot)
    ? base + request.path.replace(slot, encoded || slot)
    : `${base}${request.path}?${request.field.name}=${encoded}`;
}

const inputClass =
  "h-12 w-full rounded-lg border border-fd-border bg-fd-card px-3.5 font-mono text-sm text-fd-foreground outline-none focus-visible:ring-2 focus-visible:ring-fd-ring";

/** Sends a read-only request from the reader's browser to their own Space. */
export function TryRequest() {
  const [address, setAddress] = useState("http://localhost:5002");
  const [index, setIndex] = useState(0);
  const [values, setValues] = useState<Record<number, string>>({});
  const [result, setResult] = useState<Result>({ state: "idle" });

  const request = REQUESTS[index];
  const value = values[index] ?? request.field?.initial ?? "";
  const url = requestUrl(address, request, value);
  const missingValue = url.includes("{");

  const send = async () => {
    setResult({ state: "loading" });
    try {
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      const text = await res.text();
      let body = text;
      try {
        body = JSON.stringify(JSON.parse(text), null, 2);
      } catch {
        // Not JSON: show it as it came.
      }
      setResult({
        state: "done",
        title: `${res.status} ${res.statusText}`.trim(),
        body: body || "(empty)",
      });
    } catch {
      // The browser hides why: not running, wrong address, or not allowed.
      setResult({ state: "blocked" });
    }
  };

  return (
    <div className="not-prose my-6 flex flex-col gap-6">
      <div className="max-w-md">
        <label
          htmlFor="space-address"
          className="mb-2 block text-sm font-medium"
        >
          Address of your Space
        </label>
        <input
          id="space-address"
          type="url"
          value={address}
          onChange={(e) => {
            setAddress(e.target.value);
            setResult({ state: "idle" });
          }}
          className={inputClass}
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-fd-border lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
        <ul className="border-b border-fd-border lg:border-e lg:border-b-0">
          {REQUESTS.map((r, i) => (
            <li
              key={r.path}
              className="border-b border-fd-border last:border-b-0 lg:last:border-b"
            >
              <button
                type="button"
                aria-pressed={i === index}
                onClick={() => {
                  setIndex(i);
                  setResult({ state: "idle" });
                }}
                className={cn(
                  "flex min-h-15 w-full flex-col justify-center px-4 py-2.5 text-start transition-colors -outline-offset-2",
                  i === index ? "bg-fd-accent" : "hover:bg-fd-muted",
                )}
              >
                <span className="text-[0.9375rem] font-medium">{r.name}</span>
                <code className="font-mono text-[0.8125rem] text-fd-muted-foreground [overflow-wrap:anywhere]">
                  {r.path}
                </code>
              </button>
            </li>
          ))}
        </ul>

        <section
          aria-label={request.name}
          className="flex min-w-0 flex-col gap-5 p-5 lg:p-7"
        >
          <div>
            <h2 className="text-xl font-semibold">{request.name}</h2>
            <p className="mt-1 text-fd-muted-foreground">{request.about}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg bg-fd-muted px-3.5 py-2.5">
            <span className="rounded-md border border-fd-border bg-fd-background px-2 py-0.5 font-mono text-xs font-semibold">
              GET
            </span>
            <code className="min-w-0 flex-1 font-mono text-sm [overflow-wrap:anywhere]">
              {url}
            </code>
          </div>
          {request.field ? (
            <div>
              <label
                htmlFor="request-field"
                className="mb-2 block font-mono text-sm font-medium"
              >
                {request.field.name}
              </label>
              <input
                id="request-field"
                value={value}
                onChange={(e) => {
                  setValues({ ...values, [index]: e.target.value });
                  setResult({ state: "idle" });
                }}
                aria-describedby="request-field-help"
                className={inputClass}
              />
              <p
                id="request-field-help"
                className="mt-2 text-sm text-fd-muted-foreground"
              >
                {request.field.help}
              </p>
            </div>
          ) : null}
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              disabled={missingValue || result.state === "loading"}
              onClick={send}
              className="inline-flex h-10 items-center rounded-lg bg-fd-primary px-5 text-sm font-semibold text-fd-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {result.state === "loading" ? "Sending…" : "Send request"}
            </button>
            <CopyButton text={`curl '${url}'`} label="request as curl">
              Copy as curl
            </CopyButton>
          </div>
          <div aria-live="polite">
            {result.state === "done" ? (
              <div className="overflow-hidden rounded-xl border border-fd-border bg-fd-muted">
                <p className="border-b border-fd-border px-4 py-2.5 text-sm font-semibold">
                  {result.title}
                </p>
                <pre className="max-h-96 overflow-auto p-4 font-mono text-[0.8125rem] leading-relaxed">
                  {result.body}
                </pre>
              </div>
            ) : result.state === "blocked" ? (
              <div className="rounded-xl border border-fd-border bg-fd-muted p-4 text-sm leading-relaxed">
                <p className="font-semibold">
                  This page could not reach your Space.
                </p>
                <p className="mt-1 text-fd-muted-foreground">
                  Check that Space is running at that address, and that you
                  allowed this page. You can also copy the request and run it in
                  a terminal.
                </p>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-fd-border p-8 text-center text-sm text-fd-muted-foreground">
                The response appears here.
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
