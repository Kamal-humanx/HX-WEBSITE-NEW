"use client";

import { useEffect, useRef } from "react";

/**
 * Homepage hero: a silent video on a loop, playing by itself with no controls (the studio's own
 * film, HumanX_Stitch_v2_Dissolve: six scenes of people with the products in their day). It fills
 * the hero's existing box (object-cover). The box shows only part of the frame, so its framing follows the people
 * scene by scene (SCENES below); the classes hold the first scene's framing until that starts. The last half
 * second dissolves into the first, like the film's own scene changes, so the loop has no cut.
 * Two encodings of the same 720p frames: AV1 (about half the size) for browsers that play it,
 * H.264 for the rest. Visitors who ask for reduced motion see its first frame, still.
 */
/* Where the people are in each scene, as a fraction of the frame (x from the left, y from the top),
   and when the scene starts in the film. The hero box only ever shows part of the frame (a wide
   strip on desktop, a near-square on phones), so one fixed framing cuts faces in some scenes; the
   box is instead centred on each scene's own point. `cut` marks the film's one hard cut; the
   others are dissolves, and the framing glides across during them. */
const SCENES: { at: number; x: number; y: number; cut?: boolean }[] = [
  { at: 0, x: 0.55, y: 0.41 }, // two children on the rug
  { at: 4.9, x: 0.5, y: 0.48 }, // grandmother with her phone
  /* the shop is two shots; her face is high in the frame and her son's low, further apart than
     the desktop strip is tall, so the strip stays with her face and takes what it can of his */
  { at: 10.1, x: 0.47, y: 0.29 }, // shop, from the side: mother at the till, son in the trolley
  { at: 11.7, x: 0.44, y: 0.25 }, // shop, from the front: she pays with her phone
  { at: 16.75, x: 0.5, y: 0.42 }, // couple and the TV
  { at: 23.9, x: 0.58, y: 0.42 }, // woman on the sofa with her phone
  { at: 26.83, x: 0.45, y: 0.36, cut: true }, // parcel at the door
  { at: 31.25, x: 0.55, y: 0.41 }, // dissolving back into the first scene
];
const GLIDE = 0.9; // seconds; starts this much, halved, before a dissolve's midpoint

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;

    /* object-position that puts the scene's point in the middle of the box, as far as the frame's
       edges allow */
    const place = (i: number, glide: boolean) => {
      const sc = SCENES[i];
      const bw = v.clientWidth, bh = v.clientHeight;
      const vw = v.videoWidth || 1280, vh = v.videoHeight || 720;
      if (!bw || !bh) return;
      const scale = Math.max(bw / vw, bh / vh);
      const kx = bw / (vw * scale), ky = bh / (vh * scale); // share of the frame the box shows
      const pct = (f: number, k: number) => (k >= 0.999 ? 50 : Math.min(100, Math.max(0, ((f - k / 2) / (1 - k)) * 100)));
      v.style.transition = glide ? `object-position ${GLIDE}s ease-in-out` : "none";
      v.style.objectPosition = `${pct(sc.x, kx).toFixed(2)}% ${pct(sc.y, ky).toFixed(2)}%`;
    };
    const sceneAt = (t: number) => {
      let i = 0;
      SCENES.forEach((sc, n) => {
        if (t >= sc.at - (sc.cut ? 0 : GLIDE / 2)) i = n;
      });
      return i;
    };

    let cur = -1;
    const sync = () => {
      const i = sceneAt(v.currentTime);
      if (i === cur) return;
      /* the first placement, the hard cut and the loop's wrap back to the start do not glide */
      const glide = cur !== -1 && !SCENES[i].cut && i > cur;
      cur = i;
      place(i, glide);
    };
    const onResize = () => cur !== -1 && place(cur, false);

    type FrameVideo = HTMLVideoElement & { requestVideoFrameCallback?: (cb: () => void) => number; cancelVideoFrameCallback?: (id: number) => void };
    const fv = v as FrameVideo;
    let frameId = 0;
    const perFrame = () => {
      sync();
      frameId = fv.requestVideoFrameCallback!(perFrame);
    };
    sync();
    if (fv.requestVideoFrameCallback) frameId = fv.requestVideoFrameCallback(perFrame);
    else v.addEventListener("timeupdate", sync);
    v.addEventListener("loadedmetadata", onResize);
    window.addEventListener("resize", onResize);
    const off = () => {
      if (fv.cancelVideoFrameCallback && frameId) fv.cancelVideoFrameCallback(frameId);
      v.removeEventListener("timeupdate", sync);
      v.removeEventListener("loadedmetadata", onResize);
      window.removeEventListener("resize", onResize);
    };

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      v.removeAttribute("autoplay");
      return off;
    }
    /* some browsers hold back autoplay until the element is ready; nudge it */
    v.play().catch(() => {});
    return off;
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 size-full object-cover object-[62%_30%] md:object-[50%_30%]"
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
