import type { BaseLayoutProps, LinkItemType } from "fumadocs-ui/layouts/shared";
import Image from "next/image";
import { GuidesNavLink } from "@/components/guides-nav-link";
import { AskAIButton, OpenXOLink } from "@/components/nav-actions";
import { appName, gitConfig, launchpadRoute } from "./shared";

const logo = (
  <>
    <Image
      src="/xo-light.svg"
      alt={appName}
      className="h-7 w-auto rounded-md block dark:hidden"
      width={500}
      height={500}
    />
    <Image
      src="/xo.svg"
      alt={appName}
      className="h-7 w-auto rounded-md hidden dark:block"
      width={500}
      height={500}
    />
  </>
);

const tabLinks: LinkItemType[] = [
  // Custom so it stays unlit on Launchpad pages, which live under /docs too
  { type: "custom", children: <GuidesNavLink /> },
  { text: "Launchpad", url: launchpadRoute, active: "nested-url" },
  { text: "Space API Reference", url: "/api-reference", active: "nested-url" },
  { text: "Research", url: "/research", active: "nested-url" },
];

export const socialLinks: LinkItemType[] = [
  {
    type: "icon",
    label: "GitHub",
    text: "GitHub",
    icon: <span className="icon-[ph--github-logo-fill] size-3.5" />,
    url: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    external: true,
  },
  {
    type: "icon",
    label: "xo.builders",
    text: "xo.builders",
    icon: <span className="icon-[ph--globe-fill] size-3.5" />,
    url: "https://xo.builders",
    external: true,
  },
  {
    type: "icon",
    label: "X (Twitter)",
    text: "X",
    icon: <span className="icon-[lineicons--x] size-3.5" />,
    url: "https://x.com/xo_builders",
    external: true,
  },
  {
    type: "icon",
    label: "Instagram",
    text: "Instagram",
    icon: <span className="icon-[ph--instagram-logo-fill] size-3.5" />,
    url: "https://www.instagram.com/xo_builders/",
    external: true,
  },
  {
    type: "icon",
    label: "LinkedIn",
    text: "LinkedIn",
    icon: <span className="icon-[ph--linkedin-logo-fill] size-3.5" />,
    url: "https://linkedin.com/company/xo-builders",
    external: true,
  },
  {
    type: "icon",
    label: "YouTube",
    text: "YouTube",
    icon: <span className="icon-[ph--youtube-logo-fill] size-3.5" />,
    url: "https://www.youtube.com/@xo_builders",
    external: true,
  },
];

/** `askAI` needs an AISearch provider around the layout. */
export function baseOptions({
  askAI = false,
}: {
  askAI?: boolean;
} = {}): BaseLayoutProps {
  const actions: LinkItemType[] = [
    { type: "custom", secondary: true, children: <OpenXOLink /> },
  ];
  if (askAI) {
    actions.unshift({
      type: "custom",
      secondary: true,
      children: <AskAIButton />,
    });
  }
  return {
    nav: { title: logo },
    links: [...tabLinks, ...actions],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
