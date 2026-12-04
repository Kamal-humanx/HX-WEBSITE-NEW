import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import { CaseImage } from "@/components/CaseImage";
import { AadhaarWalk } from "@/components/work/AadhaarWalk";
import { CaseChapterNav } from "@/components/work/CaseChapterNav";
import { CenterRow } from "@/components/work/CenterRow";

/**
 * Bengaluru International Airport (Pulse), in the 2026 case study language.
 *
 * Visual language: Figma "Pulse New" (5834:147558), the dark frame: ground, cards, X mark, the two charts.
 * The Figma frame has the two charts swapped; here each sits under the heading the live page gives it.
 * Content: only what the live BIAL page says, its two charts included. The Figma frame's placeholder copy
 * (68%, 7 steps, 73%, fourteen weeks, the quotes by HumanX) is not BIAL's and is not used.
 * Sizes are the frame's, through --u (1px at 1920); type has floors, so laptops stay readable (bial.css).
 */

const B = "/images/work/bial";
const BI = "/images/work/bengaluru-international-airport";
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

/* said on the live page: the client, the app, and what HumanX did (airport intercepts, the app, the communication) */
const FACTS = [
  ["Industry", "Airport"],
  ["Client", "Bengaluru International Airport"],
  ["Platform", "Mobile app"],
  ["Services", "Research · App design · Communication"],
] as const;

/* from the intro; the passenger mark as the user gave it */
const STATS = [
  { n: "2008", l: "BLR launched operations" },
  { n: "44.5M", l: "Passenger mark crossed", count: 44.5, dec: 1, suf: "M" },
] as const;

const VOICES = [
  ["The minute I step out of home, I don’t feel like I am in control.", "rectangle-4153591"],
  ["Booking a cab and getting one are two different stories.", "rectangle-4153592"],
  ["Even when I reach the airport early, it’s not early enough.", "rectangle-4153593"],
] as const;

/* the live chart, top to bottom: from calm to anxious */
const NEEDS = [
  { n: 4, t: "Recreation & more", b: "Give exclusive experiences to PAX that will make a memorable experience", f: ["Events", "Themed Packages", "Art & Culture"] },
  { n: 3, t: "Enhanced Experience", b: "Make the PAX comfortable with facilities like dining, shopping and stay", f: ["Pre-booked meals", "Pre-booked lounge", "Pre-booked shopping"] },
  { n: 2, t: "Frictionless Navigation", b: "Assist PAX to get to their boarding gate as efficiently as possible", f: ["Itinerary", "Airport Navigation", "Kiosk Ordering"] },
  { n: 1, t: "Reduce Anxiety", b: "Give PAX wait timings and flight updates to avoid stress about missing their flight", f: ["Assured Cabs", "Real-time flight updates", "Queue wait time"] },
];

/* the live opportunity map, in its own picture's coordinates (2000 × 952): the curve, the stages along the
   foot, and each intervention's point (x, y) and card (cx, cy) */
const CURVE =
  "M236 600C262 552 290 526 318 503C372 462 425 436 486 430C500 428 515 428 530 428C590 428 640 474 682 515C740 570 790 608 858 608C880 608 895 604 915 600C985 582 1010 530 1040 465C1068 400 1095 360 1145 360C1188 360 1215 396 1242 438C1272 492 1300 539 1346 539C1412 539 1455 430 1519 359C1562 312 1612 286 1676 286C1720 286 1752 280 1782 272";
const STAGES = [["Home", 278], ["Cab", 478], ["Kerb", 671], ["Check-in", 897], ["Security check", 1196], ["Boarding gate", 1534], ["Return", 1817]] as const;
const MOMENTS = [
  { k: "Anxiety Reducer", t: "Assured Cabs", x: 318, y: 503, cx: 347, cy: 726 },
  { k: "Time Saver", t: "Pre-book Meal or Lounge", x: 486, y: 430, cx: 486, cy: 194 },
  { k: "Time Saver", t: "Fastest Gate", x: 682, y: 515, cx: 730, cy: 338 },
  { k: "Time Saver", t: "Fastest Queue", x: 858, y: 608, cx: 888, cy: 726 },
  { k: "Comfort", t: "Retail, Duty Free", x: 1242, y: 438, cx: 1284, cy: 181 },
  { k: "Recreation", t: "Art & Culture", x: 1346, y: 539, cx: 1330, cy: 726 },
  { k: "Anxiety Reducer", t: "Flight Radar", x: 1519, y: 359, cx: 1590, cy: 601 },
];

