"use client";

import { useEffect, useRef } from "react";

/**
 * Homepage hero: a silent video on a loop, playing by itself with no controls (the studio's own
 * film, HumanX_Stitch_v2_Dissolve: six scenes of people with the products in their day). It fills
 * the hero's existing box (object-cover). The box is a wide strip on desktop, so the frame is held
 * a little above centre, where the faces are in every scene; on phones the box is near square, so
 * it is held right of centre, which keeps both people in the two-person scenes. The last half
 * second dissolves into the first, like the film's own scene changes, so the loop has no cut.
 * Two encodings of the same 720p frames: AV1 (about half the size) for browsers that play it,
 * H.264 for the rest. Visitors who ask for reduced motion see its first frame, still.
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
      className="absolute inset-0 size-full object-cover object-[60%_25%] md:object-[50%_25%]"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster="/videos/home-hero-v2-poster.webp"
      disablePictureInPicture
      disableRemotePlayback
      aria-label="People using apps and devices through their day, at home, in a shop and at the door"
    >
      <source src="/videos/home-hero-v2-av1.mp4" type='video/mp4; codecs="av01.0.05M.08"' />
      <source src="/videos/home-hero-v2.mp4" type="video/mp4" />
    </video>
  );
}
