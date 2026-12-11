"use client";

import Link from "fumadocs-core/link";
import { usePathname } from "next/navigation";
import { launchpadRoute } from "@/lib/shared";

// Launchpad lives inside /docs (so it gets llms.txt and the .md routes), but has
// its own top tab. A plain "nested-url" Guides link would light up on Launchpad
// pages too, so Guides is active on /docs/** except /docs/launchpad/**.
function isGuidesActive(pathname: string) {
  const inDocs = pathname === "/docs" || pathname.startsWith("/docs/");
  const inLaunchpad =
    pathname === launchpadRoute || pathname.startsWith(`${launchpadRoute}/`);
  return inDocs && !inLaunchpad;
}

export function GuidesNavLink() {
  const active = isGuidesActive(usePathname());
  return (
    <Link
      href="/docs"
      data-active={active}
      className="inline-flex items-center gap-1 p-2 text-sm text-fd-muted-foreground transition-colors hover:text-fd-accent-foreground data-[active=true]:text-fd-primary"
    >
      Guides
    </Link>
  );
}
