import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { CaseImage } from "@/components/CaseImage";
import { CaseChapterNav } from "@/components/work/CaseChapterNav";
import { CaseFlush } from "@/components/work/CaseFlush";
import { Haystack } from "@/components/work/QuickplayGraphics";
import { caseStudy } from "@/content/caseStudies";

/**
 * Quickplay, in the 2026 case study language: BIAL's column, chapters and type (bial.css), with its own
 * pieces in quickplay.css.
 *
 * Layout: Figma "Quickplay — New" (6196:24474): the hero, the overview with its four numbers, the statement,
 * three staggered problem cards, the voices, the question over the explorations, the six idea cards (their
 * images are the frame's own; phones get each picture without its words, the words as text), Ida's three states and the four features, each named above its screen.
 * Content: only the Quickplay entry in caseStudies.ts. The frame's placeholder copy (the statement, the
 * problem cards' words, "How do we get there" paragraphs and numbers, the Speak / Tailor / Engage cards, the
 * icon cloud) belongs to other cases and is not used; each slot carries Quickplay's own words instead.
 */

const Q = "/images/work/quickplay";
type V = CSSProperties & Record<`--${string}`, string | number>;
const c = caseStudy("quickplay")!;

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "discovery", label: "Discovery" },
  { id: "insight", label: "Insight" },
  { id: "strategy", label: "Strategy" },
  { id: "solution", label: "Solution" },
  { id: "impact", label: "Impact" },
];

/* the intro's own facts: "the media and entertainment industry", "Quickplay Media", "OTT solutions"; the
   research, the concepts and "a fully functioning model" */
const FACTS = [
  ["Industry", "Media & Entertainment"],
  ["Client", "Quickplay Media"],
  ["Platform", "OTT · TV"],
  ["Services", "Research · Concepts · Working model"],
] as const;

/* the frame's four rows, each said in the entry: IBC 2023 in Amsterdam, the MVP launched at a tradeshow;
   the BaM and Product of the Show awards at NAB 2024; "industry-first concepts"; the four features */
const STATS = [
  { n: "IBC ’23", l: ["Live MVP debut", "in Amsterdam"] },
  { n: "NAB ’24", l: ["BaM & Product of", "the Show awards"] },
  { n: "1st", l: ["Industry-first", "GenAI TV concepts"] },
  { n: "04", l: ["Discovery features", "in the live model"] },
] as const;

