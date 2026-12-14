"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

export function CopyButton({
  text,
  label,
  className,
  children,
}: {
  text: string;
  /** What is copied, for screen readers: "install command". */
  label: string;
  className?: string;
  children?: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={children ? undefined : `Copy ${label}`}
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      className={cn(
        "inline-flex h-10 min-w-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-fd-border bg-fd-background text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-muted",
        children && "px-4",
        className,
      )}
    >
      <span
        className={cn(
          "size-4",
          copied ? "icon-[ph--check-bold] text-fd-primary" : "icon-[ph--copy]",
        )}
        aria-hidden="true"
      />
      {children ? (copied ? "Copied" : children) : null}
    </button>
  );
}
