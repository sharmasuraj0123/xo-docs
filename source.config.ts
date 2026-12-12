import { metaSchema, pageSchema } from "fumadocs-core/source/schema";
import { defineConfig, defineDocs } from "fumadocs-mdx/config";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";
import { z } from "zod";

// You can customize Zod schemas for frontmatter and `meta.json` here
// see https://fumadocs.dev/docs/mdx/collections
export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    schema: pageSchema.extend({
      // A landing page that draws its own hero: no title row, no TOC.
      hero: z.boolean().optional(),
      // Link previews (WhatsApp, Slack, X…) only: a shorter title and line
      // than the page's own, which stays long for search and AI tools.
      ogTitle: z.string().optional(),
      ogDescription: z.string().optional(),
    }),
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

export const apiDocs = defineDocs({
  dir: "content/api",
  docs: {
    schema: pageSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

const researchPageSchema = pageSchema.extend({
  tags: z.array(z.string()).optional(),
  date: z.string().optional(),
  // Opt in to a single typeface for the whole article — neutralizes the
  // preflight monospace on code/kbd/samp/pre inside this page only.
  singleFont: z.boolean().optional(),
  // Leads the research hub. At most one page sets it.
  featured: z.boolean().optional(),
});

export const researchDocs = defineDocs({
  dir: "content/research",
  docs: {
    schema: researchPageSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

export default defineConfig({
  mdxOptions: {
    // LaTeX: $inline$ and $$display$$ math, typeset by KaTeX at build time.
    remarkPlugins: [remarkMath],
    rehypePlugins: (v) => [rehypeKatex, ...v],
  },
});
