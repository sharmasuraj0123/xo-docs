"use client";

import { useAISearchContext } from "@/components/ai/search";

const APP_URL = "https://app.xo.builders/?ref=docs.quirq.ai";

/** Nav bar button that opens the Ask AI panel. Needs an AISearch parent. */
export function AskAIButton() {
  const { open, setOpen } = useAISearchContext();
  return (
    <button
      type="button"
      aria-expanded={open}
      onClick={() => setOpen(!open)}
      className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-fd-border px-3 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-muted"
    >
      <span className="icon-[ph--chat-circle] size-4" aria-hidden="true" />
      Ask AI
    </button>
  );
}

export function OpenXOLink() {
  return (
    <a
      href={APP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-9 items-center whitespace-nowrap rounded-lg bg-fd-primary px-3.5 text-sm font-semibold text-fd-primary-foreground transition-opacity hover:opacity-90"
    >
      Open XO
    </a>
  );
}
