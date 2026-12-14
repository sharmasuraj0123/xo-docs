"use client";

import Link from "fumadocs-core/link";
import Image from "next/image";
import { type ReactNode, useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { pillClass } from "./choice";
import { CopyButton } from "./copy-button";
import {
  type DetailBlock,
  PATHS,
  type QuickstartLink,
  type QuickstartStep,
} from "./quickstart-steps";
import { showInSidebar } from "./sidebar-tree";
import { VideoEmbed } from "./video-embed";

/** Home page quickstart: pick a path, answer one question, follow the steps. */
export function Quickstart() {
  const [pathIndex, setPathIndex] = useState(0);
  const [optionIndex, setOptionIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const path = PATHS[pathIndex];
  const { steps, guide, next } = path.options[optionIndex];
  const step = steps[stepIndex];

  // The menu follows what the reader picks here, until they leave the page.
  useEffect(() => () => showInSidebar(null), []);

  const goTo = (i: number) => {
    setStepIndex(i);
    showInSidebar(steps[i].link?.href ?? guide.href);
    // On small screens the detail opens inside the step, so bring it into view.
    if (window.innerWidth < 1024) {
      requestAnimationFrame(() =>
        document
          .getElementById(`quickstart-step-${i + 1}`)
          ?.scrollIntoView({ block: "start" }),
      );
    }
  };
  const onNext =
    stepIndex < steps.length - 1 ? () => goTo(stepIndex + 1) : undefined;

  return (
    <section aria-label="Quickstart" className="not-prose flex flex-col gap-6">
      <div className="grid gap-2.5 sm:grid-cols-3">
        {PATHS.map((p, i) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={i === pathIndex}
            onClick={() => {
              setPathIndex(i);
              showInSidebar(p.page);
              setOptionIndex(0);
              setStepIndex(0);
            }}
            className={cn(
              "flex items-center justify-between gap-x-3 rounded-xl border px-4 py-3.5 text-start transition-colors sm:flex-col sm:items-start sm:justify-center",
              i === pathIndex
                ? "border-fd-primary bg-fd-primary text-fd-primary-foreground"
                : "border-fd-border bg-fd-card hover:border-fd-primary/50 hover:bg-fd-muted",
            )}
          >
            <span className="font-semibold">{p.name}</span>
            <span
              className={cn(
                "text-sm",
                i !== pathIndex && "text-fd-muted-foreground",
              )}
            >
              {p.note}
            </span>
          </button>
        ))}
      </div>

      <fieldset className="flex flex-wrap items-center gap-2">
        <legend className="mb-2.5 text-sm font-medium text-fd-foreground">
          {path.question}
        </legend>
        {path.options.map((o, i) => (
          <button
            key={o.name}
            type="button"
            aria-pressed={i === optionIndex}
            onClick={() => {
              setOptionIndex(i);
              showInSidebar(o.page);
              setStepIndex(0);
            }}
            className={pillClass(i === optionIndex)}
          >
            {o.name}
          </button>
        ))}
      </fieldset>

      <div className="grid items-start gap-x-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        <div className="flex flex-col gap-6">
          <ol className="flex flex-col gap-3">
            {steps.map((s, i) => (
              <Step
                key={s.title}
                step={s}
                number={i + 1}
                open={i === stepIndex}
                onOpen={() => goTo(i)}
              >
                <StepDetail step={s} />
                <StepFooter guide={s.link ?? guide} onNext={onNext} />
              </Step>
            ))}
          </ol>

          <div>
            <h2 className="mb-2.5 text-sm font-semibold text-fd-foreground">
              When it works, do this next
            </h2>
            <ul className="divide-y divide-fd-border overflow-hidden rounded-xl border border-fd-border">
              {next.map((link) => (
                <li key={link.href}>
                  <DeepLink link={link} why={link.why} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside
          aria-label={`Step ${stepIndex + 1}: ${step.title}`}
          aria-live="polite"
          className="hidden overflow-hidden rounded-xl border border-fd-border bg-fd-card lg:sticky lg:top-20 lg:flex lg:max-h-[calc(100dvh-6rem)] lg:flex-col"
        >
          <header className="border-b border-fd-border px-6 py-4">
            <p className="text-sm text-fd-muted-foreground">
              Step {stepIndex + 1} of {steps.length}
            </p>
            <p className="text-lg font-semibold text-fd-foreground">
              {step.title}
            </p>
          </header>
          {/* A new key per step starts each one at the top. */}
          <section
            key={`${path.id}-${optionIndex}-${stepIndex}`}
            aria-label="Details"
            // biome-ignore lint/a11y/noNoninteractiveTabindex: lets the keyboard scroll a long step
            tabIndex={0}
            className="min-h-0 flex-1 overflow-y-auto px-6 py-5 outline-none focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:ring-inset"
          >
            <StepDetail step={step} />
          </section>
          <footer className="border-t border-fd-border px-6 py-3.5">
            <StepFooter guide={step.link ?? guide} onNext={onNext} />
          </footer>
        </aside>
      </div>
    </section>
  );
}

function Step({
  step,
  number,
  open,
  onOpen,
  children,
}: {
  step: QuickstartStep;
  number: number;
  open: boolean;
  onOpen: () => void;
  /** The detail, shown here on small screens. Large ones have the side panel. */
  children: ReactNode;
}) {
  return (
    <li
      id={`quickstart-step-${number}`}
      className={cn(
        "relative scroll-mt-20 rounded-xl border p-4 transition-colors",
        open
          ? "border-fd-primary bg-fd-card"
          : "border-fd-border hover:border-fd-primary/50 hover:bg-fd-card",
      )}
    >
      <div className="flex gap-3.5">
        <span
          aria-hidden="true"
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-full border text-sm font-semibold",
            open
              ? "border-fd-primary bg-fd-primary text-fd-primary-foreground"
              : "border-fd-border text-fd-foreground",
          )}
        >
          {number}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <h3>
            {/* The button covers the whole card, so a click anywhere opens it. */}
            <button
              type="button"
              aria-expanded={open}
              onClick={onOpen}
              className={cn(
                "w-full py-0.5 text-start font-semibold text-fd-foreground after:absolute after:inset-0 after:rounded-xl",
                open && "max-lg:after:hidden",
              )}
            >
              {step.title}
            </button>
          </h3>
          <p className="text-sm leading-relaxed text-fd-muted-foreground">
            {step.text}
          </p>
          {step.code ? (
            <Terminal text={step.code} label={step.title} copy />
          ) : null}
        </div>
      </div>
      {open ? (
        <div className="mt-4 flex flex-col gap-4 border-t border-fd-border pt-4 lg:hidden">
          {children}
        </div>
      ) : null}
    </li>
  );
}

function StepDetail({ step }: { step: QuickstartStep }) {
  return (
    <div className="flex flex-col gap-5">
      <p className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-fd-foreground">
        <span
          aria-hidden="true"
          className="icon-[ph--check-circle-fill] mt-0.5 size-5 shrink-0 text-fd-primary"
        />
        <span>
          <strong className="font-semibold">You should see:</strong> {step.see}
        </span>
      </p>
      {step.detail.map((block, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: the blocks of a step never change order
        <Block key={i} block={block} />
      ))}
      <div>
        <BlockTitle>Go deeper</BlockTitle>
        <ul className="divide-y divide-fd-border overflow-hidden rounded-xl border border-fd-border">
          {step.deeper.map((link) => (
            <li key={link.href}>
              <DeepLink link={link} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function StepFooter({
  guide,
  onNext,
}: {
  guide: QuickstartLink;
  onNext?: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Link
        href={guide.href}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-fd-border bg-fd-background px-4 py-2 text-sm font-medium text-fd-foreground transition-colors hover:border-fd-primary/50 hover:bg-fd-muted"
      >
        <span className="icon-[ph--book-open] size-4" aria-hidden="true" />
        <span>
          Open guide: <span className="font-semibold">{guide.text}</span>
        </span>
      </Link>
      {onNext ? (
        <button
          type="button"
          onClick={onNext}
          className="inline-flex h-11 items-center gap-2 rounded-lg bg-fd-primary px-4 text-sm font-semibold text-fd-primary-foreground transition-opacity hover:opacity-90"
        >
          Next step
          <span
            className="icon-[ph--arrow-right-bold] size-4"
            aria-hidden="true"
          />
        </button>
      ) : null}
    </div>
  );
}

/** A full-width row that opens a page, or one part of it. */
function DeepLink({ link, why }: { link: QuickstartLink; why?: string }) {
  return (
    <Link
      href={link.href}
      className="group flex min-h-11 items-center gap-3 px-3.5 py-2.5 text-sm transition-colors hover:bg-fd-muted"
    >
      <span className="min-w-0 flex-1">
        <span className="block font-medium text-fd-foreground">
          {link.text}
        </span>
        {why ? (
          <span className="block text-fd-muted-foreground">{why}</span>
        ) : null}
      </span>
      <span
        className="icon-[ph--arrow-right] size-4 shrink-0 text-fd-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-fd-primary"
        aria-hidden="true"
      />
    </Link>
  );
}

function BlockTitle({ children }: { children: ReactNode }) {
  return (
    <p className="mb-2 text-sm font-semibold text-fd-foreground">{children}</p>
  );
}

function Terminal({
  text,
  label,
  copy = false,
}: {
  text: string;
  label: string;
  copy?: boolean;
}) {
  return (
    <div className="relative flex items-start gap-2 rounded-lg bg-fd-muted py-1.5 ps-3.5 pe-1.5">
      <pre className="min-w-0 flex-1 self-center overflow-x-auto py-1.5 font-mono text-[0.8125rem] leading-relaxed whitespace-pre-wrap text-fd-foreground [overflow-wrap:anywhere]">
        {text}
      </pre>
      {copy ? (
        // Above the button that covers the card
        <div className="relative z-10">
          <CopyButton text={text} label={label.toLowerCase()} />
        </div>
      ) : null}
    </div>
  );
}

function Block({ block }: { block: DetailBlock }) {
  switch (block.kind) {
    case "text":
      return (
        <p className="text-sm leading-relaxed text-fd-muted-foreground">
          {block.text}
        </p>
      );
    case "steps":
      return (
        <div>
          {block.title ? <BlockTitle>{block.title}</BlockTitle> : null}
          <ol className="flex list-decimal flex-col gap-1.5 ps-5 text-sm leading-relaxed text-fd-foreground marker:text-fd-muted-foreground">
            {block.items.map((item) => (
              <li key={item} className="ps-1">
                {item}
              </li>
            ))}
          </ol>
        </div>
      );
    case "terminal":
      return (
        <div>
          <BlockTitle>{block.title}</BlockTitle>
          <Terminal text={block.text} label={block.title} copy={block.copy} />
        </div>
      );
    case "table":
      return (
        <div>
          {block.title ? <BlockTitle>{block.title}</BlockTitle> : null}
          <div className="overflow-x-auto rounded-xl border border-fd-border">
            <table className="w-full border-collapse text-start text-sm">
              <thead className="bg-fd-muted">
                <tr>
                  {block.head.map((cell) => (
                    <th
                      key={cell}
                      scope="col"
                      className="border-fd-border px-3 py-2 text-start font-semibold text-fd-foreground not-last:border-e"
                    >
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row[0]} className="border-t border-fd-border">
                    {row.map((cell, i) => (
                      <td
                        key={block.head[i]}
                        className={cn(
                          "border-fd-border px-3 py-2 align-top leading-relaxed not-last:border-e",
                          i === 0
                            ? "font-medium text-fd-foreground"
                            : "text-fd-muted-foreground",
                        )}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    case "image":
      return (
        <figure>
          <Image
            src={block.image.src}
            alt={block.image.alt}
            width={block.image.width}
            height={block.image.height}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="h-auto w-full rounded-lg border border-fd-border"
          />
          {block.image.caption ? (
            <figcaption className="mt-1.5 text-xs text-fd-muted-foreground">
              {block.image.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    case "video":
      return (
        <div className="*:my-0">
          <VideoEmbed src={block.src} title={block.title} />
        </div>
      );
    case "problems":
      return (
        <div>
          <BlockTitle>If something goes wrong</BlockTitle>
          <dl className="flex flex-col gap-2.5 text-sm leading-relaxed">
            {block.rows.map(([problem, fix]) => (
              <div key={problem}>
                <dt className="font-medium text-fd-foreground">{problem}</dt>
                <dd className="text-fd-muted-foreground [overflow-wrap:anywhere]">
                  {fix}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      );
  }
}
