"use client";

import { useEffect, useRef } from "react";

/**
 * Homepage hero: a silent video on a loop, playing by itself with no controls (the studio's own
 * film, HumanX_Stitch_v2_Dissolve, rebuilt from its raw 1080p clips in the same order, with the same
 * 0.79s crossfades and the same half-second dissolve from the end back into the start, so the loop
 * has no cut).
 *
 * The hero box only ever shows part of a 16:9 frame, so each shot was cropped on its own, before
 * the clips were joined, to keep that shot's people and product in view; nothing moves on the page.
 * Two crops of the same film:
 *  - desktop and tablet (768px up): a 1920x600 strip (3.2:1), the shape of the desktop box;
 *  - phones: a 960x960 square, the shape of the phone box (about 390x360).
 * Each comes as AV1 (smaller) for browsers that play it and H.264 for the rest. The crops never go
 * past the frame's edges, so there are no black bands. Visitors who ask for reduced motion see the
 * first frame, still.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      v.removeAttribute("autoplay");
      return;
    }
    /* some browsers hold back autoplay until the element is ready; nudge it */
    v.play().catch(() => {});
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 size-full object-cover object-center"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster="/videos/home-hero-v3-desktop-poster.webp"
      disablePictureInPicture
      disableRemotePlayback
      aria-label="People using apps and devices through their day, at home, in a shop and at the door"
    >
      <source media="(max-width: 767.98px)" src="/videos/home-hero-v3-mobile-av1.mp4" type='video/mp4; codecs="av01.0.05M.08"' />
      <source media="(max-width: 767.98px)" src="/videos/home-hero-v3-mobile.mp4" type="video/mp4" />
      <source src="/videos/home-hero-v3-desktop-av1.mp4" type='video/mp4; codecs="av01.0.08M.08"' />
      <source src="/videos/home-hero-v3-desktop.mp4" type="video/mp4" />
    </video>
  );
}
