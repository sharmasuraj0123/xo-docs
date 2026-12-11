import type { ReactNode } from "react";

// A small label for tables and text, such as a tool's kind on MCP tools.
const VARIANTS = {
  read: "border-fd-border bg-fd-muted text-fd-muted-foreground",
  change:
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  primary: "border-fd-primary/30 bg-fd-primary/10 text-fd-primary",
} as const;

export function Badge({
  variant = "read",
  children,
}: {
  variant?: keyof typeof VARIANTS;
  children: ReactNode;
}) {
  return (
    <span
      className={`not-prose inline-flex items-center whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-medium ${VARIANTS[variant]}`}
    >
      {children}
    </span>
  );
}
