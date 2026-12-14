"use client";

import Link from "fumadocs-core/link";
import {
  createContext,
  type ReactNode,
  use,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/cn";

const AREAS = {
  install: { name: "Installing Space", about: "Messages in the terminal" },
  space: { name: "Using Space", about: "Messages in the Space page" },
  cloud: { name: "XO Cloud", about: "Spaces that XO runs" },
  launchpad: { name: "Launchpad", about: "Apps you deploy" },
} as const;

type Area = keyof typeof AREAS;

type Entry = {
  id: string;
  area: Area;
  title: string;
  where: string;
  text: string;
};

const Context = createContext<{
  add: (entry: Entry) => () => void;
  activeId: string | null;
  isListed: (id: string) => boolean;
  ready: boolean;
  toggle: (id: string) => void;
} | null>(null);

const useBrowserLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Pick where it happened, or search by message, and read the fix beside the
 * list. The entries are <Problem> children, so all of them are in the page's
 * HTML, Markdown and search index, whatever is showing.
 */
export function Troubleshooter({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [area, setArea] = useState<Area>("install");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const searchId = useId();

  const q = query.trim().toLowerCase();
  const listed = useMemo(
    () =>
      entries.filter((e) =>
        q
          ? e.text.includes(q) || q.includes(e.title.toLowerCase())
          : e.area === area,
      ),
    [entries, area, q],
  );
  // On small screens every fix can be closed ("" = none); on large ones the
  // panel always shows one.
  const activeId =
    openId === ""
      ? ""
      : (listed.find((e) => e.id === openId)?.id ?? listed[0]?.id ?? null);

  // A link to #<problem> opens it.
  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const entry = entries.find((e) => e.id === id);
      if (!entry) return;
      setQuery("");
      setArea(entry.area);
      setOpenId(entry.id);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [entries]);

  // Must not change between renders: every <Problem> registers again when it
  // does, and registering renders this component.
  const add = useCallback((entry: Entry) => {
    setEntries((all) => [...all.filter((e) => e.id !== entry.id), entry]);
    return () => setEntries((all) => all.filter((e) => e.id !== entry.id));
  }, []);

  const context = useMemo(
    () => ({
      add,
      activeId,
      isListed: (id: string) => listed.some((e) => e.id === id),
      ready: entries.length > 0,
      toggle: (id: string) => setOpenId(id === activeId ? "" : id),
    }),
    [add, activeId, listed, entries.length],
  );

  const heading = q
    ? `${listed.length} ${listed.length === 1 ? "match" : "matches"} in all areas`
    : AREAS[area].name;

  return (
    <Context value={context}>
      <div className="not-prose flex flex-col gap-6">
        <div>
          <label
            htmlFor={searchId}
            className="mb-2 block font-medium text-fd-foreground"
          >
            Search by message
          </label>
          <div className="relative">
            <span
              className="icon-[ph--magnifying-glass] pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-fd-muted-foreground"
              aria-hidden="true"
            />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setOpenId(null);
              }}
              placeholder="Paste the message"
              className="h-14 w-full rounded-xl border border-fd-border bg-fd-card ps-12 pe-4 text-base text-fd-foreground outline-none placeholder:text-fd-muted-foreground focus-visible:ring-2 focus-visible:ring-fd-ring"
            />
          </div>
        </div>

        <fieldset>
          <legend className="mb-2.5 font-medium text-fd-foreground">
            Or choose where it happened
          </legend>
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {(Object.keys(AREAS) as Area[]).map((key) => {
              const selected = !q && key === area;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setArea(key);
                    setQuery("");
                    setOpenId(null);
                  }}
                  className={cn(
                    "flex min-h-14 flex-col justify-center rounded-xl border px-4 py-2.5 text-start transition-colors",
                    selected
                      ? "border-fd-primary bg-fd-primary text-fd-primary-foreground"
                      : "border-fd-border bg-fd-card hover:border-fd-primary/50 hover:bg-fd-muted",
                  )}
                >
                  <span className="font-medium">{AREAS[key].name}</span>
                  <span
                    className={cn(
                      "hidden text-sm sm:block",
                      !selected && "text-fd-muted-foreground",
                    )}
                  >
                    {AREAS[key].about}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <h2
          aria-live="polite"
          className="text-xl font-semibold text-fd-foreground"
        >
          {heading}
        </h2>
      </div>

      {context.ready && listed.length === 0 ? (
        <div className="not-prose mt-4 rounded-xl border border-fd-border p-6">
          <p className="font-medium text-fd-foreground">
            No match for that message.
          </p>
          <p className="mt-1 text-fd-muted-foreground">
            Try fewer words, or choose Ask AI at the top and paste the whole
            message.
          </p>
        </div>
      ) : null}

      <div
        className={cn(
          "mt-4 overflow-hidden rounded-xl border border-fd-border lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]",
          context.ready && listed.length === 0 && "hidden lg:hidden",
        )}
      >
        <ul className="not-prose hidden border-e border-fd-border lg:block">
          {listed.map((entry) => (
            <li key={entry.id} className="border-b border-fd-border">
              <button
                type="button"
                aria-pressed={entry.id === activeId}
                onClick={() => setOpenId(entry.id)}
                className={cn(
                  "flex min-h-16 w-full flex-col justify-center px-4 py-3 text-start transition-colors focus-visible:outline-offset-[-2px]",
                  entry.id === activeId ? "bg-fd-accent" : "hover:bg-fd-muted",
                )}
              >
                <span className="text-[0.9375rem] font-medium text-fd-foreground">
                  {entry.title}
                </span>
                <span className="text-sm text-fd-muted-foreground">
                  {q ? AREAS[entry.area].name : entry.where}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div>{children}</div>
      </div>
    </Context>
  );
}

export function Problem({
  id,
  area,
  title,
  where,
  guide,
  href,
  children,
}: {
  id: string;
  area: Area;
  title: string;
  where: string;
  /** Name and address of a related guide. */
  guide?: string;
  href?: string;
  children: ReactNode;
}) {
  const context = use(Context);
  if (!context) throw new Error("<Problem> must be inside <Troubleshooter>");
  const { add, ready, activeId, toggle } = context;
  const body = useRef<HTMLDivElement>(null);

  useBrowserLayoutEffect(
    () =>
      add({
        id,
        area,
        title,
        where,
        text: `${title} ${where} ${body.current?.textContent ?? ""}`.toLowerCase(),
      }),
    [add, id, area, title, where],
  );

  // Before the page is interactive, show the first area's fixes in full.
  const listed = ready ? context.isListed(id) : area === "install";
  const open = ready ? id === activeId : listed;

  return (
    <section
      id={id}
      aria-label={title}
      hidden={!listed}
      className={cn(
        "scroll-mt-28 border-b border-fd-border last:border-b-0 lg:border-b-0",
        !open && "lg:hidden",
      )}
    >
      <h3 className="not-prose lg:hidden">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => toggle(id)}
          className={cn(
            "flex min-h-16 w-full items-center gap-3 px-4 py-3 text-start",
            open && "bg-fd-accent",
          )}
        >
          <span className="flex-1">
            <span className="block font-medium text-fd-foreground">
              {title}
            </span>
            <span className="block text-sm font-normal text-fd-muted-foreground">
              {where}
            </span>
          </span>
          <span
            className={cn(
              "size-4 text-fd-muted-foreground",
              open ? "icon-[ph--minus-bold]" : "icon-[ph--plus-bold]",
            )}
            aria-hidden="true"
          />
        </button>
      </h3>
      <div className={cn("px-4 py-5 lg:px-7 lg:py-6", !open && "hidden")}>
        <div className="not-prose mb-5 hidden lg:block">
          <p className="text-xl font-semibold text-fd-foreground">{title}</p>
          <p className="mt-1 text-sm text-fd-muted-foreground">{where}</p>
        </div>
        <div ref={body} className="prose-no-margin">
          {children}
        </div>
        {guide && href ? (
          <p className="not-prose mt-5 border-t border-fd-border pt-4 text-sm text-fd-muted-foreground">
            Related guide:{" "}
            <Link
              href={href}
              className="font-medium text-fd-foreground underline decoration-fd-primary underline-offset-4"
            >
              {guide}
            </Link>
          </p>
        ) : null}
      </div>
    </section>
  );
}
