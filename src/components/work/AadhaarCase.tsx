import Link from "next/link";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { CaseImage } from "@/components/CaseImage";
import { AadhaarWalk } from "@/components/work/AadhaarWalk";
import { CaseChapterNav } from "@/components/work/CaseChapterNav";

/**
 * myAadhaar, built from Figma 6161:14798 (the 1920-wide frame) layer for layer. On wide screens every
 * piece sits at its Figma x/y on one 1920 grid, scaled by --u (1px at 1920, less on smaller screens):
 * positions, widths, type sizes, line heights and spacing are the frame's own numbers. On phones the
 * same pieces stack in reading order; composed pictures (the hero scene, the problem cards, the
 * pyramid) keep their Figma layout and scale down as one.
 * Coordinates are the frame's: the page's main starts under the 127px header (y = 127).
 */

const IMG = "/images/work/myaadhaar";
/* the title and the hero scene sit 32 design px lower than the frame's 139 / 155, so the sticky
   header's soft blur (about 42px under the bar) never covers them on load */
const HERO_DROP = 32;
/* the frame's "Listening before designing" band (y 3260–4120) is left out: everything below it moves
   up by its height, keeping Figma's own positions inside each section */
const CUT_AT = 4120;
const CUT = 860;
/* the before / after laptop, added between the key shifts and the quote: the quote moves down by this */
const LAPTOP = 1061;

type V = CSSProperties & Record<`--${string}`, string | number>;

/** a piece placed at Figma (x, y) relative to its parent's origin [ox, oy]; w/h optional */
function at(x: number, y: number, o: [number, number], w?: number, h?: number): { className: string; style: V } {
  const style: V = { "--x": +(x - o[0]).toFixed(2), "--y": +(y - o[1]).toFixed(2) };
  let className = "aa-at";
  if (w != null) {
    style["--w"] = w;
    className += " aa-w";
  }
  if (h != null) {
    style["--h"] = h;
    className += " aa-h";
  }
  return { className, style };
}

/** type: Figma size at 1920, line height in px (Figma), letter spacing in px, phone size */
function tx(fs: number, lh: number | "auto", ls = 0, fm?: number): V {
  const s: V = { "--fs": fs, lineHeight: lh === "auto" ? 1.2 : +(lh / fs).toFixed(4) };
  if (ls) s.letterSpacing = `${+(ls / fs).toFixed(4)}em`;
  if (fm) s["--fm"] = `${fm}px`;
  return s;
}

function P({
  x, y, o, w, h, as: Tag = "div", className = "", style, children, ...rest
}: {
  x: number; y: number; o: [number, number]; w?: number; h?: number; as?: "div" | "p" | "span" | "h1" | "h2" | "h3" | "li" | "figure" | "ul" | "ol" | "blockquote";
  className?: string; style?: V; children?: ReactNode;
} & Record<`data-${string}`, string | number | boolean>) {
  const a = at(x, y, o, w, h);
  return (
    <Tag className={`${a.className} ${className}`} style={{ ...a.style, ...style }} {...rest}>
      {children}
    </Tag>
  );
}

/** a composed picture: keeps its Figma layout at every width, scaled to fit the column on phones */
function G({
  x, y, o, w, h, mu, className = "", children, ...rest
}: { x: number; y: number; o: [number, number]; w: number; h: number; mu?: string; className?: string; children?: ReactNode } & Record<`data-${string}`, string | number | boolean>) {
  const a = at(x, y, o);
  return (
    <div className={`${a.className} aa-g ${className}`} style={{ ...a.style, "--gw": w, "--gh": h, ...(mu ? { "--mu": mu } : {}) } as V} {...rest}>
      {children}
    </div>
  );
}

/** a section: a band of the frame from y0 to y1 (Figma y) */
function Sec({ id, y0, y1, label, add = 0, className = "", children }: { id?: string; y0: number; y1: number; label: string; add?: number; className?: string; children: ReactNode }) {
  return (
    <section id={id} aria-label={label} className={`aa-sec ${className}`} style={{ "--st": y0 - 127 - (y0 >= CUT_AT ? CUT : 0) + add, "--sh": y1 - y0 } as V}>
      {children}
    </section>
  );
}

/** copy set with Figma's own line breaks ("|"): kept on wide screens, free to rewrap on phones */
function br(s: string): ReactNode {
  return s.split("|").map((l, i) => (
    <Fragment key={i}>
      {i > 0 && (
        <>
          <br className="max-lg:hidden" />{" "}
        </>
      )}
      {l}
    </Fragment>
  ));
}

/* the solution's points on phones (AadhaarWalk), each with the part of the long home screen it lights:
   x, y, w, h in the screen's own 423 × 4004 */
const WALK = [
  { t: "Transparency", b: "Cost, time and documents before you begin, and where your update request stands.", x: 8, y: 434, w: 407, h: 236 },
  { t: "Continuity", b: "Citizens pick up a service where they last dropped off.", x: 8, y: 720, w: 407, h: 234 },
  { t: "Icons and cards", b: "Less cognitive load, across literacy levels.", x: 8, y: 968, w: 407, h: 272 },
  { t: "Guided language", b: "The masked option is easy to find, with plain guidance on sharing safely.", x: 216.5, y: 2372.5, w: 174, h: 193 },
  { t: "Security", b: "Lock Biometrics has its own logic: what locks, what stays usable, how to undo it.", x: 33, y: 2574.5, w: 174.5, h: 119 },
  { t: "Contextual tooltips", b: "Help at every key decision point.", x: 22, y: 2724, w: 381, h: 312 },
  { t: "Shortcuts", b: "Services grouped around what you are trying to do: a student, a new parent, newly married.", x: 8, y: 3510, w: 407, h: 204 },
] as const;

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "discovery", label: "Discovery" },
  { id: "insight", label: "Insight" },
  { id: "strategy", label: "Strategy" },
  { id: "solution", label: "Solution" },
  { id: "impact", label: "Impact" },
];

const PRINCIPLES = [
  ["Trust", "Cost, time and what changes shown before you commit. The approver sees only masked|details, and the receipt says what is still pending."],
  ["Proactive", "Services organised by moment and persona, so people start from what they want to do, with|a next step at every dead end."],
  ["Simplification", "Address update with documents checked on the spot and a card preview before you commit.|PVC card with cost, delivery and what appears on it."],
  ["Clarity", "System terms like Head of Family replaced with words citizens use, on every screen."],
  ["Reliability", "Biometric lock and unlock with its own logic: what locks, what stays usable, how to undo it.|One set of status and state rules across flows."],
];

const MOMENTS = [
  { k: 3, y: 11861.3, title: "Share safely", body: "Download a masked copy and lock biometrics, with plain guidance on what each step does.", services: ["Download Aadhaar", "Masked option up front", "Lock and unlock biometrics"] },
  { k: 2, y: 12084, title: "Find the right service", body: "Services grouped by what you are trying to do, not by department.", services: ["Services by moment", "Persona shortcuts", "Homepage after login"] },
  { k: 1, y: 12296, title: "Know before you begin", body: "Cost, time and documents up front, with a card preview before you commit.", services: ["Cost and time up front", "Documents checklist on the spot", "FAQ and Guidance next to each task"] },
];

const SHIFTS = [
  ["How do I start?", "Citizens wondering about starting points as not|everything they need is available", "Intuitive", "Citizens are now being able to find and go through any|service or activity through the digital touchpoint"],
  ["What do I need?", "User is unaware of the processes, requirements, policies,|and is easily prone to risks", "Accessible", "User becomes fully aware of the processes, timelines,|fees, policies, and even risks"],
  ["I've done it, but…", "Users keep wondering about Why, What, When, Where,|How", "Trustworthy", "Citizens now know exactly when they're going to see|the output. In case of situations like errors or delays,|they know exactly why and how"],
];

