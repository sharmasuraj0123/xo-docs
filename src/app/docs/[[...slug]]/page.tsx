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
import { getMDXComponents } from "@/components/mdx";
import { siteUrl } from "@/lib/shared";
import { getPageImage, getPageMarkdownUrl, source } from "@/lib/source";

interface Props {
  params: Promise<{ slug?: string[] }>;
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const markdownUrl = getPageMarkdownUrl(page).url;
  const lastUpdate = slug?.join("/") === "changelog" ? new Date() : undefined;

  const isIndex = !slug || slug.length === 0;

  if (isIndex || page.data.hero) {
    return (
      <DocsPage toc={[]} full>
        <DocsBody>
          <MDX
            components={getMDXComponents({
              a: createRelativeLink(source, page),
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
      <DocsDescription className="mb-0">
        {page.data.description}
      </DocsDescription>
      <div className="flex flex-row gap-2 items-center border-b pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover />
      </div>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(source, page),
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
