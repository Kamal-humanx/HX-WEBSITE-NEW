"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** A swiped row that opens on its middle item, centred, instead of on its first. */
export function CenterRow({ children, className }: { children: ReactNode; className?: string }) {
  const row = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = row.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const mid = el.children[Math.floor(el.children.length / 2)] as HTMLElement;
    el.scrollLeft = mid.offsetLeft + mid.offsetWidth / 2 - el.clientWidth / 2;
  }, []);
  return (
    <ul ref={row} className={className}>
      {children}
    </ul>
  );
}
