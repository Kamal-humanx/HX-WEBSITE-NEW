import Link from "next/link";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { CaseImage } from "@/components/CaseImage";
import { CaseChapterNav } from "@/components/work/CaseChapterNav";
import { CaseFlush } from "@/components/work/CaseFlush";
import { AadhaarWalk } from "@/components/work/AadhaarWalk";
import { WORKS } from "@/content/works";
import { WORK_LAYERS } from "@/content/workLayers";

/**
 * Apollo Momverse, rebuilt from scratch in BIAL's 2026 case study language, as a white page
 * (/work/apollo-momverse). Structure, sizes and motion follow BialCase.tsx and bial.css; colours are light.
 * Content: the old live page's copy (caseStudies.ts, "apollo-momverse"), word for word. Only one "How might
 * we": the main question. The three pillars are named as plain headings where the old page asked them again.
 * Figma "Apollo Momverse" (6875:28449) is a loose guide for layout only; its placeholder copy is not used.
 * After "Support every step of the way" the folds are samagra's (MomverseCase.tsx), copied with am- classes.
 */

const A = "/images/work/apollo-momverse";
type V = CSSProperties & Record<`--${string}`, string | number>;

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "discovery", label: "Discovery" },
  { id: "insight", label: "Insight" },
  { id: "strategy", label: "Strategy" },
  { id: "solution", label: "Solution" },
  { id: "impact", label: "Impact" },
];

const FACTS = [
  ["Industry", "Healthcare"],
  ["Client", "Apollo 247"],
  ["Platform", "Phone and web"],
  ["Services", "UI/UX · Development"],
] as const;

/* the three mothers, in the Figma frame's order; the middle card stands tallest. h: card height in the 1920 frame;
   pic: the photo's box inside the card, in % (left, top, width, height), as Figma crops it */
const VOICES = [
  { who: "Mother to be", q: "I was first to get pregnant in my friend circle and felt like there are too many outdated opinions from older generations.", note: "Lack of relatable support.", img: "voice-1.webp", h: 446, pic: [0, -9.1, 100.5, 133.3] },
  { who: "Mother to be", q: "I don’t trust any information that does not come from my doctor. Others giving opinions just overwhelms me.", note: "Overwhelmed by opinions.", img: "voice-2.webp", h: 566, pic: [-20.1, -13.6, 125.3, 130.4] },
  { who: "Mother to a 4yr old", q: "I want to be a good mother to both my children and need reassurance every now and then that I am doing a good job.", note: "A desire to excel in a new role.", img: "voice-3.webp", h: 508, pic: [0, -4.1, 100, 116.2] },
];

/* each pillar, with the picture and line samagra gave it on the current page */
const PILLARS = [
  { t: "Personalise the experience", b: "Tools and products tailored to each stage.", img: "pillar-stage.webp", w: 800, h: 800, alt: "The app’s pregnancy ring, at week 17" },
  { t: "Enhance credibility", b: "Expert-backed credible content to ease anxieties.", img: "pillar-doc.webp", w: 882, h: 1182, alt: "A doctor from the Momverse community" },
  { t: "Make content consumable", b: "Delivered in formats that are easy to consume.", img: "pillar-baby.webp", w: 1000, h: 1000, alt: "A laughing baby, from the Momverse name generator" },
];

/* the statement under the X: its words go from muted to full ink as it scrolls up (AadhaarMotion's data-scrub) */
const STATEMENT = "Motherhood comes with anxiety, from content overload to isolation. Apollo Momverse is built to ease that.";

/* the client's words, all in the one (full) ink */
const QUOTE = "HumanX team’s UI/UX is sharp, the development was relentless, and their project management capability is seamless. As a result, their team will build you a damn good product. If you want a product that actually works and drives growth for your business, these are your people.";

const SHIFTS = [
  ["Hassle of finding the right info", "Find stage-specific information"],
  ["Lack of trust in online information", "Leverage Apollo doctors"],
  ["Anxiety about the unknown", "Support from the community"],
] as const;
/* grey to orange, on white */
const CHEV = ["#e2e0de", "#dccfc7", "#d8beb0", "#d6ad99", "#d69b82", "#d8896a", "#dc7752", "#e2683b", "#ea6224", "#f36609"];

