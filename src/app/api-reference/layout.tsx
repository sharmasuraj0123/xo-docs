import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import type { LinkItemType } from "fumadocs-ui/layouts/shared";
import { AISearch, AISearchPanel } from "@/components/ai/search";
import { baseOptions, socialLinks } from "@/lib/layout.shared";
import { apiSource } from "@/lib/source";

export default function Layout({ children }: { children: React.ReactNode }) {
  const sidebarLinks: LinkItemType[] = socialLinks.map((l) => ({
    ...l,
    on: "menu" as const,
  }));

  return (
    // Full-bleed: drop the 1400px cap so the sidebar sits on the left edge
    // and the nav bar spans the viewport (no empty gutters on wide screens)
    <AISearch>
      <HomeLayout
        {...baseOptions({ askAI: true })}
        className="[--fd-layout-width:100%]"
      >
        <DocsLayout
          tree={apiSource.getPageTree()}
          nav={{ enabled: false }}
          searchToggle={{ enabled: false }}
          themeSwitch={{ enabled: false }}
          links={sidebarLinks}
        >
          <AISearchPanel />
          {children}
        </DocsLayout>
      </HomeLayout>
    </AISearch>
  );
}
