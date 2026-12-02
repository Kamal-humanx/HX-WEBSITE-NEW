"use client";

import { useEffect } from "react";

/**
 * myAadhaar's motion layer, alongside CaseReveal (which handles the [data-rv] rise and unmask):
 *  - [data-in]     gets `is-in` once its top passes 90% of the screen: rules draw, the pyramid builds, the
 *                  chevrons start their run, list items and quote words step in (aadhaar.css)
 *  - [data-count]  counts up from zero the first time it shows (1.2bn, 63%, 11m 46s)
 *  - [data-scrub]  its words fill in one by one as it scrolls up the screen (the closing quote)
 * Reduced motion: everything is shown finished and nothing moves.
 */
export function AadhaarMotion() {
  useEffect(() => {
    const ins = Array.from(document.querySelectorAll<HTMLElement>("[data-in]"));
    const counts = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ins.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const format = (el: HTMLElement, v: number) => {
      if (el.dataset.fmt === "ms") {
        const s = Math.round(v);
        return `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, "0")}s`;
      }
      const dec = Number(el.dataset.dec ?? 0);
      return `${v.toFixed(dec)}${el.dataset.suf ?? ""}`;
    };
    const run = (el: HTMLElement) => {
      const to = Number(el.dataset.count);
      const t0 = performance.now();
      const dur = 1600;
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / dur);
        const e = 1 - Math.pow(1 - k, 4);
        el.textContent = format(el, to * e);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    /* the numbers start at zero only once script is running, so the page reads finished without it */
    counts.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.9) el.textContent = format(el, 0);
      else el.dataset.done = "1";
    });

    /* in view: a piece's top above 90% of the screen; one scrolled past unseen (a jump) just shows */
    let pending = [...ins, ...counts.filter((el) => !ins.includes(el))];
    const reveal = (el: HTMLElement) => {
      el.classList.add("is-in");
      if ("count" in el.dataset && !el.dataset.done) {
        el.dataset.done = "1";
        run(el);
      }
    };
    const check = () => {
      const line = window.innerHeight * 0.9;
      pending = pending.filter((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < line && r.bottom >= -1) return reveal(el), false;
        if (r.bottom < -1) {
          el.classList.add("is-in");
          if ("count" in el.dataset) el.textContent = format(el, Number(el.dataset.count));
          return false;
        }
        return true;
      });
    };

    /* [data-scrub]: its words light up one by one as it scrolls from the foot of the screen to the middle */
    const scrubs = Array.from(document.querySelectorAll<HTMLElement>("[data-scrub]")).map((el) => ({
      el,
      words: Array.from(el.querySelectorAll<HTMLElement>(":scope > span")),
    }));
    scrubs.forEach(({ el }) => el.classList.add("is-scrub"));
    const scrub = () => {
      const vh = window.innerHeight;
      scrubs.forEach(({ el, words }) => {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.88 - r.top) / (vh * 0.88 - vh * 0.35)));
        const lit = Math.round(p * words.length);
        words.forEach((w, i) => w.classList.toggle("on", i < lit));
      });
    };

    let raf = 0;
    const onScroll = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          check();
          scrub();
        });
    };
    check();
    scrub();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