/* `at`: where on the home screen each one points, % of its height (the live page's own markers); `box`: the part
   of the screen phones light with it (AadhaarWalk), in the screen's own 424 × 1741 */
const FEATURES = [
  { t: "Flight Info", b: "Upfront flight information that tells you how much time until departure, so you know if you need to rush or if you can relax.", at: 20.5, side: "l", box: [10, 184, 404, 296] },
  { t: "Fastest Entry", b: "Breeze through the crowd, queue information at your fingertips.", at: 31.5, side: "r", box: [108, 502, 102, 98] },
  { t: "Assured Cab", b: "Schedule a ride to the airport that’s guaranteed and avoid last minute cancellations.", at: 44, side: "l", box: [16, 712, 176, 118] },
  { t: "Airport Essentials", b: "Quick access to essential services and facilities.", at: 63, side: "l", box: [8, 984, 408, 182] },
  { t: "Book in Advance", b: "From your flight to duty free to lounge, this is your one stop shop for everything related to your trip.", at: 74, side: "r", box: [16, 1226, 392, 116] },
] as const;

const SHIFTS = [["Digital Asset", "Airport Infra"], ["Feature Centric", "User Outcome Centric"], ["Set of Features", "Connected Journeys"]] as const;
const CLOSING = ["Having", "created", "this", "foundation,", "the", "HumanX", "team", "continues", "to", "partner", "with", "BLR,", "building", "it", "into", "a", "category benchmark", "and", "adding", "more", "features."];
const CHEV = ["#4a4744", "#5c5049", "#6f584a", "#855f47", "#995f3d", "#ad6136", "#c3642b", "#d96c23", "#e66916", "#f36609"];

/* ---------------------------------------------------------------- charts */

/* the anxiety axis as one pulse, in upright bars like the Pulse logo's: tall and uneven where the passenger is
   anxious, low and even where they are calm. An illustration of the axis, not measured data. */
const PER = 24;
const PULSE = Array.from({ length: PER * 4 }, (_, i) => {
  const t = i / (PER * 4 - 1);
  const r = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
  const reach = 1 - 0.88 * t ** 0.8;
  /* near the start, every other bar spikes */
  const jag = i % 2 ? 0.16 + 0.3 * r : 0.62 + 0.38 * r;
  return { t, h: +(100 * reach * ((1 - t) * jag + t * (0.72 + 0.28 * Math.sin(i * 0.4)))).toFixed(1) };
});

function PulseBars({ from, className = "bl-pulse" }: { from?: number; className?: string }) {
  return (
    <div aria-hidden="true" className={className}>
      {(from === undefined ? PULSE : PULSE.slice(from * PER, (from + 1) * PER)).map(({ t, h }, i) => (
        <i key={i} style={{ "--h": `${h}%`, "--t": t.toFixed(3), "--k": i } as V} />
      ))}
    </div>
  );
}

function OpportunityMap() {
  return (
    <svg viewBox="76 60 1796 850" className="bl-map" aria-hidden="true" data-in="">
      <defs>
        <linearGradient id="bl-c" gradientUnits="userSpaceOnUse" x1="236" y1="0" x2="1676" y2="0">
          <stop stopColor="#8f67d6" />
          <stop offset="1" stopColor="#e9defb" />
        </linearGradient>
        <linearGradient id="bl-a" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#fff" stopOpacity="0.12" />
          <stop offset="1" stopColor="#b79be6" />
        </linearGradient>
      </defs>
      <rect x="125" y="104" width="2.5" height="714" fill="url(#bl-a)" />
      <text x="126" y="86" textAnchor="middle" className="bl-map-m">Calm</text>
      <text x="126" y="850" textAnchor="middle" className="bl-map-m">Anxious</text>
      <text transform="translate(162 461) rotate(-90)" textAnchor="middle" className="bl-map-m">Anxiety axis</text>
      <path d={CURVE} className="bl-curve-glow" />
      <path d={CURVE} className="bl-curve" pathLength={1} />
      {MOMENTS.map((m, i) => {
        const up = m.cy < m.y, two = m.t.length > 18;
        const h = two ? 118 : 90, w = two ? 244 : Math.max(206, m.t.length * 13 + 56);
        return (
          <g key={m.t} className="bl-mo" style={{ "--i": i } as V}>
            <path d={`M${m.x} ${m.y}V${up ? m.cy + h / 2 : m.cy - h / 2}`} stroke="#fff" strokeOpacity="0.3" />
            <circle cx={m.x} cy={m.y} r="15" fill="#883cff" fillOpacity="0.28" />
            <circle cx={m.x} cy={m.y} r="7" fill="#883cff" />
            <rect x={m.cx - w / 2} y={m.cy - h / 2} width={w} height={h} rx="15" fill="#141414" stroke="#fff" strokeOpacity="0.34" strokeWidth="1.2" />
            <text x={m.cx - w / 2 + 22} y={m.cy - h / 2 + 35} className="bl-map-k">{m.k}</text>
            {(two ? ["Pre-book Meal", "or Lounge"] : [m.t]).map((l, j) => (
              <text key={l} x={m.cx - w / 2 + 22} y={m.cy - h / 2 + 66 + j * 28} className="bl-map-t">{l}</text>
            ))}
          </g>
        );
      })}
      <path className="bl-plane" transform="translate(1796 236) rotate(50) scale(2.1)" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" fill="#fff" />
      {STAGES.slice(0, -1).map(([s, x], i) => {
        const n = STAGES[i + 1], half = (t: string) => t.length * 5.9 + 16;
        return <path key={s} d={`M${x + half(s)} 884H${n[1] - half(n[0])}`} stroke="#fff" strokeOpacity="0.35" strokeDasharray="2 7" strokeLinecap="round" />;
      })}
      {STAGES.map(([s, x]) => (
        <text key={s} x={x} y="890" textAnchor="middle" className="bl-map-m">{s}</text>
      ))}
    </svg>
  );
}