/* the other project (Figma 6974:69155), measured in the card's own 910-wide frame (--p) */
const NEXT = { href: "/work/bengaluru-international-airport", kind: "Impact", name: "Bengaluru International Airport", logo: "next-tile-bial.webp" } as const;

/* ---------------------------------------------------------------- pieces */

/* ---------------------------------------------------------------- samagra's pieces, for the folds after "Support every step of the way" */
/** a screen cropped to the part being described: `y` is where the crop starts, % of the screen's height */
function Screen({ f, w, h, y = 0, alt, sizes = "(min-width: 1024px) 23vw, 80vw", children }: { f: string; w: number; h: number; y?: number; alt: string; sizes?: string; children?: ReactNode }) {
  return (
    <figure className="am-screen">
      <CaseImage src={`${A}/${f}.webp`} width={w} height={h} alt={alt} sizes={sizes} style={{ translate: `0 -${y}%` }} />
      {children}
    </figure>
  );
}
function ANote({ t, b }: { t: string; b: string }) {
  return (
    <div className="am-note">
      <h3>{t}</h3>
      <p>{b}</p>
    </div>
  );
}
function Chapter({ id, children }: { id: string; children: ReactNode }) {
  return <h2 id={id} data-rv className="am-chap">{children}</h2>;
}
/** the frame's long phone, a note beside each part; phones get each note with its own part of the screen.
    `at`: the note's top, `y`: where the phones' crop starts (% of the picture's height), `ar`: the crop's shape */
type LongNote = { t: string; b: string; at: number; side: "l" | "r"; y: number; ar: number; pic?: ReactNode };
function Long({ id, f, w, h, alt, notes, fit }: { id: string; f: string; w: number; h: number; alt: string; notes: LongNote[]; fit?: boolean }) {
  /* phones: BIAL's walk-through, one screen with the part each note is about lit, the notes swiped beneath it.
     AadhaarWalk works in a 424-wide screen; each note's part starts at its crop (`y`) and is as tall as its crop's shape */
  const k = 424 / w;
  const H = Math.round(h * k);
  const points = notes.map((n) =>
    n.pic
      ? { t: n.t, b: n.b, x: 0, y: 0, w: 0, h: 0, alt: <div className="am-walk-alt">{n.pic}</div> }
      : { t: n.t, b: n.b, x: 10, y: Math.round((n.y / 100) * H) + 6, w: 404, h: Math.min(560, Math.round(424 / n.ar) - 12) },
  );
  return (
    <div className="am-long" data-walk="" data-fit={fit ? "" : undefined}>
      <figure className="am-screen" data-rv><CaseImage src={`${A}/${f}`} width={w} height={h} alt={alt} sizes="(min-width: 1024px) 23vw, 92vw" /></figure>
      <ol id={id}>
        {notes.map((n) => (
          <li key={n.t} data-rv data-side={n.side} style={{ "--at": n.at, "--y": n.y, "--ar": n.ar } as V}>
            {n.pic}
            <ANote t={n.t} b={n.b} />
            {!n.pic && <div aria-hidden="true" className="am-crop"><CaseImage src={`${A}/${f}`} width={w} height={h} alt="" sizes="92vw" /></div>}
          </li>
        ))}
      </ol>
      <AadhaarWalk size={[424, H]} view={620} fade points={points} screen={<CaseImage src={`${A}/${f}`} width={w} height={h} alt={alt} sizes="92vw" className="block h-auto w-full" />} />
    </div>
  );
}


/* right-hand blocks whose longest line meets the right edge (CaseFlush) */
const FLUSH = [".ap-head > .ap-mono", ".ap-two > .ap-mono", ".am-head > .am-mono:not(:first-child)", "#solution .am-long > ol > li:nth-child(2) > .am-note", "#credibility .am-long > ol > li:nth-child(3) > .am-note", ".am-art > div:nth-child(4) > .am-note"];
const FLUSH_GROUPS = [".am-shifts strong"];

/* ---------------------------------------------------------------- the other project's picture, rebuilt from its
   Figma layers (6974:69156) so that only the mockups (.am-nx-mk) rise on hover while the panel stays put.
   Every box is placed in Figma pixels of the panel's inside (inside its dark rim), as --p */
