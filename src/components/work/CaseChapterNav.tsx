"use client";

import { useEffect, useState } from "react";

/**
 * The editorial case study's chapter list (Figma: Overview / Challenge / Discovery … down the left
 * of the intro band): the chapters by name, the one on screen in orange. It sits sticky beside the
 * copy on wide screens, and simply lists the chapters on small ones.
 */
export function CaseChapterNav({ items, className = "", tone = "dark" }: { items: { id: string; label: string }[]; className?: string; /** the ground it sits on */ tone?: "dark" | "light" }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  useEffect(() => {
    const seen = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set((e.target as HTMLElement).id, e.isIntersecting ? e.intersectionRatio : 0));
        /* the chapter showing most of itself, else the last one that scrolled by */
        let best = "", ratio = 0;
        items.forEach(({ id }) => {
          const r = seen.get(id) ?? 0;
          if (r > ratio) {
            best = id;
            ratio = r;
          }
        });
        if (best) setActive(best);
        else {
          const passed = items.filter(({ id }) => {
            const el = document.getElementById(id);
            return el && el.getBoundingClientRect().top < window.innerHeight * 0.4;
          });
          if (passed.length) setActive(passed[passed.length - 1].id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="Chapters" className={className}>
      {/* Figma 6161:18014: Chivo Mono 16/19.5, 18px apart; the current one orange, the rest at 32% */}
      <ol className="flex flex-col gap-[18px] font-mono text-sm leading-[19.5px]">
        {items.map(({ id, label }) => {
          const on = id === active;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={on ? "location" : undefined}
                className={`inline-block transition-[color,opacity] duration-500 ${on ? "text-accent" : tone === "light" ? "text-[var(--c-muted)] hover:text-[var(--c-fg)]" : "text-white/90 opacity-[0.32] hover:opacity-70"}`}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