/* phones: the same points as rows, stage by stage, each with its height on the curve as a meter from anxious to
   calm. A point belongs to the stage label it sits nearest on the live chart. */
function MapRows() {
  const stageOf = (x: number) => STAGES.reduce((a, b) => (Math.abs(b[1] - x) < Math.abs(a[1] - x) ? b : a))[0];
  return (
    <div className="bl-down">
      <p aria-hidden="true" className="bl-down-h"><span>Anxious</span><span>Calm</span></p>
      <ol>
        {STAGES.map(([s]) => {
          const here = MOMENTS.filter((m) => stageOf(m.x) === s);
          return (
            <li key={s}>
              <h3>{s}</h3>
              {here.length > 0 ? (
                <ul>
                  {here.map((m) => (
                    <li key={m.t} data-in="" style={{ "--p": `${(((608 - m.y) / 322) * 92 + 4).toFixed(1)}%` } as V}>
                      <strong>{m.t}</strong>
                      <span>{m.k}</span>
                      <i aria-hidden="true" />
                    </li>
                  ))}
                </ul>
              ) : (
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" fill="#fff" transform="rotate(90 12 12)" /></svg>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* Figma "Goals - journey anim" (5834:150143): the live page's video as dark tiles. Icons are the frame's; the
   stages, captions and which pair lights up when are the video's own (16s loop, timings in bial.css) */
const TILES = [
  { x: 225.4, y: 41.5, g: 1, d: "M277.042 80.957V77.0879H288.422V80.957M264.524 96.206L267.711 85.7365C268 84.8154 268.575 84.0103 269.353 83.4375C270.13 82.8648 271.069 82.554 272.035 82.5502H293.429C294.395 82.554 295.334 82.8648 296.111 83.4375C296.889 84.0103 297.464 84.8154 297.753 85.7365L300.94 96.206M267.028 96.2056H298.437C300.448 96.2056 302.078 97.8359 302.078 99.8471V105.309C302.078 107.321 300.448 108.951 298.437 108.951H267.028C265.017 108.951 263.387 107.321 263.387 105.309V99.8471C263.387 97.8359 265.017 96.2056 267.028 96.2056ZM270.214 108.951V112.82M295.25 108.951V112.82", dots: [[272.3, 102.6], [293.2, 102.6]] },
  { x: 408.5, y: 146.2, g: 1, d: "M454.007 184.032H476.895C479.869 184.032 482.28 186.443 482.28 189.418V211.183C482.28 214.158 479.869 216.569 476.895 216.569H454.007C451.032 216.569 448.621 214.158 448.621 211.183V189.418C448.621 186.443 451.032 184.032 454.007 184.032ZM448.62 200.861H482.279M456.474 216.569V221.056M474.425 216.569V221.056M445.255 191.886V200.861M485.645 191.886V200.861", dots: [[456.9, 209.4], [474, 209.4]] },
  { x: 125.4, y: 259.3, g: 2, d: "M162.283 324.229V309.082C162.283 307.679 162.84 306.334 163.832 305.342C164.824 304.35 166.17 303.793 167.572 303.793H173.102L180.795 316.535H198.346C199.621 316.535 200.844 317.042 201.746 317.943C202.648 318.845 203.154 320.068 203.154 321.344V324.229M161.08 324.228H204.355M167.091 324.228V331.441M198.345 324.228V331.441", dots: [] },
  { x: 583.9, y: 222.3, g: 2, d: "M623.068 275.712C623.068 270.994 624.943 266.469 628.279 263.132C631.616 259.796 636.141 257.921 640.859 257.921C645.578 257.921 650.103 259.796 653.439 263.132C656.776 266.469 658.65 270.994 658.65 275.712H623.068ZM621.881 282.828H659.835M624.728 289.945H656.989C657.091 290.687 657.032 291.443 656.816 292.161C656.6 292.878 656.232 293.541 655.737 294.104C655.241 294.667 654.631 295.116 653.946 295.422C653.262 295.727 652.52 295.882 651.77 295.875H629.947C629.197 295.882 628.455 295.727 627.77 295.422C627.086 295.116 626.475 294.667 625.98 294.104C625.485 293.541 625.117 292.878 624.901 292.161C624.685 291.443 624.626 290.687 624.728 289.945Z", dots: [] },
  { x: 697.8, y: 71.5, g: 3, d: "M734.526 110.528H739.462L744.623 133.416C744.776 134.008 745.126 134.531 745.615 134.898C746.104 135.265 746.704 135.455 747.316 135.435H766.165C766.776 135.455 767.376 135.265 767.865 134.898C768.355 134.531 768.705 134.008 768.857 133.416L772.672 119.952H741.706M751.804 144.187C751.804 145.922 750.398 147.328 748.663 147.328C746.928 147.328 745.521 145.922 745.521 144.187C745.521 142.452 746.928 141.045 748.663 141.045C750.398 141.045 751.804 142.452 751.804 144.187ZM768.408 144.187C768.408 145.922 767.002 147.328 765.267 147.328C763.532 147.328 762.125 145.922 762.125 144.187C762.125 142.452 763.532 141.045 765.267 141.045C767.002 141.045 768.408 142.452 768.408 144.187Z", dots: [] },
  { x: 872.4, y: 222.3, g: 3, d: "M919.958 267.505H939.531C942.296 267.505 944.538 269.747 944.538 272.512V290.948C944.538 293.713 942.296 295.955 939.531 295.955H919.958C917.192 295.955 914.951 293.713 914.951 290.948V272.512C914.951 269.747 917.192 267.505 919.958 267.505ZM922.918 267.506V263.409C922.918 262.685 923.206 261.99 923.718 261.478C924.23 260.965 924.925 260.678 925.649 260.678H933.843C934.567 260.678 935.262 260.965 935.774 261.478C936.286 261.99 936.574 262.685 936.574 263.409V267.506M924.056 295.955V299.369M935.436 295.955V299.369M924.056 275.471V289.127M935.436 275.471V289.127", dots: [] },
];
const CAPTIONS = ["Cab booking", "Bus booking", "Premium lounges", "FSTR F&B", "FSTR Retail", "Duty free"];
const STOPS = ["Home", "Travel", "Kerb", "Check-in", "Security", "Boarding gate"];

function Journey() {
  return (
    <div className="bl-jour" role="img" aria-label="The passenger journey, from home, travel and kerb to check-in, security and the boarding gate. Travel: cab booking and bus booking. Check-in: premium lounges and FSTR F&B. Security: FSTR retail and duty free.">
      {/* phones: the current stage, named over its service */}
      <div aria-hidden="true" className="bl-stage">{STOPS.map((s, i) => <span key={s} data-s={i + 1}>{s}</span>)}</div>
      <p aria-hidden="true">{CAPTIONS.map((c, i) => <span key={c} data-c={i + 1}>{c}</span>)}</p>
      <svg viewBox="120 34 872 346" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="bl-te" x1="0" x2="1" y1="0" y2="0"><stop stopColor="#565656" /><stop offset="0.52" stopColor="#999" stopOpacity="0.12" /><stop offset="1" stopColor="#7d7d7d" /></linearGradient>
          <linearGradient id="bl-tl" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#f58a35" /><stop offset="1" stopColor="#e5650c" /></linearGradient>
        </defs>
        {TILES.map((k) => (
          <g key={k.x}>
            <rect x={k.x} y={k.y} width="113.9" height="113.9" rx="17" fill="#0e0e0e" stroke="url(#bl-te)" strokeWidth="1.2" />
            <rect x={k.x} y={k.y} width="113.9" height="113.9" rx="17" fill="url(#bl-tl)" className="bl-lit" data-g={k.g} />
            <path d={k.d} stroke="#fff" strokeOpacity="0.85" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            {k.dots.map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.2" fill="#fff" fillOpacity="0.85" />)}
          </g>
        ))}
      </svg>
      <ol aria-hidden="true">{STOPS.map((s, i) => <li key={s} data-s={i + 1}><span>{s}</span></li>)}</ol>
    </div>
  );
}

/* phones: each level as a heart-rate trace, fast, tall and spiky where the passenger is anxious, slow and nearly
   flat where they are calm. An illustration of the axis, like the pulse on desktop, not measured data. */
function Ecg({ n }: { n: number }) {
  const W = 340, mid = 26;
  const beats = [5, 4, 3, 2][n - 1], amp = [1, 0.66, 0.38, 0.14][n - 1], L = W / beats;
  let d = `M0 ${mid}`;
  for (let b = 0; b < beats; b++) {
    const x = b * L, a = (f: number) => (x + f * L).toFixed(1), y = (v: number) => (mid - v * amp).toFixed(1);
    d += `L${a(0.34)} ${mid}Q${a(0.39)} ${y(4)} ${a(0.44)} ${mid}L${a(0.5)} ${y(-5)}L${a(0.55)} ${y(23)}L${a(0.6)} ${y(-12)}L${a(0.64)} ${mid}Q${a(0.74)} ${y(7)} ${a(0.82)} ${mid}`;
  }
  return (
    <svg viewBox={`0 0 ${W} 52`} preserveAspectRatio="none" aria-hidden="true" className="bl-ecg">
      <path d={`${d}L${W} ${mid}`} pathLength={1} />
    </svg>
  );
}

/* ---------------------------------------------------------------- page */

export function BialCase() {
  return (
    <div className="bl">
      {/* =================== 1 / Hero =================== */}
      <section aria-labelledby="case-title" className="bl-hero">
        <span aria-hidden="true" className="bl-glow" />
        <h1 id="case-title" data-rv className="bl-title">Pulse</h1>
        <figure data-rv className="bl-hero-pic">
          <CaseImage src={`${B}/hero-2026.webp`} width={1608} height={1247} priority sizes="(min-width: 1024px) 57vw, 92vw" alt="Pulse, the BLR Airport app: the Welcome to Bengaluru home screen, with an IndiGo flight card and Care by BLR services beside it" />
        </figure>
        {/* phones: the same three pieces, re-set to the narrow screen */}
        <div aria-hidden="true" className="bl-hero-m">
          <CaseImage src={`${B}/hero-phone.webp`} width={536} height={1142} alt="" sizes="50vw" />
          <div>
            <CaseImage src={`${B}/hero-flight.webp`} width={528} height={346} alt="" sizes="45vw" />
            <CaseImage src={`${B}/hero-care.webp`} width={351} height={498} alt="" sizes="45vw" />
          </div>
        </div>
        <div className="bl-hero-foot">
          <nav aria-label="Breadcrumb">
            <ol className="bl-crumb">
              <li><Link href="/">Home</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link href="/work">Work</Link></li>
              <li aria-hidden="true">›</li>
              <li aria-current="page">Airport Super App</li>
            </ol>
          </nav>
          <p data-rv className="bl-sub">Designing an airport super app for Bengaluru’s Kempegowda International Airport.</p>
        </div>
        <dl className="bl-facts">
          {FACTS.map(([k, v]) => (
            <div key={k} data-rv>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="bl-body">
        <div className="bl-nav"><CaseChapterNav items={NAV} /></div>

        {/* =================== 2 / Overview =================== */}
        <section id="overview" aria-label="Overview" className="bl-col bl-over">
          <div className="bl-lead">
            <p data-rv>Bengaluru’s Kempegowda International Airport (BLR), the gateway to India’s startup capital, is more than flights, security and endless paper cups of coffee. It is a premier destination for retail, live entertainment and dining experiences.</p>
            <p data-rv>BLR has embarked on a journey to become one of the most digitally advanced airports globally, and engaged HumanX to design a strong foundation for digital CX.</p>
          </div>
          <dl className="bl-stats">
            {STATS.map((s) => (
              <div key={s.n} data-rv>
                <dd data-count={"count" in s ? s.count : undefined} data-dec={"dec" in s ? s.dec : undefined} data-suf={"suf" in s ? s.suf : undefined}>{s.n}</dd>
                <dt>{s.l}</dt>
              </div>
            ))}
          </dl>
        </section>

        {/* =================== 3 / The X mark and the statement =================== */}
        <section aria-label="Statement" className="bl-col bl-state">
          {/* eslint-disable-next-line @next/next/no-img-element -- the frame's glowing mark, in Pulse's purple */}
          <img src={`${B}/mark-dark.webp`} alt="" aria-hidden="true" width={820} height={818} className="bl-mark" />
          <p data-rv>
            Pulse is a digital platform of connected services that enhances the passenger experience <span>and powers the digital airport economy.</span>
          </p>
        </section>

        {/* =================== Goal =================== */}
        <section id="challenge" aria-labelledby="t-goal" className="bl-col bl-sec">
          <h2 id="t-goal" data-rv className="bl-h2">Goal</h2>
          <div className="bl-panel">
          <Journey />
          <ol className="bl-goals">
            {["Reduce passenger anxiety", "Improve revenue opportunities"].map((g, i) => (
              <li key={g} data-rv>
                <span>0{i + 1}</span>
                {g}
              </li>
            ))}
          </ol>
          </div>
        </section>

        {/* =================== How do we get there =================== */}
        <section id="discovery" aria-labelledby="t-disc" className="bl-col bl-sec">
          <h2 id="t-disc" data-rv className="bl-h2">How do we get there?</h2>
          <div className="bl-rule" data-in="" />
          <div className="bl-two">
            <p data-rv className="bl-kick">It starts with the Voice of the Passengers</p>
            <p data-rv className="bl-mono">We conducted Airport Intercepts that helped us get rich insights into passengers’ behaviour, their needs and points of frustration while travelling to and through the airport.</p>
          </div>
          <ol className="bl-voices">
            {VOICES.map(([q, img], i) => (
              /* the first has no box of its own on desktop (display: contents), so it doesn't wait for the reveal */
              <li key={img} data-rv={i ? "" : undefined}>
                <figure><CaseImage src={`${BI}/${img}.webp`} width={736} height={736} alt="" sizes="(min-width: 1024px) 27vw, 92vw" /></figure>
                <q>{q}</q>
              </li>
            ))}
          </ol>
        </section>

        {/* =================== How might we =================== */}
        <section aria-label="The question" className="bl-col bl-hmw">
          <div>
          <p data-rv className="bl-eye">How might we</p>
          <p data-rv className="bl-q">be on the Pulse of what passengers need?</p>
          </div>
        </section>

        {/* =================== Hierarchy of needs =================== */}
        <section id="insight" aria-labelledby="t-needs" className="bl-col bl-sec">
          <div className="bl-head">
            <h2 id="t-needs" data-rv className="bl-h2">Airport Hierarchy of Needs</h2>
            <p data-rv className="bl-mono">Armed with these insights, it became clear that not all airport needs are equal and they progress on an anxiety axis. Against each need was a feature that would help solve that particular passenger challenge.</p>
          </div>
          <div className="bl-needs" data-in="">
            <p aria-hidden="true" className="bl-axis"><span>Anxious</span><em>Anxiety axis</em><span>Calm</span></p>
            <ol>
              {[...NEEDS].reverse().map((r) => (
                <li key={r.t} style={{ "--i": r.n - 1 } as V}>
                  <PulseBars from={r.n - 1} />
                  <Ecg n={r.n} />
                  <span className="bl-num">0{r.n}<span>Outcome</span></span>
                  <h3>{r.t}</h3>
                  <p>{r.b}</p>
                  <ul>{r.f.map((f) => <li key={f}>{f}</li>)}</ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* =================== Opportunity map =================== */}
        <section id="strategy" aria-labelledby="t-opp" className="bl-col bl-sec">
          <div className="bl-head">
            <h2 id="t-opp" data-rv className="bl-h2">Opportunity Map</h2>
            <p data-rv className="bl-mono">We then mapped the passenger’s journey from Home to Gate and unlocked opportunities and interventions, and identified key moments of truth that shaped the outcomes.</p>
          </div>
          <OpportunityMap />
          <ul className="sr-only max-lg:hidden">
            {MOMENTS.map((m) => <li key={m.t}>{m.k}: {m.t}</li>)}
          </ul>
          <MapRows />
        </section>

        {/* =================== Features =================== */}
        <section id="solution" aria-labelledby="t-feat" className="bl-col bl-sec">
          <h2 id="t-feat" data-rv className="bl-grad">Features that<br /> deliver outcomes</h2>
          <div className="bl-feat">
            <figure data-rv><CaseImage src={`${B}/features-2026.webp`} width={848} height={3482} alt="Pulse home screen: flight card, quick actions including Reserve Security Slot, Explore & Book with Airport Cabs, Airport Amenities and Book your Flights" sizes="(min-width: 1024px) 23vw, 92vw" /></figure>
            <ol>
              {FEATURES.map((f) => (
                <li key={f.t} data-in="" data-side={f.side} style={{ "--at": f.at } as V}>
                  <div className="bl-note">
                    <h3>{f.t}</h3>
                    <p>{f.b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          {/* phones: one screen, the points swiped beneath it */}
          <AadhaarWalk
            size={[424, 1741]}
            points={[
              ...FEATURES.map(({ t, b, box: [x, y, w, h] }) => ({ t, b, x, y, w, h })),
              /* the last point changes screens: the lock screen, its nudges */
              { t: "3 Axes of Personalisation", b: "Personalised nudges based on who the passenger is, their location and time until flight.", x: 0, y: 0, w: 0, h: 0, alt: <CaseImage src={`${B}/personalisation.webp`} width={736} height={1640} alt="" sizes="92vw" className="block h-auto w-full" /> },
            ]}
            screen={<CaseImage src={`${B}/features-2026.webp`} width={848} height={3482} alt="Pulse home screen" sizes="92vw" className="block h-auto w-full" />}
          />
          <div className="bl-axes">
            <div className="bl-note" data-rv>
              <h3>3 Axes of Personalisation</h3>
              <p>Personalised nudges based on who the <em>passenger</em> is, their <em>location</em> and <em>time</em> until flight.</p>
            </div>
            {/* the three axes its own sentence names, set on the other side of the screen */}
            <ol className="bl-axes-l" data-rv>
              {["Passenger", "Location", "Time"].map((a, i) => <li key={a}><span>0{i + 1}</span>{a}</li>)}
            </ol>
            <figure data-rv><CaseImage src={`${B}/personalisation.webp`} width={736} height={1640} alt="Pulse nudges on a lock screen, personalised to the passenger, their location and time to flight" sizes="(min-width: 1024px) 23vw, 70vw" /></figure>
          </div>
        </section>

      {/* =================== Everything else =================== */}
      <section aria-labelledby="t-else" className="bl-band">
        <h2 id="t-else" data-rv>Everything else that elevates your travel experience</h2>
        <figure data-rv><CaseImage src={`${BI}/app-image.webp`} width={2334} height={1328} alt="Five Pulse app screens: Pre-order a meal, Order on Duty Free, Pre-book an assured cab, Pre-book lounge access, Book a stay" sizes="(min-width: 1024px) 63vw, 96vw" /></figure>
        {/* phones: each service on its own card, with a close-up from its own screen in the picture above */}
        <ul>
          {([["Pre-order a meal", "service-meal.webp", 396, 364], ["Order on Duty Free", "service-duty-free.webp", 478, 438], ["Pre-book an assured cab", "service-cab.webp", 566, 376], ["Pre-book lounge access", "service-lounge.webp", 412, 226], ["Book a stay", "service-stay.webp", 364, 200]] as const).map(([s, f, w, h]) => (
            <li key={f} data-rv>
              <CaseImage src={`${B}/${f}`} width={w} height={h} alt="" sizes={w === 566 ? "92vw" : "45vw"} />
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="A destination" className="bl-col bl-sec bl-dest">
        <p data-rv className="bl-big"><span>See the airport as not just a pitstop,</span> but a destination to explore events, art, culture and more.</p>
        <CenterRow className="bl-three">
          {([["destination-2026", 841, 1871, "Explore art and culture", "Pulse airport amenities: Experience the Naurasa art at T2, with 314 artworks by 103 artists"], ["navigate", 736, 1640, "Navigate indoors", "Indoor map of the terminal with a walking route"], ["search-2026", 842, 1900, "Search", "Pulse BLR Duty Free: search premium brands by departure or arrival"]] as const).map(([f, w, h, t, alt]) => (
            <li key={f} data-rv>
              <h3>{t}</h3>
              <figure>
                <CaseImage src={`${B}/${f}.webp`} width={w} height={h} alt={alt} sizes="(min-width: 1024px) 21vw, 66vw" />
                {/* the map's own route, walked: steps moving along the blue line */}
                {f === "navigate" && (
                  <svg viewBox="0 0 736 1640" fill="none" aria-hidden="true">
                    <path d="M367 816L323 609L404 589L382 490Q386 456 402 443L581 406V377L701 359L684 298" />
                  </svg>
                )}
              </figure>
            </li>
          ))}
        </CenterRow>
      </section>

      <section aria-labelledby="t-rew" className="bl-col bl-sec bl-rew">
        <div className="bl-note" data-rv>
          <h3 id="t-rew">Rewards</h3>
          <p>A loyalty programme for members and frequent travellers to stand a chance to enjoy the perks that the airport offers across its services.</p>
        </div>
        <div className="bl-rew-p">
          {([["rewards-1-2026", 747, 1578, "Pulse Rewards: member card, points expiring and points history"], ["rewards-2-2026", 840, 1772, "Find exciting deals with BLR Pulse Rewards"], ["rewards-3-2026", 684, 1578, "Earn 2 points for every ₹100 and shop from reward partners"]] as const).map(([f, w, h, alt]) => (
            <figure key={f} data-rv><CaseImage src={`${B}/${f}.webp`} width={w} height={h} alt={alt} sizes="(min-width: 1024px) 22vw, 46vw" /></figure>
          ))}
        </div>
      </section>

      {/* =================== Buzz =================== */}
      <section aria-labelledby="t-buzz" className="bl-col bl-sec">
        <div className="bl-head">
          <h2 id="t-buzz" data-rv className="bl-h2">Creating buzz around the new app</h2>
          <p data-rv className="bl-mono">Beyond just designing the app, we created communication that was authentic and something that passengers would relate to.</p>
        </div>
        <ul className="bl-buzz">
          {["Quick check-ins, for relaxed ‘check outs’", "The sunglasses that never saw the beach", "Single since 2022", "Maybe your flight is stuck in traffic, just like you"].map((alt, i) => (
            <li key={alt} data-rv><CaseImage src={`${B}/buzz-${i + 1}.webp`} width={600} height={600} alt={alt} sizes="(min-width: 1024px) 19vw, 46vw" /></li>
          ))}
        </ul>
      </section>

      {/* =================== Key shifts =================== */}
      <section id="impact" aria-labelledby="t-shift" className="bl-col bl-sec">
        <div className="bl-head">
          <h2 id="t-shift" data-rv className="bl-h2">Key Shifts</h2>
          <p data-rv className="bl-mono">Beyond just rethinking the digital assets, our team influenced the internal approach to digital CX leading to certain key shifts:</p>
        </div>
        <ul className="bl-shifts">
          {SHIFTS.map(([a, b]) => (
            <li key={a} data-in="">
              <span>{a}</span>
              <svg viewBox="0 0 273 26" fill="none" aria-hidden="true">
                {CHEV.map((c, j) => <path key={j} d={`M${1 + j * 29} 1l10 12-10 12`} stroke={c} strokeWidth="2" style={{ "--j": j } as V} />)}
              </svg>
              <span className="sr-only">becomes</span>
              <strong>{b}</strong>
            </li>
          ))}
        </ul>
        {/* lights up word by word as it scrolls in (AadhaarMotion) */}
        <p className="bl-close" data-scrub>
          {CLOSING.map((w, i) => (
            <Fragment key={i}>
              <span className={w === "category benchmark" ? "bl-hot" : undefined}>{w}</span>{" "}
            </Fragment>
          ))}
        </p>
      </section>

      {/* the chapters run beside everything up to here */}
      </div>

      {/* =================== Next project =================== */}
      <section aria-labelledby="t-next" className="bl-col bl-next">
        <div className="bl-next-h">
          <h2 id="t-next" data-rv>Explore our Next Project</h2>
          <Link href="/work" data-rv>View all</Link>
        </div>
        <div className="bl-next-r">
          <span aria-hidden="true" className="bl-peek"><CaseImage unoptimized src="/images/work/w-aadhaar-2026-v2.webp" width={998} height={604} alt="" sizes="65vw" /></span>
          <Link href="/work/minitv" className="bl-next-c" aria-label="Next project: Amazon Mini TV">
          <CaseImage unoptimized src="/images/work/minitv-thumb-2026.webp" width={998} height={604} alt="Amazon miniTV app: the Your Honor home screen, a zodiac show finder, Mini Laughs memes and a show notification" sizes="77vw" />
          <span aria-hidden="true">Read More</span>
        </Link>
        <span aria-hidden="true" className="bl-peek"><CaseImage unoptimized src="/images/work/w-uno-bank-2026.webp" width={998} height={604} alt="" sizes="65vw" /></span>
        </div>
        <div className="bl-next-f">
          <p><span>Media</span>Amazon Mini TV</p>
          <p>Reimagining entertainment streaming with smarter content discovery and experiences that drive engagement.</p>
        </div>
      </section>
    </div>
  );
}
