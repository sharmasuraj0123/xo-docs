import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import { BrandIcon } from "./brand-icon";
import { Card, Cards } from "./card";
import { Choice, Option } from "./choice";
import * as DocsKit from "./docs-kit";
import * as Figure from "./figure";
import * as Fow from "./fow";
import { Quickstart } from "./quickstart";
import * as SpaceObservability from "./space-observability";
import { Problem, Troubleshooter } from "./troubleshooter";
import { TryRequest } from "./try-request";
import { VideoEmbed } from "./video-embed";

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    BrandIcon,
    Card,
    Cards,
    VideoEmbed,
    Choice,
    Option,
    Problem,
    Quickstart,
    Troubleshooter,
    TryRequest,
    ...Fow,
    ...Figure,
    ...SpaceObservability,
    ...DocsKit,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
