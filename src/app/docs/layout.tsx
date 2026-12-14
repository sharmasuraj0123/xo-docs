import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import type { LinkItemType } from "fumadocs-ui/layouts/shared";
import { AISearch, AISearchPanel } from "@/components/ai/search";
import { TreeFolder, TreeItem } from "@/components/sidebar-tree";
import { StartFreeBar } from "@/components/start-free-bar";
import { baseOptions, socialLinks } from "@/lib/layout.shared";
import { llmsSections } from "@/lib/llms";
import { source } from "@/lib/source";

export default function Layout({ children }: { children: React.ReactNode }) {
  const sidebarLinks: LinkItemType[] = socialLinks.map((l) => ({
    ...l,
    on: "menu" as const,
  }));

  return (
    // Full-bleed: drop the 1400px cap so the sidebar sits on the left edge
    // and the nav bar spans the viewport (no empty gutters on wide screens)
    <HomeLayout {...baseOptions()} className="[--fd-layout-width:100%]">
      <DocsLayout
        tree={source.getPageTree()}
        // Launchpad is a root folder with its own top tab; no sidebar switcher
        tabs={false}
        nav={{ enabled: false }}
        searchToggle={{ enabled: false }}
        themeSwitch={{ enabled: false }}
        links={sidebarLinks}
        sidebar={{ components: { Folder: TreeFolder, Item: TreeItem } }}
      >
        <AISearch>
          <AISearchPanel />
          {/* Ask AI lives in StartFreeBar (fixed bottom) after scroll */}
          <StartFreeBar sections={llmsSections().map((s) => s.key)} />
        </AISearch>

        {children}
      </DocsLayout>
    </HomeLayout>
  );
}
