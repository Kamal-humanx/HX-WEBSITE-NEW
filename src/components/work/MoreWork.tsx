import Link from "next/link";
import { WORKS } from "@/content/works";
import { WORK_LAYERS } from "@/content/workLayers";
import { CASE_STUDIES } from "@/content/caseStudies";
import { MorePick, type MoreItem } from "@/components/work/MorePick";
import "./more-work.css";

/**
 * More From HumanX (Figma 6974:69083), shared by the 2026 case studies (BIAL, myAadhaar, Apollo Momverse, Amazon Now): the
 * title and See All Work, then two dark cards of equal height: another project and an invitation to get in
 * touch. The project is picked at random on each visit (MorePick) from the projects that have a page of their
 * own, never a Coming Soon one and never the page itself. The cards build in and light their edges on hover
 * as on the Work page (NextMotion, added by each page).
 */

/* each project's logo, on the same small white glass tile: its case study's logo, or the homepage's client logo */
const LOGO: Record<string, string> = {
  /* BIAL: its case study logo with the white lettering made dark for the white tile */
  bial: "/images/work/more/bial-logo.webp",
  aadhaar: "/images/clients/aadhaar.png",
  momverse: "/images/work/apollo-momverse/wordmark-2.svg",
  /* Amazon Now: its white lettering made dark for the white tile */
  "amazon-now": "/images/work/more/amazon-now-logo.svg",
};
/* logos drawn in white (the case studies show them on dark grounds): turned dark for the white tile, their
   colours kept */
const WHITE = ["quickplay", "minitv", "hurun", "oml"];

function items(current: string): MoreItem[] {
  return WORKS.projects
    .filter((p) => p.soon === false && p.href && p.key !== current && WORK_LAYERS[p.key])
    .map((p) => {
      const c = CASE_STUDIES.find((x) => `/work/${x.slug}` === p.href);
      const src = LOGO[p.key] ?? c?.logo.img.src;
      const logo = src ? { src, invert: c?.logo.plate === true || WHITE.includes(p.key) } : undefined;
      return { key: p.key, href: p.href!, name: p.name, kind: p.cats[0] ?? "", alt: p.alt, logo, layers: WORK_LAYERS[p.key] };
    });
}

/** the contact card's mark (Figma 6953:65764): two lit spheres behind a frosted-glass X. The glass is a blurred
    copy of the spheres clipped to the X, under the X's own tint and inner light (both lighter than Figma's
    numbers, which in the browser filled the thin arms and hid the spheres); on hover both spheres drift in
    towards the X and back out when the pointer leaves (apollo.css .amx-c1/.amx-c2) */
const XPATH = "M226.187 70.3899L218.757 77.7927C208.758 87.7544 203.759 92.7352 197.547 92.7507C191.335 92.7663 186.31 87.8105 176.262 77.8989L168.542 70.2836C164.192 65.993 162.017 63.8477 159.265 62.7188C156.513 61.5898 153.458 61.5898 147.348 61.5898H135.039C120.812 61.5898 113.698 61.5898 109.279 66.0096C104.859 70.4294 104.859 77.5429 104.859 91.77V104.847C104.859 111.031 104.859 114.123 106.013 116.902C107.167 119.68 109.357 121.863 113.738 126.227L121.233 133.695C131.346 143.77 136.403 148.808 136.403 155.075C136.403 161.342 131.346 166.38 121.233 176.455L112.42 185.236C108.04 189.6 105.849 191.782 104.695 194.561C103.541 197.34 103.541 200.432 103.541 206.616V219.13C103.541 233.357 103.541 240.471 107.961 244.891C112.381 249.31 119.494 249.31 133.721 249.31H147.26C153.412 249.31 156.488 249.31 159.256 248.167C162.023 247.024 164.202 244.853 168.561 240.51L176.355 232.745L176.355 232.744C186.4 222.737 191.422 217.733 197.656 217.733C203.89 217.733 208.913 222.737 218.957 232.744L218.957 232.745L226.752 240.51C231.11 244.853 233.289 247.024 236.057 248.167C238.824 249.31 241.901 249.31 248.053 249.31H261.685C275.912 249.31 283.026 249.31 287.446 244.891C291.865 240.471 291.865 233.357 291.865 219.13V205.303C291.865 199.119 291.865 196.027 290.711 193.248C289.557 190.47 287.367 188.287 282.986 183.923L275.491 176.455C265.378 166.38 260.321 161.342 260.321 155.075C260.321 148.808 265.378 143.77 275.491 133.695L282.986 126.227C287.367 121.863 289.557 119.68 290.711 116.902C291.865 114.123 291.865 111.031 291.865 104.847V91.77C291.865 77.5429 291.865 70.4294 287.446 66.0096C283.026 61.5898 275.912 61.5898 261.685 61.5898H247.488C241.336 61.5898 238.26 61.5898 235.492 62.7332C232.725 63.8765 230.546 66.0476 226.187 70.3898L226.187 70.3899Z";

