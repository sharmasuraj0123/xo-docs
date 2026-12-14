"use client";

import { useEffect, useRef, useState } from "react";
import { useAISearchContext } from "@/components/ai/search";
import { BrandIcon } from "@/components/brand-icon";
import { cn } from "@/lib/cn";

const APP_URL = "https://app.xo.builders/?ref=docs.quirq.ai";
/** Hide the bar near the page end so the docs footer / social links stay reachable. */
const HIDE_NEAR_BOTTOM_PX = 160;
/** Matches bar content + vertical padding; reserved so content can scroll clear of the bar. */
const BAR_HEIGHT_PX = 60;

/**
 * The question handed to the reader's own AI: the whole docs (llms-full.txt)
 * and the page they're on, as Markdown where the site serves it.
 */
function askPrompt() {
  const { origin, pathname, href } = window.location;
  const page = pathname.startsWith("/docs") ? `${origin}${pathname}.mdx` : href;
  return `Read the XO docs at ${origin}/llms-full.txt and this page: ${page}. Then help me with my question about XO: `;
}

/**
 * Fixed bottom bar: Ask AI (in the reader's own AI, or here) + Open Swarm.
 * Client-only (scroll / AI context). Always available after mount; hides near
 * the document bottom so the site footer and social links are not covered.
 * Reserves bottom padding while shown.
 */
export function StartFreeBar() {
  const [awayFromFooter, setAwayFromFooter] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { open, setOpen } = useAISearchContext();

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const nearBottom =
        window.scrollY + window.innerHeight >=
        doc.scrollHeight - HIDE_NEAR_BOTTOM_PX;
      setAwayFromFooter(!nearBottom);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Close the Ask menu on a click outside it, or on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Slide away near the footer; hide entirely when the AI panel is open.
  // Padding stays reserved whenever the AI panel is closed so show/hide near
  // the footer does not change scrollHeight (avoids flicker).
  const showBar = awayFromFooter && !open;
  useEffect(() => {
    const root = document.documentElement;
    if (!open) {
      root.style.setProperty("--docs-bottom-bar-height", `${BAR_HEIGHT_PX}px`);
      root.style.paddingBottom = `${BAR_HEIGHT_PX}px`;
    } else {
      root.style.removeProperty("--docs-bottom-bar-height");
      root.style.paddingBottom = "";
    }
    return () => {
      root.style.removeProperty("--docs-bottom-bar-height");
      root.style.paddingBottom = "";
    };
  }, [open]);

  useEffect(() => {
    if (!showBar) setMenuOpen(false);
  }, [showBar]);

  const openIn = (base: string) => {
    window.open(
      `${base}${encodeURIComponent(askPrompt())}`,
      "_blank",
      "noopener,noreferrer",
    );
    setMenuOpen(false);
  };
  const copyPrompt = async () => {
    await navigator.clipboard.writeText(askPrompt());
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      setMenuOpen(false);
    }, 1200);
  };

  const item =
    "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-fd-foreground transition-colors hover:bg-fd-muted";

  return (
    <section
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-fd-border bg-fd-background/95 px-4 py-2.5 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] backdrop-blur-md transition-transform duration-300 dark:shadow-[0_-4px_24px_rgba(0,0,0,0.35)]",
        showBar ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
      aria-label="Quick actions"
      aria-hidden={!showBar}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-end gap-2.5">
        <div ref={menuRef} className="relative">
          {menuOpen ? (
            <div
              role="menu"
              aria-label="Ask AI"
              className="absolute right-0 bottom-full mb-2 w-64 rounded-xl border border-fd-border bg-fd-popover p-1.5 shadow-xl"
            >
              <p className="px-3 pt-1.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-fd-muted-foreground">
                Ask your own AI about XO
              </p>
              <button
                type="button"
                role="menuitem"
                className={item}
                onClick={() => openIn("https://chatgpt.com/?q=")}
              >
                <BrandIcon name="openai" size={16} />
                Ask ChatGPT
              </button>
              <button
                type="button"
                role="menuitem"
                className={item}
                onClick={() => openIn("https://claude.ai/new?q=")}
              >
                <BrandIcon name="anthropic" size={16} />
                Ask Claude
              </button>
              <button
                type="button"
                role="menuitem"
                className={item}
                onClick={copyPrompt}
              >
                <span
                  className={`${copied ? "icon-[ph--check-bold] text-fd-primary" : "icon-[ph--copy-bold]"} size-4`}
                  aria-hidden="true"
                />
                {copied ? "Copied" : "Copy for any AI"}
              </button>
              <div className="my-1 border-t border-fd-border" />
              <button
                type="button"
                role="menuitem"
                className={item}
                onClick={() => {
                  setMenuOpen(false);
                  setOpen(true);
                }}
              >
                <span
                  className="icon-[ph--chat-circle] size-4"
                  aria-hidden="true"
                />
                Ask here
              </button>
            </div>
          ) : null}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            className="inline-flex items-center gap-1.5 rounded-lg border border-fd-border bg-fd-background px-3 py-1.5 text-sm font-semibold text-fd-foreground transition-colors hover:bg-fd-muted"
            tabIndex={showBar ? 0 : -1}
          >
            <span
              className="icon-[ph--chat-circle] size-4"
              aria-hidden="true"
            />
            Ask AI
            <span
              className={`icon-[ph--caret-up-bold] size-3 transition-transform ${menuOpen ? "" : "rotate-180"}`}
              aria-hidden="true"
            />
          </button>
        </div>
        <a
          href={APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-lg bg-fd-primary px-4 py-1.5 text-sm font-semibold text-fd-primary-foreground transition-opacity hover:opacity-90"
          tabIndex={showBar ? 0 : -1}
        >
          Open Swarm
        </a>
      </div>
    </section>
  );
}
