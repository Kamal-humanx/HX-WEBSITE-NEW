"use client";

import { useEffect } from "react";

/**
 * Case study "other projects" cards (.am-nx), as the Work page's grid (WorksMotion):
 *  - build-in: each card unmasks upward from its bottom edge while its picture settles from a slight
 *    zoom (cards further right a beat later), then its words rise in. Scrubbed by the scroll, eased so
 *    it glides, never runs backwards, and finishes once scrolling stops with the card on screen.
 *  - hover: the stretch of the card's edge nearest the cursor lights up (--mx/--my/--spot, drawn by
 *    .am-nx::after), tinted to the card's colours (--glow, set inline per card).
 * Reduced motion: cards shown plainly, no glow tracking needed (CSS hover lift is also off).
 */
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ramp = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const smooth = (t: number) => ((t = clamp(t)), t * t * (3 - 2 * t));

export function NextMotion() {
  useEffect(() => {
    const cards = [...document.querySelectorAll<HTMLElement>(".am-nx")];
    if (!cards.length) return;

    /* border glow follows the cursor */
    const offPointer = cards.map((card) => {
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${clamp(e.clientX - r.left, 0, r.width).toFixed(0)}px`);
        card.style.setProperty("--my", `${clamp(e.clientY - r.top, 0, r.height).toFixed(0)}px`);
        card.style.setProperty("--spot", "1");
      };
      const leave = () => card.style.setProperty("--spot", "0");
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      return () => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
      };
    });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => offPointer.forEach((off) => off());

    const items = cards.map((card) => ({
      card,
      zoom: card.querySelector<HTMLElement>(".am-nx-art"),
      cap: [...card.querySelectorAll<HTMLElement>(".am-nx-logo, .am-nx-t > *, .am-nx-q, .am-nx-pill")],
      pT: 0,
      cur: -1,
    }));

    const apply = (it: (typeof items)[number]) => {
      const p = it.cur;
      const t = smooth(ramp(p, 0, 0.72));
      it.card.style.clipPath = t < 1 ? `inset(${((1 - t) * 100).toFixed(2)}% 0 0 0 round 20px)` : "";
      if (it.zoom) it.zoom.style.transform = t < 1 ? `scale(${(1 + 0.06 * (1 - t)).toFixed(4)})` : "";
      it.cap.forEach((el, j) => {
        /* each a beat after the last, every one at rest by the end (the fourth, Know More, used to stop short) */
        const a0 = Math.min(0.4 + j * 0.08, 0.6);
        const u = smooth(ramp(p, a0, Math.min(a0 + 0.5, 1)));
        el.style.transform = u < 1 ? `translateY(${(24 * (1 - u)).toFixed(1)}px)` : "";
        el.style.opacity = u < 1 ? u.toFixed(3) : "";
      });
    };

    let eraf = 0;
    const ease = () => {
      eraf = 0;
      let moving = false;
      items.forEach((it) => {
        if (it.cur < 0) return;
        const d = it.pT - it.cur;
        it.cur = Math.abs(d) < 0.0008 ? it.pT : it.cur + d * 0.07;
        if (it.cur !== it.pT) moving = true;
        apply(it);
      });
      if (moving) eraf = requestAnimationFrame(ease);
    };

    let sraf = 0;
    const paint = () => {
      sraf = 0;
      const V = window.innerHeight;
      const W = window.innerWidth;
      items.forEach((it) => {
        const r = it.card.getBoundingClientRect();
        /* a beat later the further right the card sits (one column on phones: none) */
        const col = Math.round(clamp(r.left / W) * 3) / 3;
        it.pT = Math.max(it.pT, ramp(V * 0.98 - r.top - col * V * 0.12, 0, V * 0.85));
        if (it.cur < 0) {
          it.cur = it.pT;
          apply(it);
        }
      });
      if (!eraf) eraf = requestAnimationFrame(ease);
    };

    let idle = 0;
    const settle = () => {
      const V = window.innerHeight;
      items.forEach((it) => {
        const r = it.card.getBoundingClientRect();
        if (r.top < V * 0.95 && r.bottom > 0) it.pT = 1;
      });
      if (!eraf) eraf = requestAnimationFrame(ease);
    };
    const onScroll = () => {
      if (!sraf) sraf = requestAnimationFrame(paint);
      window.clearTimeout(idle);
      idle = window.setTimeout(settle, 450);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(sraf);
      cancelAnimationFrame(eraf);
      window.clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      offPointer.forEach((off) => off());
      items.forEach(({ card, zoom, cap }) => {
        card.style.clipPath = "";
        if (zoom) zoom.style.transform = "";
        cap.forEach((el) => ((el.style.transform = ""), (el.style.opacity = "")));
      });
    };
  }, []);
  return null;
}
