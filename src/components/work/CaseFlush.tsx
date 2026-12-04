"use client";

import { useEffect } from "react";

/**
 * Right-hand blocks keep their words left-aligned but sit so their longest line ends on the column's right edge,
 * the same distance from the page edge as the left-hand words are from theirs. Each block moves by the gap
 * between its box's right edge and the end of its widest line (text or picture). A group moves together, so
 * its lines still start on one edge; an `inner` block keeps its own box (and any rule drawn on it) and moves its
 * contents. Wide screens only; phones keep their own layout.
 */
export function CaseFlush({ blocks = [], groups = [], inner = [] }: { blocks?: string[]; groups?: string[]; inner?: string[] }) {
  useEffect(() => {
    const wide = matchMedia("(min-width: 1024px)");
    const inkRight = (el: Element) => {
      let r = -Infinity;
      const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n = walk.nextNode(); n; n = walk.nextNode()) {
        if (!n.textContent?.trim()) continue;
        const range = document.createRange();
        range.selectNodeContents(n);
        for (const b of range.getClientRects()) if (b.width > 1) r = Math.max(r, b.right);
      }
      el.querySelectorAll("img, svg").forEach((m) => {
        const b = m.getBoundingClientRect();
        if (b.width > 1) r = Math.max(r, b.right);
      });
      return r;
    };
    const place = (els: HTMLElement[], edge?: HTMLElement) => {
      els.forEach((el) => {
        el.style.left = "";
        el.style.right = "";
      });
      if (!wide.matches || !els.length) return;
      const gap = edge ? edge.getBoundingClientRect().right - Math.max(...els.map(inkRight)) : Math.min(...els.map((el) => el.getBoundingClientRect().right - inkRight(el)));
      if (!Number.isFinite(gap) || gap < 1) return;
      els.forEach((el) => {
        const cs = getComputedStyle(el);
        /* a block already placed from the right moves its right; any other shifts by left */
        if (cs.position === "absolute" || cs.position === "fixed") el.style.right = `${parseFloat(cs.right) - Math.round(gap)}px`;
        else {
          if (cs.position === "static") el.style.position = "relative";
          el.style.left = `${Math.round(gap)}px`;
        }
      });
    };
    const run = () => {
      /* only blocks on the right-hand side; one that starts in the left half stays where it is */
      blocks.forEach((s) =>
        document.querySelectorAll<HTMLElement>(s).forEach((el) => {
          el.style.left = "";
          el.style.right = "";
          if (el.getBoundingClientRect().left > innerWidth / 2) place([el]);
        }),
      );
      inner.forEach((s) => document.querySelectorAll<HTMLElement>(s).forEach((box) => place([...box.children] as HTMLElement[], box)));
      groups.forEach((s) => document.querySelectorAll<HTMLElement>(s).length && place([...document.querySelectorAll<HTMLElement>(s)]));
    };
    let raf = 0;
    const soon = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(run);
    };
    run();
    document.fonts?.ready.then(soon);
    const late = setTimeout(soon, 1200);
    addEventListener("resize", soon);
    addEventListener("load", soon);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(late);
      removeEventListener("resize", soon);
      removeEventListener("load", soon);
    };
  }, [blocks, groups, inner]);
  return null;
}
