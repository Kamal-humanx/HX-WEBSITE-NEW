"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** A swiped row that opens on its middle item, centred, instead of on its first. */
export function CenterRow({ children, className }: { children: ReactNode; className?: string }) {
  const row = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    let touched = false;
    const centre = () => {
      if (touched || el.scrollWidth <= el.clientWidth) return;
      const mid = el.children[Math.floor(el.children.length / 2)] as HTMLElement;
      el.scrollLeft = mid.offsetLeft + mid.offsetWidth / 2 - el.clientWidth / 2;
    };
    /* again once pictures and fonts settle, until the reader swipes it themselves */
    const mine = () => {
      touched = true;
    };
    centre();
    const late = setTimeout(centre, 900);
    addEventListener("load", centre);
    el.addEventListener("pointerdown", mine, { once: true });
    el.addEventListener("touchstart", mine, { once: true, passive: true });
    return () => {
      clearTimeout(late);
      removeEventListener("load", centre);
      el.removeEventListener("pointerdown", mine);
      el.removeEventListener("touchstart", mine);
    };
  }, []);
  return (
    <ul ref={row} className={className}>
      {children}
    </ul>
  );
}
