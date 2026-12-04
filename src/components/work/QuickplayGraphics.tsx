import type { CSSProperties, ReactNode } from "react";

/**
 * Quickplay's infographics, after the 2026 case study designs (Surgo Health 6249:15985, Fabelle
 * 5877:11120, Momverse 5961:27653, with myAadhaar and Pulse): fact strips between vertical rules, big
 * numerals beside mono labels, diagrams drawn as boxes, pills and connectors, an outcomes callout.
 *
 * Nothing here is new content. Every phrase is taken from the Quickplay entry in caseStudies.ts (the
 * intro, the chapters or the closing testimonial), and every numeral is a count of what that entry
 * lists (two goals, three audiences, six ideas…). The case has no metrics, so none are shown.
 */

const LABEL = "font-mono text-xs uppercase tracking-[0.18em]";

/* a big numeral beside its mono label (Surgo: "15 Original questions") */
export function Count({ n, label, className = "" }: { n: string; label: ReactNode; className?: string }) {
  return (
    <p data-rv className={`flex items-baseline gap-4 ${className}`}>
      <span className="text-[clamp(44px,4.2vw,80px)] font-normal leading-none tracking-[-0.04em] text-white">{n}</span>
      <span className="font-mono text-[clamp(14px,1vw,18px)] leading-[1.3] text-white/50">{label}</span>
    </p>
  );
}

