"use client";

import Link from "next/link";
import { useLayoutEffect, useState, type CSSProperties } from "react";
import type { WorkCardLayers } from "@/content/workLayers";

/**
 * More From HumanX's project card (MoreWork.tsx), one of the projects that have a page of their own, picked at
 * random on each visit (not the one shown last time, when there is a choice). The page arrives with the first
 * project's words and no pictures; the pick is made before the browser first paints the page, and only the
 * picked project's pictures load. The card keeps the same boxes whichever project it shows, so NextMotion's
 * build-in and edge light carry on working.
 */
export type MoreItem = {
  key: string;
  href: string;
  name: string;
  kind: string;
  alt: string;
  /** invert: the logo is drawn in white, so it is turned dark for the white tile */
  logo?: { src: string; invert?: boolean };
  layers: WorkCardLayers;
};

const SEEN = "hx-more-seen";
const A = "/images/work/apollo-momverse";

/* every box placed in Figma pixels of the card's 910-wide frame, as --p */
const px = (n: number) => `calc(${n} * var(--p))`;

/** a positioned box; `crop` places the picture inside it as Figma's image crop does (left, top, width, height in %) */
function Layer({ src, x, y, w, h, crop, className, style }: { src?: string; x: number; y: number; w: number; h: number; crop?: [number, number, number, number]; className?: string; style?: CSSProperties }) {
  return (
    <span className={`nxl${className ? ` ${className}` : ""}`} style={{ left: px(x), top: px(y), width: px(w), height: px(h), ...style }}>
      {src && (
        // eslint-disable-next-line @next/next/no-img-element -- a crop of a Figma layer, sized by its box
        <img src={`${A}/${src}`} alt="" loading="eager" decoding="async" style={crop ? { left: `${crop[0]}%`, top: `${crop[1]}%`, width: `${crop[2]}%`, height: `${crop[3]}%` } : undefined} className={crop ? "nxl-crop" : undefined} />
      )}
    </span>
  );
}

/* BIAL's picture, rebuilt from its Figma layers (6974:69156) so that only the mockups (.am-nx-mk) rise on hover
   while the panel stays put: a 479 x 378 panel with a 9.5px dark rim; its ground and mockups placed from the
   panel's outer corner, so inside the rim each sits 9.52 further up and left */
function BialArt({ show }: { show: boolean }) {
  return (
    <span className="am-nx-art nxp nxp-bial">
      <span className="nxp-bg" />
      <span className="am-nx-mk">
        {show && (
          <>
            {/* the phone (70% opaque, as Figma), its frame then its screen */}
            <span className="nxl" style={{ left: px(149.82), top: px(68.48), width: px(207.89), height: px(448.29), opacity: 0.7 }}>
              <Layer src="nx-phone.webp" x={-7.21} y={-14.44} w={223.37} h={480.27} crop={[-95.18, -10.74, 400.42, 121.27]} className="nxl-shade" />
              <Layer src="nx-bial-screen.webp" x={-0.03} y={0} w={208.08} h={341.22} crop={[-0.04, 0, 100.08, 94.97]} />
            </span>
            <Layer src="nx-bial-care.webp" x={273.48} y={111.48} w={168.37} h={76.34} style={{ borderRadius: px(7.13) }} />
            <Layer src="nx-bial-ezpass.webp" x={28.58} y={207.48} w={237.08} h={92.89} style={{ borderRadius: px(11.09) }} />
          </>
        )}
      </span>
    </span>
  );
}

/** a thumbnail's layers, in % of its 912 x 640 box */
function Pics({ layers }: { layers: WorkCardLayers["layers"] }) {
  return layers.map((l) => (
    // eslint-disable-next-line @next/next/no-img-element -- the Work page's own layer files, placed in %
    <img key={l.src} src={l.src} alt="" loading="eager" decoding="async" style={{ left: `${l.x}%`, top: `${l.y}%`, width: `${l.w}%`, height: `${l.h}%` }} />
  ));
}

/* any other project: its Work page thumbnail in the same panel, filling the window inside the rim (460 x 359)
   edge to edge, trimmed a little at the sides; its ground stays put and the rest rises on hover, as BIAL's */
const BOX = { left: px(-25.77), top: px(0), width: px(511.5), height: px(358.96) };
function ThumbArt({ L, show }: { L: WorkCardLayers; show: boolean }) {
  return (
    <span className="am-nx-art nxp nxp-wk" style={{ background: L.bg ?? undefined }}>
      <span className="nxp-bg nxp-box" style={BOX}>
        {show && <Pics layers={L.layers.filter((l) => l.d === 0)} />}
        {L.overlay && <span className="nxp-ov" style={{ background: L.overlay }} />}
      </span>
      <span className="am-nx-mk">
        <span className="nxp-box" style={BOX}>
          {show && <Pics layers={L.layers.filter((l) => l.d > 0)} />}
        </span>
      </span>
    </span>
  );
}

function Logo({ logo, show }: { logo: MoreItem["logo"]; show: boolean }) {
  return (
    <span className="am-nx-logo mw-tile">
      {/* eslint-disable-next-line @next/next/no-img-element -- a logo, sized by its tile */}
      {show && logo && <img src={logo.src} alt="" loading="eager" decoding="async" className={logo.invert ? "mw-inv" : undefined} />}
    </span>
  );
}

export function MorePick({ items }: { items: MoreItem[] }) {
  const [i, setI] = useState<number | null>(null);

  useLayoutEffect(() => {
    let last: string | null = null;
    try {
      last = sessionStorage.getItem(SEEN);
    } catch {}
    const pool = items.map((_, k) => k).filter((k) => items.length < 2 || items[k].key !== last);
    const k = pool[Math.floor(Math.random() * pool.length)] ?? 0;
    try {
      sessionStorage.setItem(SEEN, items[k].key);
    } catch {}
    setI(k);
  }, [items]);

  if (!items.length) return null;
  const p = items[i ?? 0];
  const show = i !== null;
  const bial = p.key === "bial";
  return (
    <>
      {/* phones: the project as the Work page's phone cards show it: its thumbnail (BIAL's without the aeroplane
          behind the phone, on the desktop card's lilac ground), the name, then its category in mono */}
      <Link href={p.href} className="am-wk">
        <span role="img" aria-label={p.alt} className={`am-wk-media${bial ? " am-wk-bial" : ""}`} style={bial ? undefined : { background: p.layers.bg ?? undefined }}>
          {show && <Pics layers={bial ? p.layers.layers.filter((l) => !l.src.includes("bial-plane")) : p.layers.layers} />}
        </span>
        <span className="am-wk-cap">
          <span className="am-wk-n">{p.name}</span>
          <span className="am-wk-c">{p.kind}</span>
        </span>
      </Link>
      <Link href={p.href} className="am-nx link-arrow">
        {bial ? <BialArt show={show} /> : <ThumbArt L={p.layers} show={show} />}
        <Logo logo={p.logo} show={show} />
        <span className="am-nx-t">
          <span className="am-nx-k">{p.kind}</span>
          <span className="am-nx-n">{p.name}</span>
          <span className="am-nx-more">
            <span className="la">Know More</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="arrow" src="/images/icons/arrow-orange.svg" alt="" width={11} height={11} />
          </span>
        </span>
      </Link>
    </>
  );
}