function XMark() {
  const spheres = (
    <>
      <g className="amx-c1">
        <circle cx="113.849" cy="205.691" r="80.8364" fill="url(#amx-p0)" filter="url(#amx-f0)" />
      </g>
      <g className="amx-c2">
        <circle cx="273.303" cy="75.5" r="75.5" fill="url(#amx-p1)" filter="url(#amx-f1)" />
      </g>
    </>
  );
  return (
    <svg aria-hidden="true" className="amx" viewBox="0 0 348.803 319.539" width="348.803" height="319.539" fill="none">
      <defs>
        <linearGradient id="amx-p0" x1="72.6116" y1="278.644" x2="159.32" y2="150.393" gradientUnits="userSpaceOnUse">
          <stop stopColor="#535252" />
          <stop offset="0.326389" stopColor="#905B32" />
          <stop offset="1" stopColor="#CFB57A" />
        </linearGradient>
        <linearGradient id="amx-p1" x1="335.299" y1="0" x2="204.5" y2="123.618" gradientUnits="userSpaceOnUse">
          <stop offset="0.135529" stopColor="#535252" />
          <stop offset="0.613183" stopColor="#B65DA1" />
          <stop offset="1" stopColor="#D9C4FF" />
        </linearGradient>
        <filter id="amx-f0" x="0" y="0" width="348.803" height="340" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="a" />
          <feOffset dy="1.81868" />
          <feGaussianBlur stdDeviation="5.31965" />
          <feComposite in2="a" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix values="0 0 0 0 0.49076 0 0 0 0 0.475479 0 0 0 0 0.475479 0 0 0 1 0" />
          <feBlend in2="SourceGraphic" />
        </filter>
        <filter id="amx-f1" x="0" y="-40" width="348.803" height="340" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="a" />
          <feMorphology radius="2.27335" operator="erode" in="SourceAlpha" />
          <feOffset dy="1.81868" />
          <feGaussianBlur stdDeviation="6.82006" />
          <feComposite in2="a" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix values="0 0 0 0 0.390268 0 0 0 0 0.390268 0 0 0 0 0.390268 0 0 0 1 0" />
          <feBlend in2="SourceGraphic" />
        </filter>
        {/* the glass: what is behind it frosted a touch, and split into its three colours, each magnified a little
            differently, so the spheres' edges bend and fringe through the X as in Figma (refraction, dispersion) */}
        {(["1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0", "0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0", "0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0"] as const).map((m, i) => (
          <filter key={m} id={`amx-glass${i}`} x="0" y="-40" width="348.803" height="360" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="2" />
            <feColorMatrix values={m} />
          </filter>
        ))}
        <filter id="amx-f2" x="84.5412" y="36.5898" width="226.324" height="225.721" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="-6" />
          <feGaussianBlur stdDeviation="9.5" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix values="0 0 0 0 0.61807 0 0 0 0 0.61807 0 0 0 0 0.61807 0 0 0 0.39 0" />
          <feBlend in2="BackgroundImageFix" result="e1" />
          <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="0.687189" />
          <feGaussianBlur stdDeviation="33.0195" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix values="0 0 0 0 0.982441 0 0 0 0 0.462604 0 0 0 0 0.887137 0 0 0 0.55 0" />
          <feBlend in2="shape" result="e2" />
          <feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="-13.1863" />
          <feGaussianBlur stdDeviation="25.0252" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix values="0 0 0 0 0.658099 0 0 0 0 0.38915 0 0 0 0 0.773362 0 0 0 0.55 0" />
          <feBlend in2="e2" result="e3" />
          <feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feGaussianBlur stdDeviation="20.9" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.3 0" />
          <feBlend in2="e3" result="e4" />
          <feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="5.96519" />
          <feGaussianBlur stdDeviation="6.15693" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix values="0 0 0 0 0.777663 0 0 0 0 0.777663 0 0 0 0 0.777663 0 0 0 1 0" />
          <feBlend in2="e4" result="e5" />
          <feBlend in="e5" in2="e1" />
        </filter>
        <clipPath id="amx-clip">
          <path d={XPATH} />
        </clipPath>
      </defs>
      {spheres}
      <g clipPath="url(#amx-clip)">
        <rect x="100" y="58" width="196" height="196" fill="#000" />
        <g style={{ isolation: "isolate" }}>
          <rect x="100" y="58" width="196" height="196" fill="#282828" />
          {[1.07, 1.12, 1.17].map((k, i) => (
            <g key={k} style={{ mixBlendMode: "screen" }} transform={`translate(197.7 155.45) scale(${k}) translate(-197.7 -155.45)`}>
              <g filter={`url(#amx-glass${i})`}>{spheres}</g>
            </g>
          ))}
        </g>
      </g>
      <path d={XPATH} fill="#B573AE" fillOpacity="0.35" filter="url(#amx-f2)" />
    </svg>
  );
}
export function MoreWork({ current }: { current: string }) {
  return (
    <section aria-labelledby="t-more" className="mw">
      <div className="mw-h">
        <h2 id="t-more" data-rv>
          More From HumanX
        </h2>
        <Link href="/work" data-rv className="link-arrow mw-all">
          <span className="la">See All Work</span>
          {/* eslint-disable-next-line @next/next/no-img-element -- the homepage's arrow */}
          <img className="arrow" src="/images/icons/arrow-orange.svg" alt="" width={9} height={9} />
        </Link>
      </div>
      <ul className="am-nxs">
        <li>
          <MorePick items={items(current)} />
        </li>
        <li>
          <Link href="/contact" className="am-nx am-nx-ask">
            <span className="am-nx-art">
              <XMark />
            </span>
            <span className="am-nx-q">Have a project <br />in mind?</span>
            <span className="am-nx-pill">
              Contact Us
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/icons/arrow-white-sm.svg" alt="" width={11} height={11} />
            </span>
          </Link>
        </li>
      </ul>
    </section>
  );
}
