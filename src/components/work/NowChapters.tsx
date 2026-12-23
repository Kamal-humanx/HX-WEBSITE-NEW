"use client";

import { useEffect, useState } from "react";

/**
 * Amazon Now's chapter list. It looks like CaseChapterNav, but this story tells five problems, so a chapter
 * comes round more than once (Solution, five times). Each block names its chapter in `data-ch`; the last one
 * scrolled past is the one lit. A click goes to that chapter's first block.
 */
export function NowChapters({ items }: { items: readonly { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0].id);
  useEffect(() => {
    const marks = Array.from(document.querySelectorAll<HTMLElement>("[data-ch]"));
    let raf = 0;
    const read = () => {
      raf = 0;
      const line = innerHeight * 0.45;
      let now = items[0].id;
      for (const m of marks) if (m.getBoundingClientRect().top < line) now = m.dataset.ch!;
      setActive(now);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [items]);
  return (
    <nav aria-label="Chapters">
      <ol className="flex flex-col gap-[18px] font-mono text-sm leading-[19.5px]">
        {items.map(({ id, label }) => {
          const on = id === active;
          return (
            <li key={id}>
              <a href={`#${id}`} aria-current={on ? "location" : undefined} className={`inline-block transition-[color,opacity] duration-500 ${on ? "text-[#0b9be0]" : "text-white/90 opacity-60 hover:opacity-100"}`}>
                {label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