/* a row of short statements between thin vertical rules (Surgo's fact strip) */
export function FactStrip({ items, numbered = false }: { items: { label?: string; text: ReactNode }[]; numbered?: boolean }) {
  return (
    <ul className="grid gap-y-8 sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none">
      {items.map((it, i) => (
        <li key={i} data-rv className={`flex flex-col gap-3 pr-6 lg:border-l lg:border-white/15 lg:pl-6 ${i === 0 ? "lg:border-l-0 lg:pl-0" : ""}`}>
          {(numbered || it.label) && (
            <span className={`${LABEL} text-[var(--c-accent)]`}>
              {numbered && String(i + 1).padStart(2, "0")}
              {numbered && it.label && <span className="mx-2 text-white/30">—</span>}
              {it.label && <span className="text-white/55">{it.label}</span>}
            </span>
          )}
          <span className="max-w-[18em] text-md font-normal leading-[1.3] tracking-[-0.01em] text-white">{it.text}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------------------------------------------------------------- the hero's fact strip */

export function HeroFacts() {
  /* the designs' strip: Industry / Client / Platform / Services, filled from the case's own words —
     intro: "…for the media and entertainment industry", "Quickplay Media", "OTT solutions";
     research ("We reached out to Cinephiles & TV buffs"), concepts (the six ideas) and
     "a fully functioning model" */
  const facts = [
    { label: "Industry", value: "Media & Entertainment" },
    { label: "Client", value: "Quickplay Media" },
    { label: "Platform", value: "OTT · TV" },
    { label: "Services", value: "Research · Concepts · Working model" },
  ];
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-b border-white/15 pb-[clamp(20px,2vw,32px)] lg:flex lg:justify-between">
      {facts.map((f, i) => (
        <div key={f.label} data-rv className={`flex flex-col gap-1.5 ${i === facts.length - 1 ? "lg:items-end lg:text-right" : ""}`}>
          <dt className="font-mono text-xs uppercase tracking-[0.06em] text-white/40">{f.label}</dt>
          <dd className="font-mono text-[clamp(14px,1vw,18px)] font-semibold leading-[1.3] text-white">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------------------------------------------------------------- overview: the outcomes column */

export function OverviewStats() {
  const stats = [
    /* intro: "industry-first concepts at IBC 2023 (International Broadcasting Convention) in Amsterdam" */
    { n: "IBC 2023", label: "Industry-first concepts, Amsterdam" },
    /* testimonial: "a BaM and Product of the Show awards at NAB 2024" */
    { n: "NAB 2024", label: "BaM and Product of the Show awards" },
    /* chapter "Ideas that focus on behaviour change": six ideas */
    { n: "06", label: "GenAI ideas for behaviour change" },
  ];
  /* the template's stat column (Fabelle 5877, Pulse 5834): each figure with its mono caption beside it,
     a hairline under every row */
  return (
    <ul className="flex flex-col">
      {stats.map((s) => (
        <li key={s.n} data-rv className="flex items-center gap-[clamp(22px,3.4vw,54px)] border-b border-white/15 py-[clamp(24px,2.9vw,46px)] first:pt-[clamp(4px,0.6vw,10px)]">
          <span className="shrink-0 whitespace-nowrap text-[clamp(34px,3.1vw,48px)] font-light leading-none tracking-[-0.03em] text-white/90">{s.n}</span>
          <span className="max-w-[12em] font-mono text-[clamp(13px,1.1vw,18px)] leading-[1.5] text-white/45">{s.label}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------------------------------------------------------------- overview: what it was for, and how */

/** The intro's three opportunities as a strip, then its recipe drawn as an equation: voice commands,
 *  LLMs and Quickplay's CMS, combined into seamless discovery and engagement. Every box is the same
 *  size; the operators sit in their own narrow columns between them. */
export function ModelEquation() {
  const parts = [
    { k: "Input", t: "Voice commands" },
    { k: "Intelligence", t: "Large language models (LLMs)" },
    { k: "Content", t: "Quickplay’s CMS" },
  ];
  /* phones: compact boxes (no set height, label close above the words); desktop: Figma's spacing */
  const box = "flex h-full flex-col justify-between gap-1.5 rounded-[12px] border px-4 py-3.5 lg:min-h-[clamp(108px,7.6vw,146px)] lg:gap-4 lg:rounded-[14px] lg:px-[clamp(18px,1.4vw,28px)] lg:py-[clamp(16px,1.3vw,26px)]";
  const op = "flex items-center justify-center py-1 text-base text-white/45 lg:py-0 lg:text-xl";
  const words = "text-[16px] leading-[1.3] text-white lg:text-lg lg:leading-[1.25]";
  return (
    <div className="flex flex-col gap-[clamp(40px,4.4vw,80px)]">
      <div className="qp-card relative overflow-hidden rounded-[18px] p-[18px] lg:rounded-[22px] lg:p-[clamp(22px,2.6vw,52px)]">
        <span aria-hidden="true" className="qp-glow pointer-events-none absolute -right-[10%] -top-[40%] h-[160%] w-[50%] opacity-50" />
        <p data-rv className={`${LABEL} relative text-white/40`}>
          The fully functioning model
        </p>
        <div data-rv className="relative mt-4 grid lg:mt-[clamp(24px,2.6vw,48px)] grid-cols-1 items-stretch lg:grid-cols-[minmax(0,1fr)_clamp(32px,2.6vw,52px)_minmax(0,1fr)_clamp(32px,2.6vw,52px)_minmax(0,1fr)_clamp(48px,4.4vw,88px)_minmax(0,1fr)]">
          {parts.map((p, i) => (
            <div key={p.t} className="contents">
              <div className={`${box} border-white/15 bg-white/[0.03]`}>
                <span className={`${LABEL} text-[var(--c-accent)]`}>{p.k}</span>
                <span className={words}>{p.t}</span>
              </div>
              {i < parts.length - 1 ? (
                <span aria-hidden="true" className={op}>
                  +
                </span>
              ) : (
                /* into the result: a line ending in the case's colour */
                <span aria-hidden="true" className="flex items-center justify-center py-1.5 lg:py-0">
                  <span className="qp-flow h-5 w-px lg:h-px lg:w-full" />
                </span>
              )}
            </div>
          ))}
          <div className={`${box} border-[color-mix(in_srgb,var(--c-accent)_60%,transparent)] bg-[color-mix(in_srgb,var(--c-accent)_10%,transparent)]`}>
            <span className={`${LABEL} text-[var(--c-accent)]`}>Into a world of</span>
            <span className={words}>Seamless discovery and engagement</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- the challenge: the haystack */

/** "Like searching for a needle in a haystack": a library of poster-shaped titles, each a faint
 *  wash of colour like cover art, fading away at the edges as an endless catalogue does; one lit in
 *  the case's colour and named in the case's own words, "the perfect show or movie". */
export function Haystack({ cols = 12, rows = 6, lit = 3 * cols + 7, caption = true }: { cols?: number; rows?: number; lit?: number; caption?: boolean }) {
  /* deterministic hues for the cover art, so server and client agree */
  const hue = (i: number) => [205, 260, 330, 20, 180, 290, 45][(i * 5 + (i >> 2)) % 7];
  return (
    <figure data-rv className="relative">
      <div aria-hidden="true" className="qp-haystack relative grid gap-[clamp(5px,0.5vw,9px)]" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {Array.from({ length: cols * rows }, (_, i) => (
          <span key={i} className={i === lit ? "qp-needle" : ""} style={{ ["--h" as string]: hue(i), ["--d" as string]: `${(i * 37) % 23}` }} />
        ))}
      </div>
      {/* the lit title's tag, pinned beside it */}
      <span aria-hidden="true" className="qp-needle-tag pointer-events-none absolute font-mono text-[11px] uppercase tracking-[0.14em] text-white" style={{ left: `${(((lit % cols) + 1) / cols) * 100}%`, top: `${((Math.floor(lit / cols) + 0.35) / rows) * 100 * (caption ? 0.86 : 1)}%` }}>
        The perfect show
      </span>
      {caption && <figcaption className="mt-6 flex items-center gap-3 font-mono text-sm text-white/45">
        <span aria-hidden="true" className="size-2 rounded-full bg-[var(--c-accent)]" />
        “Searching for a needle in a haystack”
      </figcaption>}
    </figure>
  );
}

/* ---------------------------------------------------------------- line icons */

/* drawn as the Pulse journey's icons: 1.5px strokes on a 40 grid, in the tiles' white */
const ICONS: Record<string, ReactNode> = {
  people: (
    <>
      <circle cx="15" cy="14" r="5" />
      <path d="M6 31c0-5 4-9 9-9s9 4 9 9" />
      <circle cx="27" cy="16" r="4" />
      <path d="M26 23c4.5 0 8 3.4 8 8" />
    </>
  ),
  tv: (
    <>
      <rect x="6" y="9" width="28" height="18" rx="2.5" />
      <path d="M15 32h10M20 27v5" />
    </>
  ),
  search: (
    <>
      <circle cx="18" cy="18" r="9" />
      <path d="m25 25 8 8" />
    </>
  ),
  voices: (
    <>
      <path d="M7 11.5A3.5 3.5 0 0 1 10.5 8h19A3.5 3.5 0 0 1 33 11.5v11a3.5 3.5 0 0 1-3.5 3.5H18l-6 5v-5h-1.5A3.5 3.5 0 0 1 7 22.5z" />
      <path d="M13 15h14M13 20h9" />
    </>
  ),
  chat: (
    <>
      <rect x="14" y="6" width="12" height="18" rx="6" />
      <path d="M9 19a11 11 0 0 0 22 0M20 30v4" />
    </>
  ),
  spark: <path d="M20 6c1.2 7.3 6.7 12.8 14 14-7.3 1.2-12.8 6.7-14 14-1.2-7.3-6.7-12.8-14-14 7.3-1.2 12.8-6.7 14-14z" />,
  topic: (
    <>
      <circle cx="15" cy="16" r="5" />
      <path d="M15 6v2M15 24v2M5 16h2M23 16h2M8 9l1.4 1.4M20.6 21.6 22 23M8 23l1.4-1.4M20.6 10.4 22 9" />
      <path d="M19 33h12a5 5 0 0 0 0-10 7 7 0 0 0-12.5 2" />
    </>
  ),
  persona: (
    <>
      <circle cx="20" cy="15" r="6" />
      <path d="M9 33c1.5-5.5 6-9 11-9s9.5 3.5 11 9" />
      <path d="M30 6l1.2 2.6L34 9l-2.1 1.9.5 2.8L30 12.3l-2.4 1.4.5-2.8L26 9l2.8-.4z" />
    </>
  ),
};

/* a rounded tile holding one line icon (Pulse: the journey's service tiles) */
function Tile({ icon, className = "", style }: { icon: string; className?: string; style?: CSSProperties }) {
  return (
    <span style={style} className={`qp-tile flex size-[clamp(64px,5.9vw,114px)] items-center justify-center rounded-[clamp(14px,1.1vw,22px)] ${className}`}>
      <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-[42%] text-white/85">
        {ICONS[icon]}
      </svg>
    </span>
  );
}

/* ---------------------------------------------------------------- research: the process */

/** "We reached out to Cinephiles & TV buffs to understand their current experience with OTT
 *  platforms, mainly focusing on content discovery and consumption patterns." — then who they heard.
 *  Drawn as Pulse's journey: tiles at staggered heights over a dashed track of stages, each stage's
 *  particulars beneath it. Four equal columns. */
export function ResearchFlow() {
  /* Pulse's journey (5834:150143 over its stage track), spaced as the brief's sketch: four stages spread
     across the row, each tile at its own height with a dotted stem to its node, a dashed run of track
     under each stage (breaking between them), and the stage's name and what it covered beneath, set
     in two lines of about the same width */
  const steps = [
    { k: "Who", icon: "people", lines: ["Cinephiles", "& TV buffs"], top: "0px" },
    { k: "To understand", icon: "tv", lines: ["Current experience", "with OTT platforms"], top: "0px" },
    { k: "Focusing on", icon: "search", lines: ["Content discovery &", "consumption patterns"], top: "0px" },
    { k: "Voices", icon: "voices", lines: ["Couples, Families", "and Individuals"], top: "0px" },
  ];
  return (
    /* phones: a 2 × 2 grid of small cards, numbered in order, all alike */
    <ol className="relative grid grid-cols-2 gap-3 lg:grid lg:grid-cols-[repeat(3,minmax(0,1fr))_auto] lg:gap-x-0 lg:gap-y-12 [--t:clamp(64px,5.4vw,104px)]">
      {steps.map((s, i) => {
        const first = i === 0;
        const last = i === steps.length - 1;
        return (
          <li key={s.k} data-rv className={`relative flex flex-col rounded-[16px] border p-4 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 border-white/10 bg-white/[0.03]`}>
            <span aria-hidden="true" className="absolute right-4 top-4 font-mono text-[11px] tracking-[0.12em] text-white/30 lg:hidden">{String(i + 1).padStart(2, "0")}</span>
            <div className="relative hidden h-[calc(var(--t)+clamp(56px,5vw,96px))] lg:block">
              <Tile icon={s.icon} className="absolute left-0" style={{ top: s.top, width: "var(--t)", height: "var(--t)" }} />
              <span aria-hidden="true" className="qp-stem absolute bottom-0 left-[calc(var(--t)/2)] w-px" style={{ top: `calc(${s.top} + var(--t))` }} />
            </div>
            <Tile icon={s.icon} className="!size-10 !rounded-[11px] lg:hidden" />
            {/* one dashed track through every node, running off both edges of the screen (the body
                clips it, so it never scrolls) */}
            <div aria-hidden="true" className="relative hidden h-px lg:block">
              {first && <span className="qp-dash absolute inset-y-0 left-[-100vw] right-[-200vw]" />}
              <span className={`absolute left-[calc(var(--t)/2)] top-1/2 size-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full ${last ? "bg-accent shadow-[0_0_0_4px_rgba(243,103,18,0.18)]" : "border border-white/45 bg-[#0d0b0c]"}`} />
            </div>
            <span className={`${LABEL} mt-5 text-[var(--c-accent)] lg:mt-9`}>{s.k}</span>
            <p className={`mt-1.5 text-[15px] lg:mt-4 lg:text-md leading-[1.45] tracking-[-0.01em] ${last ? "text-white lg:text-accent" : "text-white"}`}>
              {s.lines.map((l, j) => (
                <span key={j} className="lg:block lg:whitespace-nowrap">
                  {l}
                  {j < s.lines.length - 1 ? " " : ""}
                </span>
              ))}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

/* ---------------------------------------------------------------- features: the index */

/** The four features at a glance: a tile for each (what it does, drawn), its number and name. */
export function FeatureIndex({ titles }: { titles: string[] }) {
  const icons = ["chat", "spark", "topic", "persona"];
  return (
    <ol className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
      {titles.map((t, i) => (
        <li key={t} data-rv className={`flex flex-col gap-5 lg:border-l lg:border-white/12 lg:pl-6 ${i === 0 ? "lg:border-l-0 lg:pl-0" : ""}`}>
          <Tile icon={icons[i] ?? "spark"} />
          <span className={`${LABEL} text-[var(--c-accent)]`}>{String(i + 1).padStart(2, "0")}</span>
          <span className="max-w-[14em] text-md leading-[1.3] tracking-[-0.01em] text-white">{t}</span>
        </li>
      ))}
    </ol>
  );
}

/* ---------------------------------------------------------------- outcomes */

/** The closing testimonial's outcomes, called out before the quote that states them. */
export function Outcomes() {
  const items = [
    { n: "MVP", t: "Launched at a tradeshow" },
    { n: "Awards", t: "Outstanding reviews and several industry awards" },
    { n: "NAB 2024", t: "BaM and Product of the Show awards" },
    { n: "Expanded", t: "To multiple projects, advancing the product roadmap" },
  ];
  return (
    <div>
      <p data-rv className={`${LABEL} mb-[clamp(24px,2.6vw,44px)] text-[var(--c-accent)]`}>
        Outcomes <span className="mx-2 text-white/30">—</span> <span className="text-white/55">In Quickplay’s words</span>
      </p>
      <ul className="grid border-t border-white/12 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((o, i) => (
          <li key={o.n} data-rv className={`flex flex-col gap-4 border-b border-white/12 py-[clamp(22px,2.4vw,40px)] sm:pr-6 lg:border-b-0 ${i ? "lg:border-l lg:border-white/12 lg:pl-6" : ""}`}>
            <span className="text-[clamp(32px,2.9vw,54px)] font-normal leading-none tracking-[-0.035em] text-white">{o.n}</span>
            <span className="max-w-[16em] font-mono text-[clamp(13px,0.95vw,17px)] leading-[1.45] text-white/55">{o.t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
