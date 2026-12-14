"use client";

import {
  createContext,
  type ReactNode,
  use,
  useEffect,
  useId,
  useState,
} from "react";
import { cn } from "@/lib/cn";

const pill =
  "min-h-10 rounded-full border px-4 text-sm font-medium transition-colors";

export function pillClass(selected: boolean) {
  return cn(
    pill,
    selected
      ? "border-fd-primary bg-fd-primary text-fd-primary-foreground"
      : "border-fd-border bg-fd-card text-fd-foreground hover:border-fd-primary/50 hover:bg-fd-muted",
  );
}

const ChoiceContext = createContext<{ value: string; base: string } | null>(
  null,
);

/**
 * Buttons that switch between versions of the same steps, such as the agent
 * or the operating system. Every option is in the page's HTML and Markdown;
 * only the selected one shows. `#<value>` in the URL opens that option.
 */
export function Choice({
  label,
  options,
  children,
}: {
  label: string;
  /** Option names by value: { github: "GitHub" } */
  options: Record<string, string>;
  children: ReactNode;
}) {
  const values = Object.keys(options);
  const [value, setValue] = useState(values[0]);
  const base = useId();
  const key = values.join(" ");

  useEffect(() => {
    const openFromHash = () => {
      const hash = window.location.hash.slice(1);
      if (key.split(" ").includes(hash)) setValue(hash);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [key]);

  return (
    <ChoiceContext value={{ value, base }}>
      <fieldset className="not-prose my-5 flex flex-wrap gap-2">
        <legend className="mb-2.5 text-sm font-medium text-fd-foreground">
          {label}
        </legend>
        {values.map((v) => (
          <button
            key={v}
            id={v}
            type="button"
            aria-pressed={v === value}
            aria-controls={`${base}-${v}`}
            onClick={() => setValue(v)}
            className={cn("scroll-mt-28", pillClass(v === value))}
          >
            {options[v]}
          </button>
        ))}
      </fieldset>
      {children}
    </ChoiceContext>
  );
}

export function Option({
  value,
  children,
}: {
  value: string;
  children: ReactNode;
}) {
  const context = use(ChoiceContext);
  if (!context) throw new Error("<Option> must be inside <Choice>");
  return (
    <div id={`${context.base}-${value}`} hidden={context.value !== value}>
      {children}
    </div>
  );
}
