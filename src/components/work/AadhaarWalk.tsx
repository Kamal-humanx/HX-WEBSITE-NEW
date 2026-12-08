"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * The solution on phones: the desktop sets each point beside the part of the new home it describes; here
 * one screen stays put and the points are cards swiped beneath it. Each swipe pans the screen to its
 * part and lights that part, dimming the rest. Regions are in the long screen's own px (myAadhaar's is
 * 423 × 4004; other cases pass theirs as `size`).
 */
export type WalkPoint = { t: string; b: string; x: number; y: number; w: number; h: number; alt?: ReactNode };

const SCREEN_W = 423;
const SCREEN_H = 4004;
const VIEW_H = 420; /* how much of the screen the window shows (`view` for another case's own) */

export function AadhaarWalk({ points, screen, size = [SCREEN_W, SCREEN_H], view = VIEW_H, fade = false }: { points: readonly WalkPoint[]; screen: ReactNode; size?: readonly [number, number]; view?: number; fade?: boolean }) {
  const [screenW, screenH] = size;
  const row = useRef<HTMLOListElement>(null);
  const [i, setI] = useState(0);

  const go = useCallback((n: number) => {
    const card = row.current?.children[n] as HTMLElement | undefined;
    if (!row.current || !card) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.current.scrollTo({ left: card.offsetLeft - row.current.offsetLeft, behavior: still ? "auto" : "smooth" });
  }, []);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const first = el.children[0] as HTMLElement;
      const second = el.children[1] as HTMLElement;
      const step = second.offsetLeft - first.offsetLeft;
      /* the last card can't reach the left edge, so the row's end counts as it */
      const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
      setI(end ? points.length - 1 : Math.min(points.length - 1, Math.round(el.scrollLeft / step)));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    el.addEventListener("scroll", on, { passive: true });
    return () => {
      el.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, [points.length]);

  const p = points[i];
  /* the lit part sits in the middle of the window, short of running past either end of the screen */
  const top = Math.max(0, Math.min(screenH - view, p.y + p.h / 2 - view / 2));

  return (
    <div className="aa-walk lg:hidden">
      <div className="aa-walk-device">
        <div className="aa-walk-window" style={{ aspectRatio: `${screenW} / ${view}` }}>
          <div className="aa-walk-screen" style={{ aspectRatio: `${screenW} / ${screenH}`, transform: `translateY(${(-top / screenH) * 100}%)` }}>
            {screen}
            {fade ? (
              /* `fade`: each point keeps a box of its own, which only fades out and in as the screen pans */
              points.map((pt, n) =>
                pt.w ? (
                  <span
                    key={pt.t}
                    aria-hidden="true"
                    className="aa-walk-spot"
                    data-on={n === i ? "" : undefined}
                    style={{ left: `${(pt.x / screenW) * 100}%`, top: `${(pt.y / screenH) * 100}%`, width: `${(pt.w / screenW) * 100}%`, height: `${(pt.h / screenH) * 100}%` }}
                  />
                ) : null,
              )
            ) : (
              <span
                aria-hidden="true"
                className="aa-walk-spot"
                style={
                  {
                    left: `${(p.x / screenW) * 100}%`,
                    top: `${(p.y / screenH) * 100}%`,
                    width: `${(p.w / screenW) * 100}%`,
                    height: `${(p.h / screenH) * 100}%`,
                  } as CSSProperties
                }
              />
            )}
          </div>
          {/* a point with a screen of its own fades it in over the long one */}
          {points.map((pt, n) => pt.alt && <div key={pt.t} aria-hidden="true" className="aa-walk-alt" data-on={n === i ? "" : undefined}>{pt.alt}</div>)}
        </div>
      </div>
      <ol ref={row} className="aa-walk-row" tabIndex={0} aria-label="What changed, point by point">
        {points.map((pt, n) => (
          <li key={pt.t} className="aa-walk-card" data-on={n === i ? "" : undefined}>
            <h3 className="text-[22px] font-medium leading-[1.2] tracking-[-0.01em] text-white">{pt.t}</h3>
            <p className="mt-2 text-[16px] leading-[1.5] text-white/75">{pt.b}</p>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex items-center justify-between">
        <span className="font-mono text-[14px] text-white/60" aria-live="polite">
          <span className="text-[#f36609]">{i + 1}</span> / {points.length}
        </span>
        <span className="flex gap-2">
          {([[-1, "Previous point", "M12.5 5 7.5 10l5 5"], [1, "Next point", "M7.5 5l5 5-5 5"]] as const).map(([d, label, path]) => (
            <button key={d} type="button" aria-label={label} disabled={i + d < 0 || i + d >= points.length} onClick={() => go(i + d)} className="flex size-12 items-center justify-center rounded-full border border-white/25 text-white transition-opacity active:bg-white/10 disabled:opacity-30">
              <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={path} />
              </svg>
            </button>
          ))}
        </span>
      </div>
    </div>
  );
}