const px = (n: number) => `calc(${n} * var(--p))`;
/** a positioned box; `crop` places the picture inside it as Figma's image crop does (left, top, width, height in %) */
/* the card's layers load with the page (about 100 KB): lazy, they could still be on their way the first time someone scrolls straight down */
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
function BialArt() {
  /* Figma 6974:69156: a 479 x 378 panel with a 9.5px dark rim; its ground and mockups placed from the panel's
     outer corner, so inside the rim each sits 9.52 further up and left */
  return (
    <span className="am-nx-art nxp nxp-bial">
      <span className="nxp-bg" />
      <span className="am-nx-mk">
        {/* the phone (70% opaque, as Figma), its frame then its screen */}
        <span className="nxl" style={{ left: px(149.82), top: px(68.48), width: px(207.89), height: px(448.29), opacity: 0.7 }}>
          <Layer src="nx-phone.webp" x={-7.21} y={-14.44} w={223.37} h={480.27} crop={[-95.18, -10.74, 400.42, 121.27]} className="nxl-shade" />
          <Layer src="nx-bial-screen.webp" x={-0.03} y={0} w={208.08} h={341.22} crop={[-0.04, 0, 100.08, 94.97]} />
        </span>
        <Layer src="nx-bial-care.webp" x={273.48} y={111.48} w={168.37} h={76.34} style={{ borderRadius: px(7.13) }} />
        <Layer src="nx-bial-ezpass.webp" x={28.58} y={207.48} w={237.08} h={92.89} style={{ borderRadius: px(11.09) }} />
      </span>
    </span>
  );
}

/** the contact card's mark (Figma 6953:65764): two lit spheres behind a frosted-glass X. The glass is a blurred
    copy of the spheres clipped to the X, under the X's own tint and inner light (both lighter than Figma's
    numbers, which in the browser filled the thin arms and hid the spheres); on hover both spheres drift in
    towards the X and back out when the pointer leaves (apollo.css .amx-c1/.amx-c2) */
const XPATH = "M226.187 70.3899L218.757 77.7927C208.758 87.7544 203.759 92.7352 197.547 92.7507C191.335 92.7663 186.31 87.8105 176.262 77.8989L168.542 70.2836C164.192 65.993 162.017 63.8477 159.265 62.7188C156.513 61.5898 153.458 61.5898 147.348 61.5898H135.039C120.812 61.5898 113.698 61.5898 109.279 66.0096C104.859 70.4294 104.859 77.5429 104.859 91.77V104.847C104.859 111.031 104.859 114.123 106.013 116.902C107.167 119.68 109.357 121.863 113.738 126.227L121.233 133.695C131.346 143.77 136.403 148.808 136.403 155.075C136.403 161.342 131.346 166.38 121.233 176.455L112.42 185.236C108.04 189.6 105.849 191.782 104.695 194.561C103.541 197.34 103.541 200.432 103.541 206.616V219.13C103.541 233.357 103.541 240.471 107.961 244.891C112.381 249.31 119.494 249.31 133.721 249.31H147.26C153.412 249.31 156.488 249.31 159.256 248.167C162.023 247.024 164.202 244.853 168.561 240.51L176.355 232.745L176.355 232.744C186.4 222.737 191.422 217.733 197.656 217.733C203.89 217.733 208.913 222.737 218.957 232.744L218.957 232.745L226.752 240.51C231.11 244.853 233.289 247.024 236.057 248.167C238.824 249.31 241.901 249.31 248.053 249.31H261.685C275.912 249.31 283.026 249.31 287.446 244.891C291.865 240.471 291.865 233.357 291.865 219.13V205.303C291.865 199.119 291.865 196.027 290.711 193.248C289.557 190.47 287.367 188.287 282.986 183.923L275.491 176.455C265.378 166.38 260.321 161.342 260.321 155.075C260.321 148.808 265.378 143.77 275.491 133.695L282.986 126.227C287.367 121.863 289.557 119.68 290.711 116.902C291.865 114.123 291.865 111.031 291.865 104.847V91.77C291.865 77.5429 291.865 70.4294 287.446 66.0096C283.026 61.5898 275.912 61.5898 261.685 61.5898H247.488C241.336 61.5898 238.26 61.5898 235.492 62.7332C232.725 63.8765 230.546 66.0476 226.187 70.3898L226.187 70.3899Z";
/* phones: BIAL as the Work page's grid shows it: its thumbnail (from its layers, still, without the aeroplane
   behind the phone, on the desktop card's lilac ground), the name, then its category in mono */