/* the same shifts for phones, their supporting lines trimmed */
const SHIFTS_PHONE = [
  ["How do I start?", "Unsure of the starting point, with not everything they need available", "Intuitive", "Citizens can now find and go through any service or activity digitally"],
  ["What do I need?", "Unaware of the processes, requirements and policies, and prone to risks", "Accessible", "Fully aware of the processes, timelines, fees, policies and even risks"],
  ["I've done it, but…", "Left wondering why, what, when, where and how", "Trustworthy", "Citizens know exactly when they'll see the output and, if there are errors or delays, why and how"],
] as const;

/* the ten chevrons of a key shift (Figma 6161:19017): grey to orange, 29px apart */
const CHEV = ["#808080", "#8C7D72", "#997A65", "#A67758", "#B3744B", "#C0713E", "#CD6F30", "#D96C23", "#E66916", "#F36609"];
const CHEV_O = [0.18, 0.2711, 0.3622, 0.4533, 0.5444, 0.6356, 0.7267, 0.8178, 0.9089, 1];

/* the client's words, and the two phrases that carry them */
const QUOTE = "Beyond its sleek new interface, the product has also undergone an architectural overhaul making the new myAadhaar a more robust product.";
const HOT = new Set([11, 12, 18, 19, 20]); /* architectural overhaul · more robust product. */
const QUOTE_WORDS = QUOTE.split(" ").map((w, i) => [w, HOT.has(i)] as const);

