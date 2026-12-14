import Link from "fumadocs-core/link";
import type { ReactNode } from "react";

// Small layout pieces for guides and the Space API reference. The text stays in
// the MDX (as children), so it is in each page's Markdown, search and llms.txt.

/** A row of short facts under a page's title. */
export function Facts({ children }: { children: ReactNode }) {
  return (
    <dl className="not-prose my-6 grid gap-x-8 gap-y-4 border-y border-fd-border py-5 sm:grid-cols-2 lg:grid-cols-3">
      {children}
    </dl>
  );
}

export function Fact({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <dt className="text-sm text-fd-muted-foreground">{label}</dt>
      <dd className="mt-1 font-medium text-fd-foreground">{children}</dd>
    </div>
  );
}

/** Explanation on the left, code beside it. Stacks on small screens. */
export function Split({ children }: { children: ReactNode }) {
  return (
    <div className="my-6 grid items-start gap-x-10 gap-y-4 xl:grid-cols-2 [&>*]:min-w-0 [&>*>:first-child]:mt-0">
      {children}
    </div>
  );
}

export function Endpoint({
  method,
  path,
}: {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
}) {
  return (
    <div className="not-prose my-4 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg bg-fd-muted px-3.5 py-2.5">
      <span className="rounded-md border border-fd-border bg-fd-background px-2 py-0.5 font-mono text-xs font-semibold text-fd-foreground">
        {method}
      </span>
      <code className="min-w-0 flex-1 font-mono text-sm text-fd-foreground [overflow-wrap:anywhere]">
        {path}
      </code>
    </div>
  );
}

/** The fields of a request. */
export function Fields({
  title = "What you send",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className="not-prose my-4">
      <p className="mb-2 text-sm font-semibold text-fd-foreground">{title}</p>
      <dl className="border-b border-fd-border">{children}</dl>
    </div>
  );
}

export function Field({
  name,
  required = false,
  children,
}: {
  name: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-x-5 gap-y-1 border-t border-fd-border py-3 sm:grid-cols-[9.5rem_1fr]">
      <dt>
        <code className="font-mono text-sm font-medium text-fd-foreground [overflow-wrap:anywhere]">
          {name}
        </code>
        <span className="ms-2 text-xs text-fd-muted-foreground sm:ms-0 sm:block">
          {required ? "Required" : "Optional"}
        </span>
      </dt>
      <dd className="text-sm leading-relaxed text-fd-muted-foreground [&_code]:font-mono [&_code]:text-[0.8125rem] [&_code]:text-fd-foreground">
        {children}
      </dd>
    </div>
  );
}

/** One card with a row per part of the docs. Each row opens that part. */
export function DocsList({ children }: { children: ReactNode }) {
  return (
    <ul className="not-prose my-5 divide-y divide-fd-border overflow-hidden rounded-xl border border-fd-border">
      {children}
    </ul>
  );
}

export function DocsRow({
  title,
  href,
  children,
}: {
  title: string;
  href: string;
  /** What the reader finds there, in one line. */
  children: ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-fd-muted"
      >
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-fd-foreground">
            {title}
          </span>
          <span className="block text-sm leading-relaxed text-fd-muted-foreground">
            {children}
          </span>
        </span>
        <span
          className="icon-[ph--arrow-right] size-5 shrink-0 text-fd-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-fd-primary"
          aria-hidden="true"
        />
      </Link>
    </li>
  );
}
