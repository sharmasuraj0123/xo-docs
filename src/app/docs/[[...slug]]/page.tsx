import { ImageZoom } from "fumadocs-ui/components/image-zoom";
import {
  DocsDescription,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from "fumadocs-ui/layouts/docs/page";
import { createRelativeLink } from "fumadocs-ui/mdx";
import { DocsBody, DocsPage } from "fumadocs-ui/page";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentProps } from "react";
import { getMDXComponents } from "@/components/mdx";
import { siteUrl } from "@/lib/shared";
import { getPageImage, getPageMarkdownUrl, source } from "@/lib/source";

interface Props {
  params: Promise<{ slug?: string[] }>;
}

/**
 * A Markdown image that opens full size on click (Fumadocs' ImageZoom).
 * Product screenshots are 2x renders full of small UI text, so they are
 * encoded at quality 95 (see `images.qualities` in next.config.mjs) instead of
 * the default 75, which blurs that text.
 */
function ZoomImage(props: ComponentProps<"img">) {
  const zoomProps = {
    ...props,
    quality: 95,
    className: `rounded-lg ${props.className ?? ""}`,
  } as ComponentProps<typeof ImageZoom>;
  return <ImageZoom {...zoomProps} />;
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const markdownUrl = getPageMarkdownUrl(page).url;
  const lastUpdate = slug?.join("/") === "changelog" ? new Date() : undefined;

  const isIndex = !slug || slug.length === 0;
  const isLaunchpad = slug?.[0] === "launchpad";

  if (isIndex || page.data.hero) {
    return (
      <DocsPage toc={[]} full>
        <DocsBody className={isLaunchpad ? "lp-body" : undefined}>
          <MDX
            components={getMDXComponents({
              a: createRelativeLink(source, page),
              img: ZoomImage,
            })}
          />
        </DocsBody>
      </DocsPage>
    );
  }

  return (
    <DocsPage
      toc={page.data.toc}
      // Pages end with "What to do next". The automatic links follow the menu,
      // which is only a sequence in Launchpad.
      footer={{ enabled: slug?.[0] === "launchpad" }}
      full={page.data.full}
      // Sit the article beside the sidebar, at a comfortable reading width
      className={
        page.data.full ? undefined : "xl:mx-0 xl:max-w-[880px] xl:px-12"
      }
      lastUpdate={lastUpdate}
    >
      <DocsTitle>{page.data.title}</DocsTitle>
      {/* Launchpad pages open with a bold first sentence that says the same,
          so the description stays in the metadata only. */}
      {isLaunchpad ? null : (
        <DocsDescription className="mb-0">
          {page.data.description}
        </DocsDescription>
      )}
      <div className="flex flex-row gap-2 items-center border-b pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover />
      </div>
      <DocsBody className={isLaunchpad ? "lp-body" : undefined}>
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(source, page),
            // Screenshots open full size on click.
            img: ZoomImage,
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();

  const image = {
    url: getPageImage(page).url,
    width: 1200,
    height: 630,
  };

  // Link previews use the short title and line when a page sets them.
  const previewTitle = page.data.ogTitle ?? page.data.title;
  const previewDescription = page.data.ogDescription ?? page.data.description;

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      title: previewTitle,
      description: previewDescription,
      type: "article",
      url: `${siteUrl}${page.url}`,
      images: image,
    },
    twitter: {
      title: previewTitle,
      description: previewDescription,
      images: image,
    },
  };
}