export function AadhaarCase() {
  const root: [number, number] = [0, 127];

  return (
    <div className="aa">
      <div className="aa-stage">
        {/* ---------- the frame's glows (Figma ellipses 7648 / 7648 rotated), behind everything ---------- */}
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG glows exported from Figma */}
        <img src={`${IMG}/glow-hero.svg`} alt="" aria-hidden="true" {...at(241.8, 114.8, root, 1679, 1329)} className={`${at(241.8, 114.8, root).className} aa-w aa-h aa-glow aa-breathe pointer-events-none max-lg:hidden`} />
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG glow */}
        <img src={`${IMG}/glow-solution.svg`} alt="" aria-hidden="true" {...at(3.8, 10453.8 - CUT, root, 1917, 1329)} className={`${at(0, 0, root).className} aa-w aa-h aa-glow pointer-events-none max-lg:hidden`} />

        {/* the chapter list, sticky down the left from the overview on (Figma 6161:18013) */}
        <div className="aa-rail max-lg:hidden" style={{ "--x": 32, "--y": 1121 - 127 } as V}>
          <div className="sticky top-[calc((var(--header-h)+var(--header-gap))*210/127+4px)]">
            <CaseChapterNav items={NAV} />
          </div>
        </div>

        {/* =================== Hero =================== */}
        <Sec y0={127} y1={1060} label="myAadhaar" className="max-lg:px-5">
          <P as="h1" x={32} y={139 + HERO_DROP} o={[0, 127]} className="aa-fs font-normal text-white" style={tx(142, 159.04, 0, 64)} data-rv>
            myAadhaar
          </P>
          <G x={733} y={155 + HERO_DROP} o={[0, 127]} w={1105} h={757} mu="calc((100vw - 40px) / 726)" className="aa-hero-g max-lg:mt-8">
            <div {...at(1104.4, 155, [733, 155], 351, 757)} data-rv="media" style={{ ...at(1104.4, 155, [733, 155], 351, 757).style, "--rv-r": "calc(44 * var(--u))", "--mx": 0, "--my": 0 } as V}>
              <CaseImage unoptimized src={`${IMG}/hero-phone-home.png`} alt="The new myAadhaar home on a phone: a welcome, the masked Aadhaar card, Aadhaar History and an address update in progress" width={726} height={1566} priority sizes="(min-width: 1024px) 19vw, 48vw" className="h-full w-full" />
            </div>
            <div {...at(733, 497, [733, 155], 344, 348)} data-rv="media" style={{ ...at(733, 497, [733, 155], 344, 348).style, "--rv-r": "calc(24 * var(--u))", "--mx": 371, "--my": 398, "--pw": 355, "--ph": 359 } as V}>
              <CaseImage unoptimized src={`${IMG}/hero-help.png`} alt="Help and Support panel: the toll-free number 1947, the help email, Raise a Grievance and Track Your Grievance" width={688} height={696} priority sizes="(min-width: 1024px) 18vw, 48vw" className="h-full w-full" />
            </div>
            <div {...at(1483, 322, [733, 155], 355, 309)} data-rv="media" style={{ ...at(1483, 322, [733, 155], 355, 309).style, "--rv-r": "calc(24 * var(--u))", "--mx": 371, "--my": 80 } as V}>
              <CaseImage unoptimized src={`${IMG}/hero-check.png`} alt="Things to check before an update: use recent documents and a scanned image of both sides" width={710} height={618} priority sizes="(min-width: 1024px) 19vw, 48vw" className="h-full w-full" />
            </div>
          </G>
          <P as="div" x={38} y={711} o={[0, 127]} className="aa-fs font-mono font-medium text-white max-lg:mt-8" style={tx(21, 25, -0.63, 15)}>
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-[0.5ch]">
                <li><Link href="/" className="aa-link">Home</Link></li>
                <li aria-hidden="true">›</li>
                <li><Link href="/work" className="aa-link">Work</Link></li>
                <li aria-hidden="true">›</li>
                <li aria-current="page">myAadhaar</li>
              </ol>
            </nav>
          </P>
          <P as="p" x={32} y={769} o={[0, 127]} w={526} className="aa-fs text-white max-lg:mt-3" style={tx(28, 37.8, -0.56, 20)} data-rv>
            How HumanX reimagined digital identity and governance for a billion Indians.
          </P>
          {/* the facts strip (Figma 6161:17961) and its rule */}
          {/* phones: a ruled list, the label left and the value right, so each fact reads as one line */}
          <div className="contents max-lg:mt-8 max-lg:flex max-lg:flex-col max-lg:border-t max-lg:border-white/10">
            {([[32, "Industry", "GovTech · Digital identity"], [558.3, "Client", "UIDAI"], [1060.4, "Platform", "Web, desktop and mobile"], [1622.9, "Services", "Research · UX/UI"]] as const).map(([x, k, v]) => (
              <P key={k} x={x} y={952} o={[0, 127]} className="aa-fact max-lg:grid max-lg:grid-cols-[88px_minmax(0,1fr)] max-lg:items-baseline max-lg:gap-x-4 max-lg:border-b max-lg:border-white/10 max-lg:py-3.5" data-rv>
                <p className="aa-fs font-mono font-medium uppercase text-[rgba(242,239,232,0.32)]" style={tx(21, 25, 0, 13)}>{k}</p>
                <p className="aa-fs aa-fact-v font-mono font-semibold text-white" style={tx(21, 26.1, 0, 15)}>{v}</p>
              </P>
            ))}
          </div>
          <P x={32} y={1029} o={[0, 127]} w={1856} className="aa-rule aa-line-x h-[2px] bg-[rgba(135,135,135,0.49)] max-lg:hidden" data-in />
        </Sec>

        {/* =================== Overview =================== */}
        <Sec id="overview" y0={1060} y1={1580} label="Overview" className="max-lg:px-5 max-lg:pt-12">
          {/* phones: the people first and large, then the brief in two short lines, then one number leading two */}
          <div className="lg:hidden" data-rv>
            <p className="text-[25px] leading-[1.32] tracking-[-0.01em] text-white">
              A student racing an admissions deadline. A grandfather ordering a physical card. Someone whose name changed after marriage.
            </p>
            <p className="mt-5 text-[25px] leading-[1.32] tracking-[-0.01em] text-white/45">They don&apos;t choose to come here. They have to.</p>
            <p className="mt-8 font-mono text-[15px] leading-[1.65] text-white/75">
              UIDAI asked us to rethink the portal. On the surface it was a redesign. The more we listened, the clearer it became that this was a human problem: people needed to finish what they came to do, faster, and with confidence.
            </p>
          </div>
          <dl className="mt-12 grid grid-cols-2 lg:hidden" data-rv>
            <div className="col-span-2 flex items-end justify-between gap-4 border-y border-white/15 py-5">
              <dd className="text-[76px] leading-[0.9] tracking-[-0.04em] text-white">1.2bn</dd>
              <dt className="pb-1 text-right font-mono text-[13px] leading-[1.45] text-white/60">People use the<br />portal each year</dt>
            </div>
            <div className="flex flex-col border-b border-r border-white/15 py-5 pr-4">
              <dd className="text-[34px] leading-[1.1] text-white">63%</dd>
              <dt className="mt-1.5 font-mono text-[13px] leading-[1.45] text-white/60">Visit via mobile</dt>
            </div>
            <div className="flex flex-col border-b border-white/15 py-5 pl-4">
              <dd className="whitespace-nowrap text-[34px] leading-[1.1] text-white">11m 46s</dd>
              <dt className="mt-1.5 font-mono text-[13px] leading-[1.45] text-white/60">Average time per visit</dt>
            </div>
          </dl>
          <P x={227} y={1108} o={[0, 1060]} w={863} className="aa-fs font-mono text-white/80 max-lg:hidden" style={tx(24, 38.88, 0, 16)} data-rv>
            <p>A student racing an admissions deadline. A grandfather ordering a physical Aadhaar card for himself. Someone whose name changed after marriage, and now has to change everywhere. Most of the people who use myAadhaar don&apos;t choose to come here. They have to.</p>
            <p className="mt-[1.62em]">UIDAI asked us to rethink the portal. On the surface it was a redesign. The more we listened, the clearer it became that this was a human problem: people needed to finish what they came to do, faster, and with confidence.</p>
          </P>
          {/* the three numbers between their rules (Figma 6161:17986) */}
          <div className="aa-stats max-lg:hidden">
            {([[1116, "1.2bn", { count: "1.2", dec: "1", suf: "bn" }, 1458, 1127.2, 273, "People use the portal  each year"], [1257, "63%", { count: "63", dec: "0", suf: "%" }, 1463, 1268.2, 146, "Visit via mobile"], [1401, "11m 46s", { count: "706", fmt: "ms" }, 1486, 1412.2, 160, "Average time per visit"]] as const).map(([y, n, c, cx, cy, cw, cap]) => (
              <div key={n} className="aa-stat">
                <P x={1289} y={y} o={[0, 1060]} className="aa-fs whitespace-nowrap text-white/90" style={tx(45, 61.8, 0, 36)}>
                  <span data-count={c.count} data-dec={"dec" in c ? c.dec : undefined} data-suf={"suf" in c ? c.suf : undefined} data-fmt={"fmt" in c ? c.fmt : undefined}>{n}</span>
                </P>
                <P x={cx} y={cy} o={[0, 1060]} w={cw} className="aa-fs whitespace-pre-wrap font-mono text-[rgba(242,239,232,0.45)] max-lg:w-[150px] max-lg:whitespace-normal" style={tx(21, 29.4, 0, 14)}>{cap}</P>
              </div>
            ))}
            {[1220, 1360, 1516].map((y) => (
              <P key={y} x={1289} y={y - 0.5} o={[0, 1060]} w={422} className="aa-line-x h-px bg-white/[0.44] max-lg:hidden" data-in />
            ))}
          </div>
        </Sec>

        {/* =================== Statement =================== */}
        <Sec y0={1580} y1={2250} label="Statement" className="max-lg:px-5 max-lg:pt-20">
          {/* eslint-disable-next-line @next/next/no-img-element -- the glowing mark, exported from Figma 6161:16945 */}
          <img src={`${IMG}/statement-mark.png`} alt="" aria-hidden="true" {...at(130.1, 1587.5, [0, 1580], 682.8, 680.8)} className={`${at(0, 0, [0, 0]).className} aa-w aa-h aa-mark aa-pulse max-lg:absolute max-lg:left-[calc(50%-175px)] max-lg:top-[40px] max-lg:h-[350px] max-lg:w-[350px]`} />
          {/* eslint-disable-next-line @next/next/no-img-element -- Figma's dark ellipse 7649 over the mark's lower arms */}
          <img src={`${IMG}/glow-dark.svg`} alt="" aria-hidden="true" {...at(0, 1609.8, [0, 1580], 1920, 996)} className={`${at(0, 0, [0, 0]).className} aa-w aa-h pointer-events-none max-lg:hidden`} />
          <P as="p" x={450} y={1837} o={[0, 1580]} w={1065} className="aa-fs aa-state relative font-medium text-white max-lg:mx-auto max-lg:whitespace-nowrap max-lg:pt-[164px] max-lg:text-center" style={tx(70, 79.1, 0, 46)} data-rv>
            <span className="max-lg:block">A portal this important</span>{" "}<span className="max-lg:block">should build trust,</span>{" "}<span className="text-[#535353] max-lg:block max-lg:text-white/45">not anxiety.</span>
          </P>
        </Sec>

        {/* =================== Challenge =================== */}
        <Sec id="challenge" y0={2250} y1={3260} label="Challenge" className="max-lg:px-5 max-lg:pt-16">
          <div aria-hidden="true" className="mb-14 h-px bg-white/15 lg:hidden" />
          <P as="h2" x={228} y={2278} o={[0, 2250]} w={526} className="aa-fs font-normal text-white" style={tx(70, 76, 0, 38)} data-rv>
            Important tasks,<br />unexplained
          </P>
          {/* phones: three cards of one build, as the desktop's: the problem in words on the left, the proof of
              it on the right (the old portal's ID types, the unanswered questions, the answers that came late) */}
          <ol className="mt-7 flex flex-col gap-2.5 lg:hidden">
            <li data-rv className="aa-tile">
              <div>
                <h3 className="aa-tile-t">Jargon</h3>
                <p className="aa-tile-d">Words that belonged to the system, not to the citizen.</p>
              </div>
              <div role="img" aria-label="The old Aadhaar portal asking for an Enrolment No, SRN, URN or SID" className="aa-portal">
                <p lang="hi" className="aa-portal-bar">मेरा आधार</p>
                {["Enrolment No", "SRN", "URN", "SID"].map((t) => (
                  <p key={t} className="aa-portal-opt">{t}</p>
                ))}
              </div>
            </li>
            <li data-rv className="aa-tile">
              <div>
                <h3 className="aa-tile-t">Unguided and Overwhelming</h3>
                <p className="aa-tile-d">Nobody said what happens next. Cost and time, revealed too late.</p>
              </div>
              <ul className="flex flex-col gap-2 self-center">
                {["What changes", "What it costs", "How long"].map((q) => (
                  <li key={q} className="flex h-[40px] items-center justify-center rounded-full border border-dashed border-white/30 text-[14px] text-white/80">{q}</li>
                ))}
              </ul>
            </li>
            <li data-rv className="aa-tile">
              <div>
                <h3 className="aa-tile-t">Mistakes corrected, not prevented</h3>
                <p className="aa-tile-d">The portal reacted after something went wrong.</p>
              </div>
              <ul className="self-center">
                {([["Error shown", "After you submit"], ["Cost shown", "After you commit"], ["Status unclear", "After it's sent"]] as const).map(([what, when]) => (
                  <li key={what} className="aa-tile-row">
                    <span>{what}</span>
                    <span className="block text-[13px] leading-[18px] text-[#f0854f]">{when}</span>
                  </li>
                ))}
              </ul>
            </li>
          </ol>
          <p data-rv className="mt-6 text-[20px] leading-[1.35] tracking-[-0.01em] text-white lg:hidden">
            For a service this personal, that is a trust problem, <span className="text-white/45">not a usability flaw.</span>
          </p>
          <ol className="contents max-lg:hidden">
            {/* 01 / Trust */}
            <li className="contents">
              <G x={227} y={2541.4} o={[0, 2250]} w={442.8} h={445.6} className="aa-card aa-card-1" data-rv>
                <span {...at(273, 2589, [227, 2541.4])} className={`${at(0, 0, [0, 0]).className} aa-fs font-semibold text-[#d85d23]`} style={{ ...at(273, 2589, [227, 2541.4]).style, ...tx(18, 22, 0, 14) }}>01</span>
                <h3 {...at(314, 2584, [227, 2541.4], 374.1)} className={`${at(0, 0, [0, 0]).className} aa-w aa-fs font-normal text-white`} style={{ ...at(314, 2584, [227, 2541.4], 374.1).style, ...tx(28, 34, 0, 20) }}>Words that belonged<br className="max-lg:hidden" /> to the system, not to the citizen</h3>
                <div {...at(414.8, 2662.4, [227, 2541.4], 227.5, 324.6)} className={`${at(0, 0, [0, 0]).className} aa-w aa-h aa-card-phone`} style={at(414.8, 2662.4, [227, 2541.4], 227.5, 324.6).style}>
                  <CaseImage unoptimized src={`${IMG}/card1-phone.webp`} alt="The old Aadhaar portal on a phone, in Hindi: enrolment number, SRN, URN and SID options above form fields and a captcha" width={456} height={650} sizes="(min-width: 1024px) 12vw, 45vw" className="h-full w-full" />
                </div>
                <p {...at(275.8, 2894, [227, 2541.4])} className={`${at(0, 0, [0, 0]).className} aa-fs aa-jargon font-medium text-white`} style={{ ...at(275.8, 2894, [227, 2541.4]).style, ...tx(42, 50, 0, 30) }}>Jargon</p>
              </G>
              <P as="p" x={251} y={3032} o={[0, 2250]} w={403} className="aa-fs font-mono text-[#cfcfcf]" style={tx(21, 30, 0, 15)} data-rv>
                Terms like Head of Family, Proof of Relationship and several ID types stood between people and their own records.
              </P>
            </li>
            {/* 02 / Onboarding */}
            <li className="contents">
              <G x={738} y={2376} o={[0, 2250]} w={442} h={611} className="aa-card aa-card-2" data-rv>
                <span {...at(785.9, 2429.6, [738, 2376])} className={`${at(0, 0, [0, 0]).className} aa-fs font-semibold text-[#d85d23]`} style={{ ...at(785.9, 2429.6, [738, 2376]).style, ...tx(18, 22, 0, 14) }}>02</span>
                <h3 {...at(830.9, 2421, [738, 2376], 300)} className={`${at(0, 0, [0, 0]).className} aa-w aa-fs font-normal text-white`} style={{ ...at(830.9, 2421, [738, 2376], 300).style, ...tx(28, 34, 0, 20) }}>Nobody said what happens next.</h3>
                <p {...at(785.9, 2742, [738, 2376], 285)} className={`${at(0, 0, [0, 0]).className} aa-w aa-fs aa-big font-medium text-white`} style={{ ...at(785.9, 2742, [738, 2376], 285).style, ...tx(42, 50, 0, 30) }}>Unguided &amp;<br />Overwhelming</p>
                <p {...at(785.9, 2855.1, [738, 2376])} className={`${at(0, 0, [0, 0]).className} aa-fs aa-cost whitespace-nowrap font-medium text-white`} style={{ ...at(785.9, 2855.1, [738, 2376]).style, ...tx(18, 22, 0, 14) }}>Cost and time, revealed too late</p>
                <div className="aa-pills contents">
                  {([[766, 121, "What changes"], [901, 115, "What it costs"], [1028, 90, "How long"]] as const).map(([x, w, t], i) => (
                    <span key={t} {...at(x, 2916, [738, 2376], w, 37)} className={`${at(0, 0, [0, 0]).className} aa-w aa-h aa-pill aa-fs`} style={{ ...at(x, 2916, [738, 2376], w, 37).style, ...tx(14, 17, 0, 13), "--i": i } as V}>{t}</span>
                  ))}
                </div>
              </G>
              <P as="p" x={755} y={3035} o={[0, 2250]} w={413} className="aa-fs font-mono text-[#cfcfcf]" style={tx(21, 30, 0, 15)} data-rv>
                People weren&apos;t told what would change, what it would cost or how long it would take, until it was too late to turn back.
              </P>
            </li>
            {/* 03 / Notifications */}
            <li className="contents">
              <G x={1249} y={2479.4} o={[0, 2250]} w={442.8} h={507.6} className="aa-card aa-card-3" data-rv>
                <span {...at(1296.1, 2529.2, [1249, 2479.4])} className={`${at(0, 0, [0, 0]).className} aa-fs font-semibold text-[#d85d23]`} style={{ ...at(1296.1, 2529.2, [1249, 2479.4]).style, ...tx(18, 22, 0, 14) }}>03</span>
                <h3 {...at(1350, 2529, [1249, 2479.4], 267)} className={`${at(0, 0, [0, 0]).className} aa-w aa-fs font-normal text-white`} style={{ ...at(1350, 2529, [1249, 2479.4], 267).style, ...tx(28, 34.13, 0, 20) }}>Mistakes corrected,<br className="max-lg:hidden" /> not prevented.</h3>
                <ul className="aa-late">
                  {([[2667, 2698.6, "Error shown", "After you submit."], [2769, 2799.9, "Cost shown", "After you commit."], [2871.3, 2902.3, "Status unclear", "After it's sent."]] as const).map(([ty, sy, t, s], i) => (
                    <li key={t} className="aa-late-i" style={{ "--i": i } as V}>
                      <span {...at(1350, ty, [1249, 2479.4])} className={`${at(0, 0, [0, 0]).className} aa-fs block whitespace-nowrap text-white`} style={{ ...at(1350, ty, [1249, 2479.4]).style, ...tx(24, 26.4, -0.36, 18) }}>{t}</span>
                      <span {...at(1350, sy, [1249, 2479.4])} className={`${at(0, 0, [0, 0]).className} aa-fs block whitespace-nowrap text-[rgba(164,164,164,0.62)]`} style={{ ...at(1350, sy, [1249, 2479.4]).style, ...tx(18, 21.6, 0, 14) }}>{s}</span>
                    </li>
                  ))}
                </ul>
              </G>
              <P as="p" x={1276} y={3035} o={[0, 2250]} w={383} className="aa-fs font-mono text-[#cfcfcf]" style={tx(21, 30, 0, 15)} data-rv>
                The portal reacted after something went wrong. For a service this personal, that is a trust problem, not a usability flaw.
              </P>
            </li>
          </ol>
        </Sec>

        {/* =================== Discovery: how do we get there =================== */}
        <Sec id="discovery" y0={4120} y1={5160} label="Discovery" className="max-lg:px-5 max-lg:pt-20">
          <P as="h2" x={229} y={4239} o={[0, 4120]} className="aa-fs whitespace-nowrap font-normal text-white/[0.92]" style={tx(70, 58.8, -1.4, 35)} data-rv>
            How do we get there?
          </P>
          <P x={229} y={4377.5} o={[0, 4120]} w={1468} className="aa-line-x h-px bg-[rgba(242,239,232,0.08)] max-lg:mt-8" data-in />
          <P as="p" x={229} y={4385} o={[0, 4120]} w={681} className="aa-fs font-mono text-white/80 max-lg:mt-5" style={tx(21, 31.5, 0, 15)} data-rv>
            Our research and discovery led us to one understanding: the current experience was <b className="font-bold">ambiguous, unguided and overwhelming.</b>
          </P>
          <P as="p" x={1024} y={4385} o={[0, 4120]} w={673} className="aa-fs font-mono text-white/80 max-lg:mt-4" style={tx(21, 31.5, 0, 15)} data-rv>
            So citizens gave up on the portal and went offline, standing in long lines for services that can be done online.
          </P>
          {/* the old portal, screen by screen (Figma 6161:17934), fading into the page */}
          <div className="aa-strip-wrap max-lg:-mx-5 max-lg:mt-8 max-lg:overflow-x-auto max-lg:px-5">
            <G x={229} y={4581} o={[0, 4120]} w={1516} h={388.2} mu="1px" className="aa-strip">
              {/* one height for all six (the tallest, 388.2), each screenshot filling its frame from the top */}
              {([[229, 189.9, 356.8, 7.3], [493.9, 189.9, 386.7, 4.6], [758.8, 190, 388.2, 7.3], [1023.8, 189.9, 382.2, 4.5], [1288.8, 189.9, 387.3, 7.3], [1553.6, 191.1, 378.6, 4.6]] as const).map(([x, w, h, r], i) => (
                <div key={x} {...at(x, 4581, [229, 4581], w, 388.2)} className={`${at(0, 0, [0, 0]).className} aa-w aa-h aa-screen`} style={{ ...at(x, 4581, [229, 4581], w, 388.2).style, "--r": r, "--rv-r": `${r}px` } as V} data-rv="media">
                  <CaseImage unoptimized src={`${IMG}/old-${i + 1}.webp`} alt={["Old portal: Login to Aadhaar via OTP", "Old portal: How it works, the update steps in a wall of text", "Old portal: check update status and update address, stacked links", "Old portal: details to be updated, a long form", "Old portal: Update Aadhaar, a list of links", "Old portal: select the Aadhaar data fields to update"][i]} width={380} height={Math.round(h * 2)} sizes="(min-width: 1024px) 10vw, 190px" className="h-full w-full object-cover object-top" />
                </div>
              ))}
            </G>
          </div>
          <P x={45} y={4802} o={[0, 4120]} w={1817} h={233} className="pointer-events-none bg-[linear-gradient(180deg,rgba(0,0,0,0)_7%,#101010_100%)] max-lg:hidden" />
        </Sec>

        {/* =================== Insight: how might we =================== */}
        <Sec id="insight" y0={5160} y1={5660} label="Insight" className="aa-panel max-lg:mx-5 max-lg:mt-16 max-lg:px-5 max-lg:pb-6 max-lg:pt-6">
          <P as="p" x={209} y={5233} o={[0, 5160]} w={1455} className="aa-hmw text-center max-lg:text-left" data-in>
            <span className="aa-fs block uppercase text-[#f07412] max-lg:mb-3" style={tx(28, 32.2, 2, 14)}>How might we</span>
            <span className="aa-fs aa-grad block" style={tx(70, 80.5, 0, 27)}>
              make Aadhaar services more intuitive,<br className="max-lg:hidden" /> accessible, and trustworthy, so every citizen<br className="max-lg:hidden" /> can manage their identity with confidence<br className="max-lg:hidden" /> across digital touchpoints
            </span>
          </P>
          {/* phones: what we did about it, in the question's own panel */}
          <div className="mt-7 grid grid-cols-2 gap-x-5 border-t border-white/12 pt-5 lg:hidden">
            {([["To understand it", ["Services benchmarked worldwide", "Stakeholder workshops", "Sentiment analysis"]], ["To fix it", ["Entire IA redefined", "Journeys built around personas", "Tested before and after"]]] as const).map(([k, v]) => (
              <div key={k} data-rv>
                <h3 className="text-[17px] font-medium leading-[1.3] text-white">{k}</h3>
                <ul className="mt-2.5 flex flex-col gap-2">
                  {v.map((t) => (
                    <li key={t} className="text-[14px] leading-[1.35] text-white/70">{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Sec>

        {/* =================== Strategy: approach + principles =================== */}
        <Sec id="strategy" y0={5660} y1={6980} label="Strategy" className="max-lg:px-5 max-lg:pt-20">
          <P as="p" x={230} y={5712} o={[0, 5660]} w={681} className="aa-fs font-mono text-white/80 max-lg:hidden" style={tx(20, 30, 0, 15)} data-rv>
            To understand it, we benchmarked services from across the world, ran workshops with stakeholders and did sentiment analysis of the existing portal.
          </P>
          <P as="p" x={1025} y={5712} o={[0, 5660]} w={673} className="aa-fs font-mono text-white/80 max-lg:hidden" style={tx(20, 30, 0, 15)} data-rv>
            To fix it, we redefined the entire IA, rethought every journey around personas and reviewed flows weekly with the development, legal and content teams. We tested before and after, so only the best got built and rolled out.
          </P>
          <P as="h2" x={230} y={6099} o={[0, 5660]} className="aa-fs whitespace-nowrap font-normal text-white/[0.92]" style={tx(70, 58.8, -1.4, 35)} data-rv>
            Principles in practice
          </P>
          {/* the principles table (Figma 6161:18038) */}
          <P x={284} y={6253} o={[0, 5660]} className="aa-fs font-mono uppercase text-[#9e9e9e] max-lg:hidden" style={tx(18, 21, 3)} data-rv>Principle</P>
          <P x={724} y={6253} o={[0, 5660]} className="aa-fs font-mono uppercase text-[#9e9e9e] max-lg:hidden" style={tx(18, 21, 3)} data-rv>In the redesign</P>
          {/* phones: five names at a glance; tapping one opens it and closes the last */}
          <div className="mt-5 border-t border-white/15 lg:hidden" data-rv>
            {PRINCIPLES.map(([t, d], i) => (
              <details key={t} name="principles" open={i === 0} className="aa-fold border-b border-white/15">
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center gap-4 py-2">
                  <span className="w-5 font-mono text-[13px] text-[#f36609]">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="flex-1 text-[22px] font-normal leading-[1.2] text-white">{t}</h3>
                  <span aria-hidden="true" className="aa-fold-x" />
                </summary>
                <p className="pb-5 pl-9 pr-6 text-[15px] leading-[1.45] text-[#cfcfcf]">{d.replace("|", " ")}</p>
              </details>
            ))}
          </div>
          <ol className="contents max-lg:hidden">
            {PRINCIPLES.map(([t, d], i) => (
              <P as="li" key={t} x={224} y={6293 + i * 100} o={[0, 5660]} w={1472} h={100} className="aa-prow" data-in style={{ "--i": i } as V}>
                <span {...at(224, 6331 + i * 100, [224, 6293 + i * 100])} className={`${at(0, 0, [0, 0]).className} aa-fs aa-prow-n text-[#f36609]`} style={{ ...at(224, 6331 + i * 100, [224, 6293 + i * 100]).style, ...tx(18, 22, 0, 14) }}>{String(i + 1).padStart(2, "0")}</span>
                <h3 {...at(284, 6319 + i * 100, [224, 6293 + i * 100])} className={`${at(0, 0, [0, 0]).className} aa-fs aa-prow-t font-normal text-white`} style={{ ...at(284, 6319 + i * 100, [224, 6293 + i * 100]).style, ...tx(42, 50, 0, 28) }}>{t}</h3>
                <p {...at(724, 6313 + i * 100, [224, 6293 + i * 100], 900)} className={`${at(0, 0, [0, 0]).className} aa-w aa-fs text-[#cfcfcf]`} style={{ ...at(724, 6313 + i * 100, [224, 6293 + i * 100], 900).style, ...tx(21, 27, 0, 15) }}>{br(d)}</p>
                <span aria-hidden="true" className="aa-prow-line" />
              </P>
            ))}
          </ol>
        </Sec>

        {/* =================== Solution =================== */}
        <Sec id="solution" y0={6980} y1={11440} label="Solution" className="max-lg:px-5 max-lg:pt-20">
          <P as="h2" x={188} y={7013} o={[0, 6980]} w={1079} className="aa-fs font-normal text-white" style={tx(70, 80, 0, 34)} data-rv>
            Building A <b className="font-bold">Trusted And Inclusive</b>
            <br className="max-lg:hidden" /> Digital Interface For Aadhaar
          </P>
          <ul className="contents max-lg:hidden">
            {([
              [1244, 7654, 412, "Transparency", 1244, 7718, "Cost, time and documents before|you begin. And clear transparent|information on when the update|request."],
              [1244, 8059, 423, "Continuity", 1244, 8123, "Easy access to the services so the|citizen can continue where they|dropped off last"],
              [null, 0, 282, null, 350, 8312, "Icons and cards to|reduce cognitive load|across literacy levels"],
              [1231, 9668, 374, "Guided Language", 1231, 9732, "The masked option is easy to|find, with plain guidance on|sharing safely."],
              [267, 9845, 374, "Security", 267, 9909, "A high-stakes tap of ‘Lock|Biometrics’ with its own logic:|what locks, what stays usable,|how to undo it."],
              [null, 0, 302, null, 1213, 10041, "Contextual tooltips at|every key decision point"],
              [267, 10812, 424, "Shortcuts", 267, 10871, "Services grouped around what you are|trying to do. Persona shortcuts for a|student, a new parent, a newly|married person."],
            ] as const).map(([hx, hy, w, h, bx, by, b]) => (
              <li key={b} className="contents max-lg:block">
                {h && hx != null && (
                  <P as="h3" x={hx} y={hy} o={[0, 6980]} w={w} className="aa-fs font-bold text-white" style={tx(28, 33.6, 0, 20)} data-rv>{h}</P>
                )}
                <P as="p" x={bx} y={by} o={[0, 6980]} w={w} className="aa-fs text-white max-lg:mt-2 max-lg:text-white/80" style={tx(24, h ? 36 : b.startsWith("Contextual") ? 29 : 36, 0, 16)} data-rv>{br(b)}</P>
              </li>
            ))}
          </ul>
          <P x={1299.2} y={10616} o={[0, 6980]} h={205.4} className="w-[1.6px] bg-[#232323] max-lg:hidden" />
          {/* phones: one screen, the points swiped beneath it (AadhaarWalk) */}
          <AadhaarWalk
            points={WALK}
            screen={<CaseImage unoptimized src={`${IMG}/solution-phone.webp`} alt="The new myAadhaar home, panned to the part each point describes" width={846} height={8008} sizes="92vw" className="h-full w-full" />}
          />
          {/* the new home, one long scroll (Figma 6161:14801) */}
          <G x={749} y={7274} o={[0, 6980]} w={423} h={4004} mu="0.7px" className="aa-longphone max-lg:hidden">
            <div className="aa-at aa-w aa-h" style={{ "--x": 0, "--y": 0, "--w": 423, "--h": 4004, "--rv-r": "20px" } as V} data-rv="media">
              <CaseImage unoptimized src={`${IMG}/solution-phone.webp`} alt="The new myAadhaar home, top to bottom: accessibility bar, the masked Aadhaar card, new updates, continue where you left off, frequently used services, update details, download or order card, where Aadhaar was last used, keep Aadhaar secured, the app banner, other services, services for you and the knowledge base" width={846} height={8008} sizes="(min-width: 1024px) 23vw, 300px" className="h-full w-full" />
            </div>
          </G>
        </Sec>

        {/* =================== From moments to services =================== */}
        <Sec y0={11440} y1={12720} label="From moments to services" className="aa-pyr max-lg:px-5 max-lg:pt-20">
          <P as="h2" x={227} y={11552} o={[0, 11440]} w={694} className="aa-fs font-normal text-white/[0.92]" style={tx(70, 58.8, -1.4, 35)} data-rv>
            From moments to services
          </P>
          <P as="p" x={1008} y={11552} o={[0, 11440]} w={681} className="aa-fs font-mono text-white/80 max-lg:mt-5" style={tx(21, 31.5, 0, 15)} data-rv>
            We mapped the moments citizens arrive with to what they need to know, and to the services that answer it.
          </P>
          {/* the confidence pyramid (Figma 6161:19067) */}
          <G x={264} y={11809} o={[0, 11440]} w={653} h={685} className="aa-pyramid max-lg:hidden" data-in>
            <span {...at(278, 11833, [264, 11809], 2, 632)} className={`${at(0, 0, [0, 0]).className} aa-w aa-h aa-axis`} style={at(278, 11833, [264, 11809], 2, 632).style} />
            <span {...at(264, 11809, [264, 11809])} className={`${at(0, 0, [0, 0]).className} aa-fs aa-min font-mono font-medium uppercase text-white`} style={{ ...at(264, 11809, [264, 11809]).style, ...tx(14, 17, 2) }}>Confident</span>
            <span {...at(264, 12477, [264, 11809])} className={`${at(0, 0, [0, 0]).className} aa-fs aa-min font-mono font-medium uppercase text-[#eee6fd]`} style={{ ...at(264, 12477, [264, 11809]).style, ...tx(14, 17, 2) }}>Unsure</span>
            <span {...at(294, 12018, [264, 11809], 17, 168)} className={`${at(0, 0, [0, 0]).className} aa-w aa-h flex items-center justify-center`} style={at(294, 12018, [264, 11809], 17, 168).style}>
              <span className="aa-fs aa-min block -rotate-90 whitespace-nowrap font-mono font-medium uppercase text-white" style={tx(14, 17, 3)}>Confidence axis</span>
            </span>
            {([[3, 520.5, 11823, 169, 195, "M83.5006 0L169 195H0L83.5006 0Z", 0.15], [2, 435.5, 12028.5, 340, 186, "M79 0H258.5L340 186H0L79 0Z", 0.5], [1, 332, 12223.5, 544, 221.5, "M100 0H448.5L544 221.5H0L100 0Z", 0.8]] as const).map(([k, x, y, w, h, d, op]) => (
              <svg key={k} {...at(x, y, [264, 11809], w, h)} className={`${at(0, 0, [0, 0]).className} aa-w aa-h aa-slab`} style={{ ...at(x, y, [264, 11809], w, h).style, "--k": k - 1 } as V} data-k={k} viewBox={`0 0 ${w} ${h}`} fill="none" aria-hidden="true">
                <path d={d} fill="#E0703E" fillOpacity={op} />
              </svg>
            ))}
            {([[3, 11940, 0.75], [2, 12127, 0.75], [1, 12334, 0.95]] as const).map(([k, y, op]) => (
              <span key={k} {...at(595.5, y, [264, 11809])} className={`${at(0, 0, [0, 0]).className} aa-fs aa-min font-mono font-medium aa-slab-n`} style={{ ...at(595.5, y, [264, 11809]).style, ...tx(14, 17, 2), color: `rgba(255,255,255,${op})`, "--k": k - 1 } as V}>0{k}</span>
            ))}
            {([[649.3, 11899.3, 264.7, 11896.3], [718, 12135, 196, 12133], [854.7, 12337, 59.3, 12334]] as const).map(([x, y, w, dy], i) => (
              <span key={x} className="contents">
                <span {...at(x, y - 0.5, [264, 11809], w)} className={`${at(0, 0, [0, 0]).className} aa-w aa-leader max-lg:hidden`} style={{ ...at(x, y - 0.5, [264, 11809], w).style, "--k": 2 - i } as V} />
                <span {...at(911, dy, [264, 11809], 6, 6)} className={`${at(0, 0, [0, 0]).className} aa-w aa-h aa-dot max-lg:hidden`} style={{ ...at(911, dy, [264, 11809], 6, 6).style, "--k": 2 - i } as V} />
              </span>
            ))}
          </G>
          <P x={944} y={11809} o={[0, 11440]} className="aa-fs font-mono font-medium uppercase text-white/[0.38] max-lg:hidden" style={tx(14, 17, 2)} data-rv>What citizens need</P>
          <P x={1444} y={11809} o={[0, 11440]} className="aa-fs font-mono font-medium uppercase text-white/[0.38] max-lg:hidden" style={tx(14, 17, 2)} data-rv>Services</P>
          {/* phones: the pyramid's message as one thin line from Unsure to Confident, in the order a citizen
              goes: a ring per stage, its outline a third, two thirds, then wholly drawn */}
          <div className="mt-9 lg:hidden">
            <p className="aa-conf font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-white/60">Unsure</p>
            <ol>
              {[...MOMENTS].reverse().map((m, i) => (
                <li key={m.k} data-in className="aa-moment">
                  <svg aria-hidden="true" viewBox="0 0 44 44" width="44" height="44" fill="none" className="aa-ring">
                    <circle cx="22" cy="22" r="20.5" stroke="#fff" strokeOpacity="0.16" strokeWidth="1.5" />
                    <circle cx="22" cy="22" r="20.5" pathLength={3} strokeDasharray={`${i + 1} 3`} stroke="#e0703e" strokeWidth="1.5" transform="rotate(-90 22 22)" className="aa-ring-on" style={{ "--len": i + 1 } as V} />
                    <text x="22" y="26.6" textAnchor="middle" fontSize="13" fill="#fff" fillOpacity="0.85">0{m.k}</text>
                  </svg>
                  <div className="pb-11 pt-[7px]">
                    <h3 className="text-[24px] font-normal leading-[1.25] tracking-[-0.01em] text-white">{m.title}</h3>
                    <p className="mt-2 text-[16px] leading-[1.5] text-white/70">{m.body}</p>
                    <ul className="mt-4 flex flex-col gap-1.5">
                      {m.services.map((sv) => (
                        <li key={sv} className="font-mono text-[13px] leading-[1.5] text-white/60">{sv}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
            <p className="aa-conf aa-conf-end font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-white">Confident</p>
          </div>
          <ol className="contents max-lg:hidden">
            {MOMENTS.map((m) => (
              <P as="li" key={m.k} x={944} y={m.y} o={[0, 11440]} w={867} h={130} className="aa-mrow" data-k={m.k} data-rv>
                <h3 className="aa-fs font-normal text-white/[0.92]" style={tx(32, 38, -0.64, 24)}>{m.title}</h3>
                <p {...at(0, 40, [0, 0], 430)} className="aa-at aa-w aa-fs font-mono text-white/60 max-lg:mt-1" style={{ ...at(0, 40, [0, 0], 430).style, ...tx(16, 24, 0, 14) }}>{m.body}</p>
                <ul {...at(500, 8, [0, 0])} className="aa-at max-lg:mt-3" style={at(500, 8, [0, 0]).style}>
                  {m.services.map((s) => (
                    <li key={s} className="aa-fs whitespace-nowrap font-mono text-white/[0.72]" style={tx(18, 26, 0, 14)}>{s}</li>
                  ))}
                </ul>
              </P>
            ))}
          </ol>
          {[12010, 12258].map((y) => (
            <P key={y} x={944} y={y - 0.5} o={[0, 11440]} w={792} className="aa-line-x h-px bg-white/[0.08] max-lg:hidden" data-in />
          ))}
        </Sec>

        {/* =================== Everything else =================== */}
        <Sec y0={12720} y1={13940} label="Everything else" className="max-lg:px-5 max-lg:pt-20">
          <P as="h2" x={227} y={12732} o={[0, 12720]} w={800} className="aa-fs font-normal text-white" style={tx(70, 81.9, 0, 38)} data-rv>
            Everything else that<br className="max-lg:hidden" /> holds it together
          </P>
          <ul className="contents max-lg:mt-8 max-lg:flex max-lg:flex-col max-lg:gap-4">
            {([[12995, 13013, "Design system"], [13098, 13123, "Custom Iconography"], [13201, 13226, "Light and dark mode"], [13304, 13329, "Languages"], [13407, 13426, "Content and plain-language rules"], [13510, 13529, "Status and state patterns"]] as const).map(([y, dy, t], i) => (
              <P as="li" key={t} x={234} y={y} o={[0, 12720]} w={760} h={50} className="aa-bul" data-in style={{ "--i": i } as V}>
                <span {...at(234, dy, [234, y], 12, 12)} className={`${at(0, 0, [0, 0]).className} aa-w aa-h aa-bul-dot rounded-full bg-[#b65d35]`} style={at(234, dy, [234, y], 12, 12).style} />
                <span {...at(274, y, [234, y])} className={`${at(0, 0, [0, 0]).className} aa-fs block whitespace-nowrap font-medium text-[#d9d9d9] max-lg:whitespace-normal`} style={{ ...at(274, y, [234, y]).style, ...tx(42, 50, 0, 20) }}>{t}</span>
              </P>
            ))}
          </ul>
          <G x={978} y={12877.8} o={[0, 12720]} w={745.2} h={933.2} className="max-lg:mt-12">
            <div {...at(978, 12979, [978, 12877.8], 344, 713)} className={`${at(0, 0, [0, 0]).className} aa-w aa-h`} style={{ ...at(978, 12979, [978, 12877.8], 344, 713).style, "--rv-r": "16px" } as V} data-rv="media">
              <CaseImage unoptimized src={`${IMG}/else-phone.webp`} alt="The myAadhaar home in the design system: welcome, masked card, Aadhaar History and a new update" width={688} height={1426} sizes="(min-width: 1024px) 18vw, 45vw" className="h-full w-full" />
            </div>
            <div {...at(1362, 13098, [978, 12877.8], 344, 713)} className={`${at(0, 0, [0, 0]).className} aa-w aa-h`} style={{ ...at(1362, 13098, [978, 12877.8], 344, 713).style, "--rv-r": "16px" } as V} data-rv="media">
              <CaseImage unoptimized src={`${IMG}/else-upload.webp`} alt="Address Update, Upload Document step: upload from the device or fetch from DigiLocker" width={688} height={1426} sizes="(min-width: 1024px) 18vw, 45vw" className="h-full w-full" />
            </div>
            <div {...at(1351.8, 12877.8, [978, 12877.8], 371.4, 201.4)} className={`${at(0, 0, [0, 0]).className} aa-w aa-h aa-video`} style={at(1351.8, 12877.8, [978, 12877.8], 371.4, 201.4).style} data-rv>
              <CaseImage unoptimized src={`${IMG}/else-video.webp`} alt="A two-minute video card: Lock/Unlock Biometrics, process explained" width={743} height={403} sizes="(min-width: 1024px) 20vw, 50vw" className="aa-float-b h-full w-full" />
              <span aria-hidden="true" className="aa-play" />
            </div>
          </G>
        </Sec>

        {/* =================== Impact: key shifts =================== */}
        <Sec id="impact" y0={13940} y1={15000} label="Impact" className="aa-chat max-lg:px-5 max-lg:pb-20 max-lg:pt-24">
          <P as="h2" x={224} y={14007} o={[0, 13940]} w={900} className="aa-fs aa-inter font-normal text-white/[0.92]" style={tx(70, 80, -1.4, 38)} data-rv>
            Key Shifts
          </P>
          {/* phones: read left to right as on desktop. A line runs from an empty grey circle to a full orange
              dot: what the citizen asked sits under the first, what it became under the second */}
          <ol className="mt-9 flex max-w-[560px] flex-col gap-11 lg:hidden">
            {SHIFTS_PHONE.map(([f, fd, t, td]) => (
              <li key={t} data-in className="aa-to">
                <span aria-hidden="true" className="aa-to-line" />
                <div>
                  <p className="aa-to-h text-white/65">{f}</p>
                  <p className="mt-1.5 text-pretty text-[14px] leading-[1.45] text-white/55">{fd}</p>
                </div>
                <div className="aa-to-b">
                  <p className="aa-to-h text-[#f97a2b]"><span className="sr-only">becomes </span>{t}</p>
                  <p className="mt-1.5 text-pretty text-[14px] leading-[1.45] text-white/90">{td}</p>
                </div>
              </li>
            ))}
          </ol>
          <ul className="contents max-lg:hidden">
            {SHIFTS.map(([f, fd, t, td], i) => (
              <P as="li" key={t} x={224} y={14153 + i * 220} o={[0, 13940]} w={1472} h={220} className={`aa-shift ${i === 2 ? "aa-shift-last" : ""}`} data-in>
                <p {...at(0, 24, [0, 0], 560)} className="aa-at aa-w aa-fs text-white/60" style={{ ...at(0, 24, [0, 0], 560).style, ...tx(48, 58, 0, 28) }}>{f}</p>
                <p {...at(0, 98, [0, 0], 560)} className="aa-at aa-w aa-fs text-[#9e9e9e]" style={{ ...at(0, 98, [0, 0], 560).style, ...tx(21, 28, 0, 15) }}>{br(fd)}</p>
                <svg {...at(619, 40, [0, 0], 273, 26)} className="aa-at aa-w aa-h aa-chev max-lg:hidden" style={at(619, 40, [0, 0], 273, 26).style} viewBox="0 0 273 26" fill="none" aria-hidden="true">
                  {CHEV.map((c, j) => (
                    <path key={j} d={`M${1 + 29 * j} 1L${11 + 29 * j} 13L${1 + 29 * j} 25`} stroke={c} strokeOpacity={CHEV_O[j]} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ "--j": j, "--c": c, "--o": CHEV_O[j] } as V} />
                  ))}
                </svg>
                <span className="sr-only">becomes</span>
                <p {...at(940, 24, [0, 0], 532)} className="aa-at aa-w aa-fs aa-shift-to text-[#f36609]" style={{ ...at(940, 24, [0, 0], 532).style, ...tx(48, 58, 0, 28) }}>{t}</p>
                <p {...at(940, 98, [0, 0], 532)} className="aa-at aa-w aa-fs text-[#cfcfcf]" style={{ ...at(940, 98, [0, 0], 532).style, ...tx(21, 28, 0, 15) }}>{br(td)}</p>
              </P>
            ))}
          </ul>
        </Sec>

        {/* =================== Before / after: the old portal wipes to the new one =================== */}
        <Sec y0={15000} y1={15000 + LAPTOP} label="Before and after" className="max-lg:px-5 max-lg:pt-2">
          {/* a MacBook Pro in proportion: 1.54 : 1 display (3024 × 1964) behind thin bezels, the base a
              little wider than the lid with its thumb notch; the screenshots sit full width, top aligned */}
          <G x={340} y={15098} o={[0, 15000]} w={1240} h={755} className="aa-laptop" data-in>
            <div className="aa-at aa-w aa-h aa-lid" style={{ "--x": 70, "--y": 0, "--w": 1100, "--h": 731 } as V}>
              <span aria-hidden="true" className="aa-cam" />
              <div className="aa-screen-area">
                <CaseImage unoptimized src={`${IMG}/compare-before-mac.webp`} alt="Before: the old myAadhaar portal, a blue page announcing the new portal beside a fingerprint login, with services listed below" width={2000} height={1107} sizes="(min-width: 1024px) 56vw, 90vw" className="aa-shot" />
                <div className="aa-after">
                  <CaseImage unoptimized src={`${IMG}/compare-after-mac.webp`} alt="After: the new myAadhaar home, a search for services, quick actions and persona shortcuts beside the masked card" width={2000} height={1107} sizes="(min-width: 1024px) 56vw, 90vw" className="aa-shot" />
                </div>
                <span aria-hidden="true" className="aa-edge" />
              </div>
            </div>
            <div className="aa-at aa-w aa-h aa-base" style={{ "--x": 0, "--y": 731, "--w": 1240, "--h": 24 } as V}>
              <span aria-hidden="true" className="aa-notch" />
            </div>
            {/* the slider: a dotted line over the whole laptop, past its top and foot, kept to the
                screen's width so it sits exactly on the edge of the reveal */}
            <span aria-hidden="true" className="aa-at aa-w aa-h aa-track" style={{ "--x": 86, "--y": -70, "--w": 1068, "--h": 895 } as V}>
              <span className="aa-divider" />
            </span>
          </G>
        </Sec>

        {/* =================== Quote =================== */}
        <Sec y0={15000} y1={15758} add={LAPTOP} label="What the client said" className="max-lg:px-5 max-lg:pb-24 max-lg:pt-20">
          {/* the closing words, led by the speaker: her own column (an initials disc in an orange ring,
              her name set large, her position in orange mono, the organisation under it), a hairline,
              and the quote in grey with its two key phrases in white, lighting up as it scrolls through */}
          <P as="figure" x={224} y={15040} o={[0, 15000]} w={1472} h={380} className="aa-close" data-in>
            <span aria-hidden="true" className="aa-close-rule" />
            <figcaption className="aa-who">
              <span aria-hidden="true" className="aa-who-disc">RG</span>
              <span className="aa-who-name aa-fs font-medium text-white" style={tx(34, 40, -0.68, 24)}>
                Rajashree<br className="max-lg:hidden" /> Gopalakrishnan
              </span>
              <span className="aa-who-role aa-fs font-mono font-medium uppercase text-[#f36609]" style={tx(15, 22, 1.8, 12)}>Principal Product Manager</span>
              <span className="aa-who-org aa-fs font-mono uppercase text-white/45" style={tx(15, 22, 1.8, 12)}>UIDAI</span>
            </figcaption>
            <span aria-hidden="true" className="aa-close-split" />
            <blockquote className="aa-fs aa-close-text font-medium" style={tx(46, 58, -0.69, 24)} data-scrub>
              {QUOTE_WORDS.map(([w, hot], i) => (
                <Fragment key={i}>
                  <span className={hot ? "aa-hot" : undefined}>{i === 0 ? "“" : ""}{w}{i === QUOTE_WORDS.length - 1 ? "”" : ""}</span>{" "}
                </Fragment>
              ))}
            </blockquote>
          </P>
        </Sec>
      </div>
    </div>
  );
}