function WorkCard() {
  const p = WORKS.projects.find((x) => x.key === "bial")!;
  const L = WORK_LAYERS.bial;
  return (
    <Link href={NEXT.href} className="am-wk">
      <span role="img" aria-label={p.alt} className="am-wk-media am-wk-bial">
        {L.layers.filter((l) => !l.src.includes("bial-plane")).map((l) => (
          // eslint-disable-next-line @next/next/no-img-element -- the Work page's own layer files, placed in %
          <img key={l.src} src={l.src} alt="" style={{ left: `${l.x}%`, top: `${l.y}%`, width: `${l.w}%`, height: `${l.h}%` }} />
        ))}
      </span>
      <span className="am-wk-cap">
        <span className="am-wk-n">{p.name}</span>
        <span className="am-wk-c">{p.cats.join(" · ")}</span>
      </span>
    </Link>
  );
}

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

export function ApolloCase() {
  return (
    <div className="ap">
      <CaseFlush blocks={FLUSH} groups={FLUSH_GROUPS} />
      {/* =================== 1 / Hero =================== */}
      <section aria-labelledby="case-title" className="ap-hero">
        <span aria-hidden="true" className="ap-glow" />
        <h1 id="case-title" data-rv className="ap-title">Apollo<br /> Momverse</h1>
        <figure data-rv className="ap-hero-pic">
          <CaseImage src={`${A}/group-1707480934.webp`} width={3088} height={2833} priority sizes="(min-width: 1024px) 50vw, 92vw" alt="Momverse on phone and web: your personalised companion for all things parenting" />
        </figure>
        <div className="ap-hero-foot">
          <nav aria-label="Breadcrumb">
            <ol className="ap-crumb">
              <li><Link href="/">Home</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link href="/work">Work</Link></li>
              <li aria-hidden="true">›</li>
              <li aria-current="page">Apollo Momverse</li>
            </ol>
          </nav>
          <p data-rv className="ap-sub">Companion for all things parenting</p>
        </div>
        <dl className="ap-facts">
          {FACTS.map(([k, v]) => (
            <div key={k} data-rv>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="ap-body">
        <div className="ap-nav"><CaseChapterNav items={NAV} tone="light" /></div>

        {/* =================== 2 / Overview =================== */}
        <section id="overview" aria-label="Overview" className="ap-col ap-over">
          <div className="ap-lead">
            <p data-rv>Designed as a content-first platform, Momverse brings the Apollo ecosystem to mothers: access to Apollo doctors, expert-reviewed articles and essential products, all in one place.</p>
            <p data-rv>The goal was twofold: reduce anxiety at every stage of motherhood, and drive engagement through relevant content, community and commerce, with support every step of the way.</p>
          </div>
          {/* the stages of motherhood as four figures, the second one lit */}
          <CaseImage data-rv className="ap-over-pic" src={`${A}/mothers-figures.webp`} width={1093} height={377} alt="" sizes="(min-width: 1024px) 27vw, 80vw" />
        </section>

        {/* =================== 3 / The X mark and the statement =================== */}
        <section id="challenge" aria-label="The challenge" className="ap-col ap-state">
          {/* eslint-disable-next-line @next/next/no-img-element -- the frame's glowing X (Figma 6881:36874), glow included */}
          <img src={`${A}/x-mark.webp`} alt="" aria-hidden="true" width={1416} height={1412} className="ap-mark" />
          <p data-scrub="">{STATEMENT.split(" ").map((w, i) => (<Fragment key={i}><span>{w}</span>{" "}</Fragment>))}</p>
        </section>

        {/* =================== Discovery: the mothers we spoke to, each with what we took from her =================== */}
        <section id="discovery" aria-labelledby="t-voice" className="ap-col ap-sec">
          <h2 id="t-voice" data-rv className="ap-h2">We interviewed mothers <br />at different stages.</h2>
          <ol className="ap-voices">
            {VOICES.map((v, i) => (
              <li key={v.img} data-rv style={{ "--i": i } as V}>
                <figure className="ap-card" style={{ height: `calc(${v.h} * var(--u))` }}>
                  <div className="ap-card-pic" style={{ left: `${v.pic[0]}%`, top: `${v.pic[1]}%`, width: `${v.pic[2]}%`, height: `${v.pic[3]}%` }}>
                    <CaseImage src={`${A}/${v.img}`} width={1086} height={1448} alt="" sizes="(min-width: 1024px) 24vw, 80vw" />
                  </div>
                  <span className="ap-chip">{v.who}</span>
                  <blockquote>“{v.q}”</blockquote>
                </figure>
                <p className="ap-insight">Insight</p>
                <p className="ap-take"><span>0{i + 1}</span>{v.note}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* =================== Insight: one thought set across two columns, as the Figma frame =================== */}
        <section id="insight" aria-labelledby="t-hmw" className="ap-col ap-sec ap-ins">
          <p data-rv className="ap-mono ap-split">Armed with these insights, we set out to create an experience that is both comforting and empowering. From easing anxieties with expert-backed credible content, to creating a supportive ecosystem of tools and products tailored to each stage and delivered in formats that are easy to consume, every element was thoughtfully designed with user intent in mind.</p>
          {/* =================== The one question =================== */}
          <div className="ap-hmw">
            <p data-rv className="ap-eye">How might we</p>
            <h2 id="t-hmw" data-rv className="ap-q">Go from anxious parenting to happy parenting?</h2>
          </div>
        </section>

        {/* =================== Pillars =================== */}
        <section id="strategy" aria-labelledby="t-pil" className="ap-col ap-sec">
          <div className="ap-head">
            <h2 id="t-pil" data-rv className="ap-h2">The 3 pillars of Apollo Momverse</h2>
            <p data-rv className="ap-mono">These 3 points then became the pillars around which all our interventions are designed. We followed these pillars while designing the platform that would be applicable across multiple stages of motherhood.</p>
          </div>
          {/* samagra's pictures for the pillars, each in the drop from Momverse's own logo */}
          <ol className="ap-pillars">
            {PILLARS.map((p, i) => (
              <li key={p.t} data-rv style={{ "--i": i } as V}>
                <figure><CaseImage src={`${A}/${p.img}`} width={p.w} height={p.h} alt={p.alt} sizes="(min-width: 1024px) 19vw, 40vw" /></figure>
                <h3>{p.t}</h3>
                <p>{p.b}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* =================== Every step of the way: the app's pregnancy ring, its stages round it, the rings turning slowly =================== */}
        <section aria-labelledby="t-step" className="ap-stages" data-in="">
          <h2 id="t-step">Support every step of the way</h2>
          <div>
            <svg viewBox="0 0 1200 1200" fill="none" aria-hidden="true">{[330, 440, 560].map((v, i) => <circle key={v} cx="600" cy="600" r={v} stroke="#fff" strokeOpacity={0.75 - i * 0.18} strokeWidth="1.5" strokeDasharray={i === 1 ? "2 10" : undefined} strokeLinecap="round" />)}</svg>
            <CaseImage src={`${A}/stage-ring.webp`} width={880} height={880} alt="The app’s pregnancy ring, at week 17" sizes="(min-width: 1024px) 34vw, 80vw" />
            <ul>{["Preconception", "Pregnancy", "Birth"].map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </section>

        {/* =================== Personalise =================== */}
        <section id="solution" aria-labelledby="t-per" className="am-col am-sec">
          <Chapter id="t-per">Personalising<br /> the experience</Chapter>
          <Long
            id="sw-per" f="home-long.webp" w={1080} h={4185}
            alt="Momverse home screen: the user’s week of pregnancy, recommended checkups and upcoming weekly changes"
            notes={[
              { t: "Personalised to stage", b: "Quick glance at everything the user needs to know about where they are in the journey", at: 14, side: "l", y: 10.8, ar: 0.86 },
              { t: "Curated checkups for relevant stage", b: "Leveraging the power of the Apollo universe and recommending relevant and timely checkups", at: 50, side: "r", y: 47.8, ar: 0.98 },
              { t: "Know what’s next in your personal journey", b: "Not only does the user know their current stage, they can also prepare for the next", at: 77, side: "l", y: 75.4, ar: 1.62 },
            ]}
          />
        </section>

      {/* =================== Web stories, as the other folds: the screen on the column's centre, its words on one
          side and This Week's Guide on the other =================== */}
      <section aria-labelledby="t-story" className="am-col am-sec">
        <div className="am-long am-story">
          <figure className="am-screen" data-rv><CaseImage src={`${A}/web-stories-mobile-translucent-bg.webp`} width={1440} height={3201} alt="A Momverse web story, full screen on the phone: Nutrition in Pregnancy" sizes="(min-width: 1024px) 23vw, 92vw" /></figure>
          <ol>
            <li data-rv data-side="l" style={{ "--at": 22 } as V}>
              <div className="am-note">
                <h3 id="t-story">Web stories: what’s next for you</h3>
                <p>A deliberate shift from long articles to bite-sized, scrollable content for busy moms</p>
              </div>
            </li>
            <li data-rv data-side="r" style={{ "--at": 40 } as V}>
              <CaseImage className="am-guide" src={`${A}/frame-1814106651.webp`} width={1689} height={1581} alt="This Week’s Guide card with stories on my baby, my exercises and my body" sizes="(min-width: 1024px) 20vw, 70vw" />
            </li>
          </ol>
        </div>
      </section>

      {/* =================== Formats =================== */}
      <section aria-labelledby="t-for" className="am-band">
        <h2 id="t-for" data-rv>Content formats that elevate the Momverse experience</h2>
        {/* the middle two taller, the outer two a pair behind them */}
        <div data-rv className="am-fan">
          {([["fan2-tools.webp", 935, 2400, "Tools and trackers"], ["fan2-article.webp", 1080, 2400, "Article guides"], ["fan2-video.webp", 944, 2400, "Video guides"], ["fan2-stage.webp", 928, 2400, "Stage based content"]] as const).map(([f, w, h, s]) => (
            <figure key={f}>
              <CaseImage src={`${A}/${f}`} width={w} height={h} alt="" sizes="23vw" />
              <figcaption>{s}</figcaption>
            </figure>
          ))}
        </div>
        {/* phones: the same four as whole screens, one per slide, swiped */}
        <ul id="sw-for">
          {([["fmt-tools.webp", 1080, 2340, "Tools and trackers"], ["fmt-article.webp", 1080, 2340, "Article guides"], ["fmt-video.webp", 1080, 2340, "Video guides"], ["fmt-stage.webp", 1080, 2340, "Stage based content"]] as const).map(([f, w, h, s]) => (
            <li key={f}>
              <div><CaseImage src={`${A}/${f}`} width={w} height={h} alt="" sizes="70vw" /></div>
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </section>

        {/* =================== Credibility =================== */}
        <section id="credibility" aria-labelledby="t-cre" className="am-col am-sec">
          <Chapter id="t-cre">Enhancing credibility</Chapter>
          <Long
            id="sw-cre" f="doctor-long.webp" w={1080} h={3933}
            alt="Momverse home screen: ask a doctor, then a symptom checker"
            notes={[
              { t: "Ask a doctor", b: "Entry points to communities in which questions are exclusively answered by Apollo doctors", at: 15, side: "l", y: 7.6, ar: 0.7 },
              { t: "Check your symptoms", b: "For when a user is anxious about the symptoms they are facing.", at: 70, side: "l", y: 55, ar: 0.7 },
              { t: "Spotlight on doctors and mothers", b: "Providing social proof to encourage users to be a part of the Momverse community", at: 20, side: "r", y: 0, ar: 1, pic: (
                <div className="am-star">
                  <CaseImage src={`${A}/star-doctor.webp`} width={500} height={830} alt="Dr Pooja Shah, gynaecologist, one of the community’s stars" sizes="(min-width: 1024px) 18vw, 70vw" />
                  <CaseImage src={`${A}/star-posts.webp`} width={900} height={200} alt="120+ posts by moms, 100+ posts by doctors" sizes="(min-width: 1024px) 18vw, 70vw" />
                </div>
              ) },
            ]}
          />
        </section>


      <section aria-labelledby="t-com" className="am-comm">
        <div className="am-col">
          <div className="am-head">
            <h2 id="t-com" data-rv className="am-h2">Community</h2>
            <p data-rv className="am-mono">A Momverse platform for users to connect with other moms and doctors, with posts and topics categorised according to stage.</p>
          </div>
          {/* the cards are set again in type from the app's own community screens, so they stay sharp */}
          <div className="am-hub" data-in="">
            <svg viewBox="0 0 1400 1400" fill="none" aria-hidden="true">{[330, 470, 610, 690].map((r, i) => <circle key={r} cx="700" cy="700" r={r} stroke="#7f86e6" strokeOpacity={0.5 - i * 0.1} strokeWidth="1.5" strokeDasharray={i % 2 ? "2 11" : undefined} strokeLinecap="round" />)}</svg>
            <figure className="am-screen"><CaseImage src={`${A}/non-onboarded-non-logged-in-2.webp`} width={810} height={1756} alt="Momverse community: a safe space to connect with moms just like you" sizes="(min-width: 1024px) 22vw, 80vw" /></figure>
            {/* phones: the feed opens with its own banner */}
            <figure className="am-safe"><CaseImage src={`${A}/safe-space.webp`} width={810} height={444} alt="A safe space to connect with moms just like you" sizes="92vw" /></figure>
            <ol>
              <li style={{ "--i": 0 } as V}>
                <h3>Smart feed that caters to topics and posts that the user cares about</h3>
                <div className="am-card">
                  <p className="am-tabs"><b>All Posts</b><span>Popular Posts</span><span>Latest Posts</span></p>
                  <div className="am-line"><CaseImage src={`${A}/av-mom.webp`} width={80} height={80} alt="" sizes="60px" /><p><b>Anonymous</b><br />From a mom to be</p></div>
                  <p><b>Facing some back pain</b></p>
                </div>
              </li>
              <li style={{ "--i": 1 } as V}>
                <h3>Posts and responses by expert doctors</h3>
                <div className="am-card">
                  <div className="am-line"><CaseImage src={`${A}/av-doctor.webp`} width={76} height={76} alt="" sizes="60px" /><p><b>Dr Pratibha Kanavi commented</b> on your post: This was very insightful…</p></div>
                </div>
              </li>
              <li style={{ "--i": 2 } as V}>
                <h3>Anonymous posting for those hard to talk about topics</h3>
                <div className="am-card am-ask">
                  <p className="am-field">Is eating fish bad for pregnancy<i aria-hidden="true" /></p>
                  <p className="am-anon">Post anonymously<span aria-hidden="true" /></p>
                </div>
              </li>
              <li style={{ "--i": 3 } as V}>
                <h3>Interest and stage relevant article and product prompts</h3>
                <div className="am-card">
                  <div className="am-line"><CaseImage src={`${A}/av-belly.webp`} width={240} height={240} alt="" sizes="60px" /><p>Here is a new post trending in the topic <b>Stages of Pregnancy</b></p></div>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>


        {/* =================== Consumable =================== */}
        <section id="consumable" aria-labelledby="t-con" className="am-col am-sec">
          <Chapter id="t-con">Making content consumable</Chapter>
          <div className="am-art">
            <div data-rv>
              <ANote t="Jump to relevant sections with article guides" b="For quick access to sections of an article that are relevant to the user" />
              <CaseImage className="am-sheet" src={`${A}/in-this-article-bottom-sheet.webp`} width={1090} height={1142} alt="In this article: a bottom sheet listing the article’s sections" sizes="(min-width: 1024px) 23vw, 80vw" />
            </div>
            <div data-rv><Screen f="full-scroll-view" w={1080} h={2400} alt="A Momverse article, full length" /></div>
            <div data-rv><Screen f="cluster-page" w={1080} h={2400} alt="Momverse topic page with quick tips for the user’s stage" /></div>
            <div data-rv><ANote t="Quick relevant stage based tips" b="For all those times that the user has just a few minutes to read up, all they need is to go through these tips" /></div>
          </div>
        </section>

        <section aria-labelledby="t-rev" className="am-col am-sec am-rev">
          <div className="am-head">
            <h2 id="t-rev" data-rv className="am-h2">Revenue through relevance</h2>
            <p data-rv className="am-mono">The focus is to showcase curated content with subtle hints at relevant commerce. The user can then choose to buy products or book an appointment with a doctor specifically recommended for their stage.</p>
          </div>
          {/* the content in the middle; what it leads to, lifted out of its own screens on either side */}
          <div className="am-lift" data-in="">
            <figure className="am-screen">
              <CaseImage src={`${A}/onboarded-homepage-pregnancy-7.webp`} width={810} height={1801} alt="Momverse home screen with curated content: recommended checkups and upcoming weekly changes" sizes="(min-width: 1024px) 22vw, 92vw" />
            </figure>
            <div data-side="l">
              <h3>Buy products</h3>
              <CaseImage src={`${A}/lift-products.webp`} width={810} height={1040} alt="Essentials for this trimester: products recommended for the stage" sizes="(min-width: 1024px) 23vw, 92vw" />
            </div>
            <div data-side="r">
              <h3>Book an appointment</h3>
              <CaseImage src={`${A}/lift-doctor.webp`} width={810} height={780} alt="A gynaecologist from the Apollo care team, with hospital visit and digital consult" sizes="(min-width: 1024px) 23vw, 92vw" />
            </div>
          </div>
        </section>

        {/* =================== Desired shifts =================== */}
        <section id="impact" aria-labelledby="t-shift" className="am-col am-sec">
          <h2 id="t-shift" data-rv className="am-h2">Desired Shifts</h2>
          <ul className="am-shifts">
            {SHIFTS.map(([a, b]) => (
              <li key={a} data-in="">
                <span>{a}</span>
                <svg viewBox="0 0 273 26" fill="none" aria-hidden="true">
                  {CHEV.map((c, j) => <path key={c} d={`M${1 + j * 29} 1l10 12-10 12`} stroke={c} strokeWidth="2" style={{ "--j": j } as V} />)}
                </svg>
                <span className="sr-only">becomes</span>
                <strong>{b}</strong>
              </li>
            ))}
          </ul>
        </section>

        {/* =================== Quote, as myAadhaar's: the speaker's column, a hairline, the words lighting up as it scrolls =================== */}
        <section aria-label="What the client said" className="ap-col ap-sec">
          <figure className="ap-close" data-in="">
            <span aria-hidden="true" className="ap-close-rule" />
            <figcaption className="ap-who">
              <span aria-hidden="true" className="ap-who-disc">TS</span>
              <span className="ap-who-name">Tarush<br /> Singhal</span>
              <span className="ap-who-role">Head of Content Marketing</span>
              <span className="ap-who-org">Apollo 247</span>
            </figcaption>
            <span aria-hidden="true" className="ap-close-split" />
            <blockquote className="ap-close-text">“{QUOTE}”</blockquote>
          </figure>
        </section>
      </div>

      {/* =================== More from HumanX (Figma 6974:69083): the title and See All Work, then two dark cards of
          equal height: BIAL and an invitation to get in touch. The page turns to night as this fold arrives
          (FootTone); the cards build in and light their edges on hover as on the Work page (NextMotion) =================== */}
      <section aria-labelledby="t-next" className="am-next">
        <div className="am-next-h">
          <h2 id="t-next" data-rv>
            More From HumanX
          </h2>
          <Link href="/work" data-rv className="link-arrow am-all">
            <span className="la">See All Work</span>
            {/* eslint-disable-next-line @next/next/no-img-element -- the homepage's arrow */}
            <img className="arrow" src="/images/icons/arrow-orange.svg" alt="" width={9} height={9} />
          </Link>
        </div>
        <ul className="am-nxs">
          <li>
            <WorkCard />
            <Link href={NEXT.href} className="am-nx link-arrow">
              <BialArt />
              <CaseImage className="am-nx-logo" src={`${A}/${NEXT.logo}`} width={206} height={206} alt="" sizes="70px" loading="eager" />
              <span className="am-nx-t">
                <span className="am-nx-k">{NEXT.kind}</span>
                <span className="am-nx-n">{NEXT.name}</span>
                <span className="am-nx-more">
                  <span className="la">Know More</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="arrow" src="/images/icons/arrow-orange.svg" alt="" width={11} height={11} />
                </span>
              </span>
            </Link>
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
    </div>
  );
}