/* the strong words of the intro, as the old page set them */
function rich(s: string): ReactNode {
  return s.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

/* the entry's blocks, by type */
const blocks = c.chapters.flatMap((ch) => ("blocks" in ch ? ch.blocks : []));
const pick = <T extends (typeof blocks)[number]["type"]>(t: T) => blocks.filter((b) => b.type === t) as Extract<(typeof blocks)[number], { type: T }>[];
const kip = pick("quoteFig")[0];
const [challenge, , behaviours, ideasText, shiftsText, idaText] = pick("text");
const goals = pick("goals")[0].items.map((g) => (typeof g === "string" ? { title: g, body: "" } : { title: g.title, body: g.body ?? "" }));
const voices = pick("voices")[0].items;
const hmw = pick("banner")[0];
const ida = pick("trio")[0].items;
const features = pick("stack")[0].items;
const shifts = pick("shifts")[0].items;
const testimonial = (c.chapters.find((ch) => "testimonial" in ch) as { testimonial: { quote: string; name: string; role: string } }).testimonial;
const discoverText = (c.chapters.find((ch) => ch.id === "voice") as { blocks: { type: string; kicker?: string; body?: string[] }[] }).blocks[0];

/* Kip Schauer's closing sentence, as the frame's statement: its first half white, the rest grey */
const kipLine = (() => {
  const s = kip.quote.replace(/^[“"]|[”"]$/g, "").match(/[^.!?]+[.!?]+/g) ?? [kip.quote];
  const w = s[s.length - 1].trim().split(" ");
  return [w.slice(0, 5).join(" "), w.slice(5).join(" ")];
})();

/* the testimonial's line about the outcome, word for word */
const pull = (testimonial.quote.replace(/^[“"]|[”"]$/g, "").match(/[^.!?]+[.!?]+/g) ?? []).find((x) => /outstanding reviews/i.test(x))!.trim();

/* the frame's six idea cards, their images exported whole from it (6231:16314–16565); the words on them are
   the entry's, kept for readers here */
const IDEAS = [
  { f: "idea-lens.webp", m: "idea-lens-m.webp", w: 2928, h: 1138, mw: 1200, mh: 632, span: "w" },
  { f: "idea-couple.webp", m: "idea-couple-m.webp", w: 1914, h: 1429, mw: 1200, mh: 628, span: "l" },
  { f: "idea-weekly.webp", m: "idea-weekly-m.webp", w: 970, h: 1429, mw: 954, mh: 909, span: "s" },
  { f: "idea-dialogue.webp", m: "idea-dialogue-m.webp", w: 972, h: 1431, mw: 956, mh: 991, span: "s" },
  { f: "idea-assistant.webp", m: "idea-assistant-m.webp", w: 1916, h: 1431, mw: 1200, mh: 655, span: "l" },
  { f: "idea-globe.webp", m: "idea-globe-m.webp", w: 2928, h: 1352, mw: 1200, mh: 435, span: "w" },
] as const;
const ideas = pick("bento")[0].items;

const CHEV = ["#4a4744", "#5c5049", "#6f584a", "#855f47", "#995f3d", "#ad6136", "#c3642b", "#d96c23", "#e66916", "#f36609"];

/* the goal cards' pictures, in the product's own words (feature 2 and 4's screens) */
function GoalVisual({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="qp-gv">
        <span className="qp-orb">
          <video className="orb-mask" src={`${Q}/ida-listening.mp4`} poster={`${Q}/ida-listening-poster.webp`} muted loop playsInline data-autoplay aria-hidden="true" />
        </span>
        <span className="qp-glass qp-ask">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" /></svg>
          <span>I’m in the mood for a <span className="qp-voice">horror movie</span></span>
        </span>
      </div>
    );
  const rows = [
    { t: "Clear Skies and Clear Sights", s: "Weather based recommendations", on: true, icon: <path d="M12 4v1.5M5.6 6.6l1 1M4 13h1.5M18.4 6.6l-1 1M8.5 13a3.5 3.5 0 0 1 6.9-.8 3 3 0 1 1 .6 5.8H9.5a3 3 0 0 1-1-.2" /> },
    { t: "Personality Quiz", s: "Find a match based on your cinephile persona", on: false, icon: <><circle cx="10" cy="8.5" r="3.5" /><path d="M3.5 20a6.5 6.5 0 0 1 13 0M18 4.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" /></> },
  ];
  return (
    <ul className="qp-gens">
      {rows.map((r) => (
        <li key={r.t} className="qp-glass">
          <span className={r.on ? "qp-glass-on" : undefined}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{r.icon}</svg>
          </span>
          <span>
            <b>{r.t}</b>
            <small>{r.s}</small>
          </span>
        </li>
      ))}
    </ul>
  );
}

/* right-hand blocks whose longest line meets the right edge (CaseFlush) */
const FLUSH = [".bl-head > .bl-mono", ".bl-two > .bl-mono", ".qp-fhead > p"];
const FLUSH_GROUPS = [".bl-shifts strong"];

export function QuickplayCase() {
  return (
    <div className="bl qp">
      <CaseFlush blocks={FLUSH} groups={FLUSH_GROUPS} />
      {/* =================== Hero =================== */}
      <section aria-labelledby="case-title" className="bl-hero">
        <span aria-hidden="true" className="bl-glow" />
        <h1 id="case-title" data-rv className="bl-title">Quickplay</h1>
        <figure data-rv className="bl-hero-pic">
          <CaseImage src={c.hero.imgs[0].src} width={c.hero.imgs[0].w} height={c.hero.imgs[0].h} priority sizes="(min-width: 1024px) 66vw, 100vw" alt={c.hero.imgs[0].alt} />
        </figure>
        <div className="bl-hero-foot">
          <nav aria-label="Breadcrumb">
            <ol className="bl-crumb">
              <li><Link href="/">Home</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link href="/work">Work</Link></li>
              <li aria-hidden="true">›</li>
              <li aria-current="page">Quickplay</li>
            </ol>
          </nav>
          <p data-rv className="bl-sub">{c.title}</p>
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

        {/* =================== Overview =================== */}
        <section id="overview" aria-label="Overview" className="bl-col bl-over">
          <div className="bl-lead">
            {c.intro.map((p, i) => <p key={i} data-rv>{rich(p)}</p>)}
          </div>
          <dl className="bl-stats">
            {STATS.map((s) => (
              <div key={s.n} data-rv>
                <dd>{s.n}</dd>
                <dt>{s.l[0]}<br />{s.l[1]}</dt>
              </div>
            ))}
          </dl>
        </section>

        {/* =================== Statement: Google Cloud's words =================== */}
        <section aria-label="Statement" className="bl-col bl-state">
          {/* eslint-disable-next-line @next/next/no-img-element -- the frame's glowing mark */}
          <img src={`${Q}/statement-glow.webp`} alt="" aria-hidden="true" width={1366} height={1362} className="bl-mark" />
          <figure>
            <blockquote data-rv>
              <p>“{kipLine[0]} <span>{kipLine[1]}”</span></p>
            </blockquote>
            <figcaption data-rv className="qp-by">{kip.name}, Google Cloud</figcaption>
          </figure>
        </section>

        {/* =================== Challenge and goals: three staggered cards =================== */}
        <section id="challenge" aria-labelledby="t-chal" className="bl-col bl-sec">
          <h2 id="t-chal" data-rv className="bl-h2">The Challenge</h2>
          <p data-rv className="bl-kick qp-chal-k">{challenge.kicker}</p>
          <ol className="qp-probs">
            <li data-rv>
              <div className="qp-prob">
                <h3><span>01</span>A needle in a haystack</h3>
                <Haystack cols={7} rows={6} lit={2 * 7 + 4} caption={false} />
              </div>
              <p>{challenge.body![0]}</p>
            </li>
            {goals.map((g, i) => (
              <li key={g.title} data-rv>
                <div className="qp-prob">
                  <h3><span>0{i + 2}</span>{g.title}</h3>
                  <GoalVisual i={i} />
                </div>
                <p>{g.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* =================== How do we get there =================== */}
        <section id="discovery" aria-labelledby="t-disc" className="bl-col bl-sec">
          <h2 id="t-disc" data-rv className="bl-h2">How do we get there?</h2>
          <div className="bl-rule" data-in="" />
          <div className="bl-two">
            <p data-rv className="bl-kick">{discoverText.kicker}</p>
            <p data-rv className="bl-mono">{discoverText.body![0]}</p>
          </div>
          {/* the frame's photograph and large quote: the couple first, the other two at its foot */}
          <ol className="bl-voices qp-voices">
            {[voices[1], voices[0], voices[2]].map((v, i) => (
              <li key={v.who} data-rv={i ? "" : undefined}>
                <figure>
                  <CaseImage src={v.img.src} width={v.img.w} height={v.img.h} alt="" sizes="(min-width: 1024px) 27vw, 92vw" />
                  <figcaption>{v.who}</figcaption>
                </figure>
                <q>{v.quote.replace(/^[“"]|[”"]$/g, "")}</q>
              </li>
            ))}
          </ol>
        </section>

        {/* =================== How might we, over the explorations =================== */}
        <section aria-label="The question" className="bl-col bl-hmw qp-hmw">
          <CaseImage src={hmw.bg!.src} width={hmw.bg!.w} height={hmw.bg!.h} alt="" sizes="(min-width: 1024px) 80vw, 100vw" className="qp-hmw-bg" />
          <div>
            <CaseImage src={hmw.fg!.src} width={hmw.fg!.w} height={hmw.fg!.h} alt="" sizes="240px" className="qp-hmw-fg" />
            <p data-rv className="bl-eye">How might we</p>
            <p data-rv className="bl-q">{hmw.text.replace(/^How might we\s+/i, "")}</p>
          </div>
        </section>

        {/* =================== Emerging behaviours =================== */}
        <section id="insight" aria-labelledby="t-beh" className="bl-col bl-sec qp-beh">
          <h2 id="t-beh" data-rv className="bl-grad">Emerging behaviours of content discovery</h2>
          <p data-rv className="bl-mono">{behaviours.body![0]}</p>
          <figure data-rv>
            <CaseImage src={`${Q}/discovery.webp`} width={pick("image")[0].img.w} height={pick("image")[0].img.h} alt={pick("image")[0].img.alt} sizes="(min-width: 1024px) 77vw, 100vw" />
          </figure>
        </section>

        {/* =================== Ideas: the six cards =================== */}
        <section id="strategy" aria-labelledby="t-ideas" className="bl-col bl-sec">
          <div className="bl-head">
            <h2 id="t-ideas" data-rv className="bl-h2">Ideas that focus on behaviour change</h2>
            <p data-rv className="bl-mono">{ideasText.body![0]}</p>
          </div>
          <ol className="qp-ideas">
            {IDEAS.map((it, i) => (
              <li key={it.f} data-rv data-span={it.span}>
                {/* the frame's card carries these words; phones set them as text over the picture's own crop */}
                <h3 className="qp-idea-t"><span>0{i + 1}</span>{ideas[i].title}</h3>
                <p className="qp-idea-b">{ideas[i].body}</p>
                <CaseImage className="qp-idea-d" src={`${Q}/${it.f}`} width={it.w} height={it.h} alt={ideas[i].imgs[0].alt} sizes={it.span === "w" ? "(min-width: 1024px) 77vw, 1px" : it.span === "l" ? "(min-width: 1024px) 50vw, 1px" : "(min-width: 1024px) 26vw, 1px"} />
                <CaseImage className="qp-idea-m" src={`${Q}/${it.m}`} width={it.mw} height={it.mh} alt="" sizes="(min-width: 1024px) 1px, 92vw" />
              </li>
            ))}
          </ol>
        </section>

        {/* =================== Ida =================== */}
        <section id="solution" aria-labelledby="t-ida" className="bl-col bl-sec qp-ida">
          <h2 id="t-ida" data-rv className="bl-grad">Introducing “Ida”, your personal AI assistant</h2>
          <p data-rv className="qp-ida-sub">{idaText.body![0].replace(/\.$/, "")}</p>
          <ul>
            {ida.map((it, i) => (
              <li key={it.title} data-rv className={i === 1 ? "qp-lit" : undefined}>
                <video data-autoplay className="orb-mask" src={it.video.src} poster={it.video.poster} muted loop playsInline preload="none" aria-label={it.video.alt} />
                <h3>{it.title.charAt(0) + it.title.slice(1).toLowerCase()}</h3>
                <p>{it.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* =================== Features =================== */}
        <section aria-labelledby="t-feat" className="bl-col bl-sec qp-feats">
          <h2 id="t-feat" data-rv className="qp-feat-h">Features that elevate your watching experience</h2>
          {features.map((f) => (
            <div key={f.title} className="qp-feat">
              <div className="qp-fhead">
                <h3 data-rv>{f.title.charAt(0) + f.title.slice(1).toLowerCase()}</h3>
                <p data-rv>{f.body}</p>
              </div>
              <figure data-rv>
                <span aria-hidden="true" className="qp-under" />
                <video data-autoplay src={f.video.src} poster={f.video.poster} width={f.video.w} height={f.video.h} muted loop playsInline preload="none" aria-label={f.video.alt} />
              </figure>
            </div>
          ))}
        </section>

        {/* =================== Impact: key shifts, outcomes, the client's words =================== */}
        <section id="impact" aria-labelledby="t-shift" className="bl-col bl-sec">
          <div className="bl-head">
            <h2 id="t-shift" data-rv className="bl-h2">Focus on Key Shifts</h2>
            <p data-rv className="bl-mono">{shiftsText.body![0]}</p>
          </div>
          <ul className="bl-shifts">
            {shifts.map(([a, b]) => (
              <li key={a} data-in="">
                <span>{a}</span>
                <svg viewBox="0 0 273 26" fill="none" aria-hidden="true">
                  {CHEV.map((col, j) => <path key={j} d={`M${1 + j * 29} 1l10 12-10 12`} stroke={col} strokeWidth="2" style={{ "--j": j } as V} />)}
                </svg>
                <span className="sr-only">becomes</span>
                <strong>{b}</strong>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="t-out" className="bl-col bl-sec qp-out">
          <h2 id="t-out" data-rv className="bl-eye">Outcomes, in Quickplay’s words</h2>
          <ul>
            {[["MVP", "Launched at a tradeshow"], ["Awards", "Outstanding reviews and several industry awards"], ["NAB ’24", "BaM and Product of the Show awards"], ["Expanded", "To multiple projects, advancing the product roadmap"]].map(([n, t]) => (
              <li key={n} data-rv><strong>{n}</strong><span>{t}</span></li>
            ))}
          </ul>
          <figure className="qp-tm" data-rv>
            <CaseImage src={kip.img.src} width={kip.img.w} height={kip.img.h} alt={kip.img.alt} sizes="(min-width: 1024px) 42vw, 100vw" />
            <div>
              <blockquote><p>“{pull}”</p></blockquote>
              <figcaption>
                <span aria-hidden="true">{testimonial.name.split(" ").map((w) => w[0]).join("")}</span>
                <span><b>{testimonial.name}</b><small>{testimonial.role}</small></span>
              </figcaption>
            </div>
          </figure>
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
          <span aria-hidden="true" className="bl-peek"><CaseImage unoptimized src="/images/work/w-momverse.webp" width={1568} height={1101} alt="" sizes="65vw" /></span>
          <Link href="/work/hurun" className="bl-next-c" aria-label="Next project: Hurun India">
            <CaseImage unoptimized src="/images/work/w-hurun.webp" width={1568} height={1101} alt="Hurun India website on a phone over gold line illustrations: “Promoting Indian Entrepreneurship”" sizes="77vw" />
            <span aria-hidden="true">Read More</span>
          </Link>
          <span aria-hidden="true" className="bl-peek"><CaseImage unoptimized src="/images/work/w-minitv.webp" width={1568} height={1101} alt="" sizes="65vw" /></span>
        </div>
        <div className="bl-next-f">
          <p><span>Enterprise</span>Hurun India</p>
          <p>A facelift telling Hurun’s story of championing Indian entrepreneurship.</p>
        </div>
      </section>
    </div>
  );
}
