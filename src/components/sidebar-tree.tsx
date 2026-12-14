"use client";

import { usePathname } from "fumadocs-core/framework";
import type * as PageTree from "fumadocs-core/page-tree";
import {
  SidebarFolder,
  SidebarFolderContent,
  SidebarFolderLink,
  SidebarFolderTrigger,
  SidebarItem,
  useFolder,
} from "fumadocs-ui/components/sidebar/base";
import { type ReactNode, useEffect, useRef, useSyncExternalStore } from "react";

// The page a reader picked inside the current page, such as an agent in the
// home page quickstart. The menu highlights it and opens its folders, so it
// shows where that topic lives. Null means: highlight the current page.
let picked: string | null = null;
const listeners = new Set<() => void>();

export function showInSidebar(url: string | null) {
  const next = url?.split("#")[0] ?? null;
  if (next === picked) return;
  picked = next;
  for (const listener of listeners) listener();
}

function usePicked() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => picked,
    () => null,
  );
}

function useActiveUrl() {
  const pathname = usePathname();
  return usePicked() ?? pathname.replace(/(.)\/$/, "$1");
}

function contains(node: PageTree.Node, url: string): boolean {
  if (node.type === "page") return node.url === url;
  if (node.type !== "folder") return false;
  return (
    node.index?.url === url ||
    node.children.some((child) => contains(child, url))
  );
}

const row = "relative flex w-full flex-row items-center text-start";

export function TreeItem({ item }: { item: PageTree.Item }) {
  return (
    <SidebarItem
      href={item.url}
      external={item.external}
      active={item.url === useActiveUrl()}
      icon={item.icon}
      className={row}
    >
      {item.name}
    </SidebarItem>
  );
}

export function TreeFolder({
  item,
  children,
}: {
  item: PageTree.Folder;
  children: ReactNode;
}) {
  const url = useActiveUrl();
  const active = contains(item, url);
  return (
    <SidebarFolder
      collapsible={item.collapsible}
      active={active}
      defaultOpen={item.defaultOpen}
    >
      <FoldWhenLeft active={active} />
      {item.index ? (
        <SidebarFolderLink
          href={item.index.url}
          external={item.index.external}
          active={item.index.url === url}
          className={row}
        >
          {item.name}
        </SidebarFolderLink>
      ) : (
        <SidebarFolderTrigger className={row}>{item.name}</SidebarFolderTrigger>
      )}
      <SidebarFolderContent className="relative">
        <div className="flex flex-col gap-0.5 pt-0.5">{children}</div>
      </SidebarFolderContent>
    </SidebarFolder>
  );
}

/** Closes a folder that a pick opened, once the reader picks something else. */
function FoldWhenLeft({ active }: { active: boolean }) {
  const folder = useFolder();
  const isPick = usePicked() !== null;
  const openedByPick = useRef(false);
  const setOpen = folder?.setOpen;

  useEffect(() => {
    if (active && isPick) openedByPick.current = true;
    else if (!active && openedByPick.current) {
      openedByPick.current = false;
      setOpen?.(false);
    }
  }, [active, isPick, setOpen]);

  return null;
}
