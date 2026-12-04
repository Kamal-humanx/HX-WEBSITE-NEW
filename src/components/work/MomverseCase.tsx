import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { CaseImage } from "@/components/CaseImage";
import { CaseFlush } from "@/components/work/CaseFlush";
import { CaseChapterNav } from "@/components/work/CaseChapterNav";

/**
 * Apollo Momverse, in the 2026 case study language, light mode.
 *
 * Visual language: Figma "Apollo Momverse - New" (6368:90345).
 * Content: only what the previous live page says. The frame's placeholder copy (73%, 2.4×, ITC Fabelle, the
 * journey maps, the airport tiles, myAadhaar's key shifts) is not Momverse's and is not used.
 * Assets follow the frames: hairline drawings, the app's own drop shape, real pictures, the ten chevrons. The thread
 * under the question is this case's own. The long phones are the live page's screens joined, in the frame's order.
 * Sizes are the frame's, through --u (1px at 1920); momverse.css. Phones have their own layout.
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

/* from the live page: "on phone and web" (its hero), UI/UX and development (its testimonial) */
const FACTS = [["Industry", "Healthcare"], ["Client", "Apollo 247"], ["Platform", "Phone and web"], ["Services", "UI/UX · Development"]] as const;

/* Figma 6368:90345, kept on the user's decision (2026-12-03); not on the previous live page */
const STATS: { n: string; l: string; count?: number; dec?: number; suf?: string; star?: boolean }[] = [
  { n: "73%", l: "Reduction in onboarding drop‑off", count: 73, suf: "%" },
  { n: "2.4×", l: "30-day retention increase", count: 2.4, dec: 1, suf: "×" },
  { n: "4.8", l: "App Store rating (was\u00a03.2)", star: true },
  { n: "73%", l: "User satisfaction score", count: 73, suf: "%" },
];

const VOICES: { t: string; who: string; q: string; art: ReactNode }[] = [
  { t: "Lack of relatable support", who: "Mother to be", q: "I was first to get pregnant in my friend circle and felt like there are too many out dated opinions from older generations.", art: <CaseImage src={`${A}/frame-1686560592-7.webp`} width={736} height={736} alt="" sizes="(min-width: 1024px) 24vw, 92vw" /> },
  /* the rest of what she said is the large quote under "How do we get there?" */
  { t: "Overwhelmed by opinions", who: "Mother to be", q: "Others giving opinions just overwhelms me.", art: <ArtOpinions /> },
  { t: "Desire to excel in their new role", who: "Mother to a 4yr old", q: "I want to be a good mother to both my children and need reassurance every now and then that I am doing a good job.", art: <CaseImage src={`${A}/frame-1686560592-5.webp`} width={736} height={736} alt="" sizes="(min-width: 1024px) 24vw, 92vw" /> },
];

const SHIFTS = [
  ["Hassle of finding the right info", "Find stage specific information"],
  ["Lack of trust in online information", "Leverage Apollo doctors"],
  ["Anxiety about the unknown", "Support from the community"],
] as const;
/* the frame's ten chevrons, grey to orange */
const CHEV = ["#d4d4d4", "#cfcac7", "#cbbfb8", "#c9ad9f", "#cc9b83", "#d28a67", "#da7b4b", "#e37034", "#eb6a1f", "#f36609"];

/* ---------------------------------------------------------------- illustrations */

/** a thread knotted at its start that loosens along the way and closes into a circle */
function thread(w: number, mid: number, r: number, ring: number, turns: number) {
  const end = w - ring * 3.3 - 4, cx = w - ring - 4, N = turns * 30, p: string[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, k = (1 - t) ** 0.85, a = t * turns * Math.PI * 2;
    /* it lingers in the knot, then runs on */
    const along = r * 1.25 + (end - r * 1.25) * t ** 2.3, size = r * k * (0.62 + 0.38 * Math.sin(a * 0.21 + 2)), tilt = a * 0.31;
    const u = Math.cos(a) * size * 1.15, v = Math.sin(a) * size * (0.55 + 0.4 * Math.sin(a * 0.17));
    const x = along + u * Math.cos(tilt) - v * Math.sin(tilt), y = mid + u * Math.sin(tilt) * 0.9 + v * Math.cos(tilt);
    p.push(`${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  /* dipping under the circle to its lowest point, and all the way round */
  return `${p.join("")}C${(end + ring * 0.7).toFixed(1)} ${mid} ${(end + ring * 0.9).toFixed(1)} ${mid + ring} ${cx} ${mid + ring}A${ring} ${ring} 0 0 0 ${cx} ${mid - ring}A${ring} ${ring} 0 0 0 ${cx} ${mid + ring}`;
}

/** across on desktop; `down` runs it down the phone's page, knot at the top */
function Thread({ down = false }: { down?: boolean }) {
  const id = down ? "mo-td" : "mo-ta";
  const [w, mid, r, ring, turns] = down ? [640, 170, 132, 74, 27] : [1450, 200, 165, 96, 34];
  return (
    <svg viewBox={down ? "0 0 340 690" : "0 0 1460 400"} fill="none" aria-hidden="true" className={`mo-thread ${down ? "mo-thread-d" : "mo-thread-a"}`} data-in="">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="40" y1="0" x2={w} y2="0">
          <stop stopColor="#8f86e0" />
          <stop offset="0.45" stopColor="#e489b4" />
          <stop offset="1" stopColor="#f0642a" />
        </linearGradient>
        <radialGradient id={`${id}g`}><stop stopColor="#ffb67c" stopOpacity="0.75" /><stop offset="1" stopColor="#ffb67c" stopOpacity="0" /></radialGradient>
      </defs>
      <g transform={down ? "matrix(0 1 -1 0 340 0)" : undefined}>
        <circle cx={w - ring - 4} cy={mid} r={ring * 1.95} fill={`url(#${id}g)`} className="mo-thread-g" />
        <path d={thread(w, mid, r, ring, turns)} pathLength={1} stroke={`url(#${id})`} strokeWidth={down ? 2.2 : 2.6} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/* drawn as the frames draw theirs: hairlines, no fills */
function ArtOpinions() {
  const B = [[20, 18, 128, 52], [170, 4, 112, 46], [232, 62, 118, 50], [78, 84, 130, 52], [4, 140, 112, 46], [196, 130, 126, 52], [104, 190, 124, 50], [246, 198, 100, 44]];
  return (
    <svg viewBox="0 0 360 270" fill="none" aria-hidden="true">
      {B.map(([x, y, w, h], i) => (
        <g key={i} stroke="#d85d23" strokeWidth="1.15" strokeOpacity={0.34 + (i % 4) * 0.14} strokeLinecap="round" strokeLinejoin="round" className="mo-bub" style={{ "--i": i } as V}>
          <path d={`M${x + 16} ${y}H${x + w - 16}a16 16 0 0 1 16 16V${y + h - 16}a16 16 0 0 1-16 16H${x + (i % 2 ? w - 22 : 36)}l-11 11v-11H${x + 16}a16 16 0 0 1-16-16V${y + 16}a16 16 0 0 1 16-16Z`} />
          <path d={`M${x + 18} ${y + h / 2 - 5}H${x + w - 20}M${x + 18} ${y + h / 2 + 6}H${x + w * 0.58}`} />
        </g>
      ))}
    </svg>
  );
}
/* each pillar with what the live page lists under it */
const PILLARS = [
  { t: "Personalise the experience", b: "Tools and products tailored to each stage.", img: "pillar-stage.webp", w: 800, h: 800, alt: "The app’s pregnancy ring, at week 17", f: ["Personalised to stage", "Web stories", "Curated checkups", "Know what’s next"] },
  { t: "Enhance credibility", b: "Expert-backed credible content to ease anxieties.", img: "pillar-doc.webp", w: 882, h: 1182, alt: "A doctor from the Momverse community", f: ["Check your symptoms", "Ask a doctor", "Spotlight on doctors and mothers", "Community"] },
  { t: "Make content consumable", b: "Delivered in formats that are easy to consume.", img: "pillar-baby.webp", w: 1000, h: 1000, alt: "A laughing baby, from the Momverse name generator", f: ["Article guides", "Stage based tips", "Revenue through relevance"] },
] as const;


/* ---------------------------------------------------------------- pieces */

/** a screen cropped to the part being described: `y` is where the crop starts, % of the screen's height */
function Screen({ f, w, h, y = 0, alt, sizes = "(min-width: 1024px) 23vw, 80vw", children }: { f: string; w: number; h: number; y?: number; alt: string; sizes?: string; children?: ReactNode }) {
  return (
    <figure className="mo-screen">
      <CaseImage src={`${A}/${f}.webp`} width={w} height={h} alt={alt} sizes={sizes} style={{ translate: `0 -${y}%` }} />
      {children}
    </figure>
  );
}
function Note({ t, b }: { t: string; b: string }) {
  return (
    <div className="mo-note">
      <h3>{t}</h3>
      <p>{b}</p>
    </div>
  );
}
function Chapter({ id, children }: { id: string; children: string }) {
  return <h2 id={id} data-rv className="mo-chap"><small>How might we</small> {children}</h2>;
}
/** the frame's long phone, a note beside each part; phones get each note with its own part of the screen.
    `at`: the note's top, `y`: where the phones' crop starts (% of the picture's height), `ar`: the crop's shape */
type LongNote = { t: string; b: string; at: number; side: "l" | "r"; y: number; ar: number; pic?: ReactNode };
function Long({ f, w, h, alt, notes, fit }: { f: string; w: number; h: number; alt: string; notes: LongNote[]; fit?: boolean }) {
  return (
    <div className="mo-long" data-fit={fit ? "" : undefined}>
      <figure className="mo-screen" data-rv><CaseImage src={`${A}/${f}`} width={w} height={h} alt={alt} sizes="(min-width: 1024px) 23vw, 92vw" /></figure>
      <ol>
        {notes.map((n) => (
          <li key={n.t} data-rv data-side={n.side} style={{ "--at": n.at, "--y": n.y, "--ar": n.ar } as V}>
            {n.pic}
            <Note t={n.t} b={n.b} />
            {!n.pic && <div aria-hidden="true" className="mo-crop"><CaseImage src={`${A}/${f}`} width={w} height={h} alt="" sizes="92vw" /></div>}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------------------------------------------------------------- page */

/* right-hand words stay left-aligned but sit so their longest line ends on the right edge (CaseFlush); a group
   moves together so its lines keep one starting edge */
const FLUSH = [".mo-two > .mo-mono:not(:first-child)", ".mo-head > .mo-mono:not(:first-child)", "#solution .mo-long > ol > li:nth-child(2) > .mo-note", "#credibility .mo-long > ol > li:nth-child(3) > .mo-note", ".mo-art > div:nth-child(4) > .mo-note"];
const FLUSH_GROUPS = [".mo-shifts strong", ".mo-stats dt"];

export function MomverseCase() {
  return (
    <div className="mo">
      <CaseFlush blocks={FLUSH} groups={FLUSH_GROUPS} />
      {/* =================== 1 / Hero =================== */}
      <section aria-labelledby="case-title" className="mo-hero">
        <span aria-hidden="true" className="mo-glow" />
        <h1 id="case-title" data-rv className="mo-title">Apollo<br /> Momverse</h1>
        <figure data-rv className="mo-hero-pic">
          <CaseImage src={`${A}/group-1707480934.webp`} width={3088} height={2833} priority sizes="(min-width: 1024px) 45vw, 92vw" alt="Momverse on phone and web: your personalised companion for all things parenting" />
        </figure>
        <div className="mo-hero-foot">
          <nav aria-label="Breadcrumb">
            <ol className="mo-crumb">
              <li><Link href="/">Home</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link href="/work">Work</Link></li>
              <li aria-hidden="true">›</li>
              <li aria-current="page">Apollo Momverse</li>
            </ol>
          </nav>
          <p data-rv className="mo-sub">Companion for all things parenting.</p>
        </div>
        <dl className="mo-facts">
          {FACTS.map(([k, v]) => (
            <div key={k} data-rv>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mo-body">
        <div className="mo-nav"><CaseChapterNav items={NAV} tone="light" /></div>

        {/* =================== 2 / Overview =================== */}
        <section id="overview" aria-label="Overview" className="mo-col mo-over">
          <div className="mo-lead">
            <p data-rv>Designed as a content-first platform, Momverse offers the benefits of the Apollo ecosystem: access to Apollo doctors, expert reviewed articles and purchase of essential products.</p>
            <p data-rv>Momverse also fosters a vibrant community of mothers in different stages of their journey, ensuring support every step of the way.</p>
          </div>
          <dl className="mo-stats">
            {STATS.map((s) => (
              <div key={s.l} data-rv>
                <dd data-count={s.count} data-dec={s.dec} data-suf={s.suf}>{s.n}{s.star && <small>★</small>}</dd>
                <dt>{s.l}</dt>
              </div>
            ))}
          </dl>
        </section>

        {/* =================== 3 / The X mark and the statement =================== */}
        <section aria-label="Statement" className="mo-col mo-state">
          {/* eslint-disable-next-line @next/next/no-img-element -- the light frame's glowing mark (6368:90349) */}
          <img src={`${A}/mark-light.webp`} alt="" aria-hidden="true" width={820} height={820} className="mo-mark" />
          <p data-rv>Anxiety is common across the motherhood journey. <span>Apollo Momverse is built to ease that.</span></p>
        </section>

        {/* =================== Goal =================== */}
        <section id="challenge" aria-labelledby="t-goal" className="mo-col mo-sec">
          <h2 id="t-goal" data-rv className="mo-h2">Goal</h2>
          <ol className="mo-goals">
            <li data-rv><span>01</span><p><b>Reduce anxiety</b> of users at every stage of motherhood</p></li>
            <li data-rv><span>02</span><p><b>Drive engagement</b> through relevant content, community, and commerce</p></li>
          </ol>
        </section>

        {/* =================== Voice of the user =================== */}
        <section id="discovery" aria-labelledby="t-voice" className="mo-col mo-sec">
          <div className="mo-head mo-head-v">
            <h2 id="t-voice" data-rv className="mo-h2">Voice of the User</h2>
            <p data-rv className="mo-mono">We reached out to women in different stages of motherhood to understand the issues they face.</p>
          </div>
          <ol className="mo-voices">
            {VOICES.map((v, i) => (
              <li key={v.t} data-rv>
                <div>
                  <h3><span>0{i + 1}</span>{v.t}</h3>
                  {v.art}
                </div>
                <p><b>{v.who}</b><q>{v.q}</q></p>
              </li>
            ))}
          </ol>
        </section>

        <section id="insight" aria-labelledby="t-get" className="mo-col mo-sec">
          <h2 id="t-get" data-rv className="mo-h2">How do we get there?</h2>
          <div className="mo-rule" data-in="" />
          <div className="mo-two">
            <p data-rv className="mo-mono max-lg:hidden">Anxiety in motherhood is driven by content overload, isolation and uncertainty.</p>
            <p data-rv className="mo-mono max-lg:hidden">Armed with these insights, we set out to create an experience that is both comforting and empowering. From easing anxieties with <b>expert-backed credible content</b>, to creating a supportive ecosystem of tools and products <b>tailored to each stage</b> and delivered in formats that are <b>easy to consume</b>, every element was thoughtfully designed with user intent in mind. These 3 points then became the pillars around which all our interventions are designed.</p>
            {/* phones: the same, in one sentence */}
            <p data-rv className="mo-mono lg:hidden">We set out to create an experience that is both comforting and empowering: <b>expert-backed credible content</b>, <b>tailored to each stage</b> and <b>easy to consume</b>.</p>
          </div>
          <figure className="mo-quote" data-rv>
            <CaseImage src={`${A}/frame-1686560592-3.webp`} width={1104} height={1104} alt="" sizes="(min-width: 1024px) 27vw, 92vw" />
            <blockquote>“I don’t trust any information that does not come from my doctor.”<cite>Mother to be</cite></blockquote>
          </figure>
        </section>

        {/* =================== How might we =================== */}
        <section aria-label="The question" className="mo-col mo-hmw">
          <p data-rv>How might we go from anxious parenting to happy parenting?</p>
          <div className="mo-hmw-v">
            <Thread />
            <Thread down />
            <div aria-hidden="true" className="mo-hmw-l"><span>Anxious parenting</span><span>Happy parenting</span></div>
          </div>
        </section>

        {/* =================== Pillars =================== */}
        <section id="strategy" aria-labelledby="t-pil" className="mo-col mo-sec">
          <div className="mo-head">
            <h2 id="t-pil" data-rv className="mo-h2">The 3 pillars of Apollo Momverse</h2>
            <p data-rv className="mo-mono">We followed these pillars while designing the platform that would be applicable across multiple stages of motherhood.</p>
          </div>
          {/* each pillar in the drop from Momverse's own logo, the shape its doctors stand in */}
          <ol className="mo-pillars">
            {PILLARS.map((p) => (
              <li key={p.t} data-rv>
                <figure><CaseImage src={`${A}/${p.img}`} width={p.w} height={p.h} alt={p.alt} sizes="(min-width: 1024px) 23vw, 40vw" /></figure>
                <div>
                  <h3>{p.t}</h3>
                  <p>{p.b}</p>
                </div>
                <ul>{p.f.map((f) => <li key={f}>{f}</li>)}</ul>
              </li>
            ))}
          </ol>
        </section>


      {/* =================== Every step of the way: the app's own stages, round its pregnancy ring =================== */}
      <section aria-labelledby="t-step" className="mo-stages" data-in="">
        <h2 id="t-step">Support every step of the way</h2>
        <div>
          <svg viewBox="0 0 1200 1200" fill="none" aria-hidden="true">{[330, 440, 560].map((v, i) => <circle key={v} cx="600" cy="600" r={v} stroke="#fff" strokeOpacity={0.75 - i * 0.18} strokeWidth="1.5" strokeDasharray={i === 1 ? "2 10" : undefined} strokeLinecap="round" />)}</svg>
          <CaseImage src={`${A}/stage-ring.webp`} width={880} height={880} alt="The app’s pregnancy ring, at week 17" sizes="(min-width: 1024px) 34vw, 80vw" />
          <ul>{["Preconception", "Pregnancy", "Birth"].map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      </section>

        {/* =================== Personalise =================== */}
        <section id="solution" aria-labelledby="t-per" className="mo-col mo-sec">
          <Chapter id="t-per">personalise the experience</Chapter>
          <Long
            f="home-long.webp" w={1080} h={4185}
            alt="Momverse home screen: the user’s week of pregnancy, recommended checkups and upcoming weekly changes"
            notes={[
              { t: "Personalised to stage", b: "Quick glance at everything the user needs to know about where they are in the journey", at: 14, side: "l", y: 10.8, ar: 0.86 },
              { t: "Curated checkups for relevant stage", b: "Leveraging the power of the Apollo universe and recommending relevant and timely checkups", at: 50, side: "r", y: 47.8, ar: 0.98 },
              { t: "Know what’s next in your personal journey", b: "Not only does the user know their current stage, they can also prepare for the next", at: 77, side: "l", y: 75.4, ar: 1.62 },
            ]}
          />
        </section>

      {/* =================== Web stories: the story's own photograph, grown to the page =================== */}
      <section aria-labelledby="t-story" className="mo-story" data-in="">
        <CaseImage className="mo-story-bg" src={`${A}/story-blur.webp`} width={320} height={289} alt="" sizes="100vw" />
        <div className="mo-col">
          <div>
            <h2 id="t-story">Web stories: what’s next for you</h2>
            <p>A deliberate shift from long articles to bite-sized, scrollable content for busy moms</p>
          </div>
          {/* the long article it shifts from, behind the story it becomes */}
          <figure aria-hidden="true" className="mo-screen mo-long-read"><CaseImage src={`${A}/full-scroll-view.webp`} width={1080} height={2400} alt="" sizes="(min-width: 1024px) 19vw, 10vw" /></figure>
          <figure className="mo-screen"><CaseImage src={`${A}/web-stories-mobile-translucent-bg.webp`} width={1440} height={3201} alt="A Momverse web story, full screen on the phone: Nutrition in Pregnancy" sizes="(min-width: 1024px) 23vw, 70vw" /></figure>
          <CaseImage className="mo-guide" src={`${A}/frame-1814106651.webp`} width={1689} height={1581} alt="This Week’s Guide card with stories on my baby, my exercises and my body" sizes="(min-width: 1024px) 26vw, 70vw" />
        </div>
      </section>

      {/* =================== Formats =================== */}
      <section aria-labelledby="t-for" className="mo-band">
        <h2 id="t-for" data-rv>Content formats that elevate the Momverse experience</h2>
        {/* the middle two taller, the outer two a pair behind them */}
        <div data-rv className="mo-fan">
          {([["fan-tools.webp", 424, 1089, "Tools and trackers"], ["full-scroll-view.webp", 1080, 2400, "Article guides"], ["fan-video.webp", 466, 1185, "Video guides"], ["fan-stage.webp", 421, 1089, "Stage based content"]] as const).map(([f, w, h, s]) => (
            <figure key={f}>
              <CaseImage src={`${A}/${f}`} width={w} height={h} alt="" sizes="23vw" />
              <figcaption>{s}</figcaption>
            </figure>
          ))}
        </div>
        {/* phones: the same four, one after another */}
        <ul>
          {([["full-scroll-view.webp", 1080, 2400, "Article guides", 180], ["format-video.webp", 440, 263, "Video guides", 270], ["format-tools.webp", 395, 554, "Tools and trackers", 285], ["format-week.webp", 1440, 1120, "Stage based content", 300]] as const).map(([f, w, h, s, px]) => (
            <li key={f} style={{ width: px }}>
              <CaseImage src={`${A}/${f}`} width={w} height={h} alt="" sizes="300px" />
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </section>

        {/* =================== Credibility =================== */}
        <section id="credibility" aria-labelledby="t-cre" className="mo-col mo-sec">
          <Chapter id="t-cre">enhance credibility</Chapter>
          <Long
            f="doctor-long.webp" w={1080} h={3933}
            alt="Momverse home screen: ask a doctor, then a symptom checker"
            notes={[
              { t: "Ask a doctor", b: "Entry points to communities in which questions are exclusively answered by Apollo doctors", at: 15, side: "l", y: 7.6, ar: 0.7 },
              { t: "Check your symptoms", b: "For when a user is anxious about the symptoms they are facing.", at: 70, side: "l", y: 55, ar: 0.7 },
              { t: "Spotlight on doctors and mothers", b: "Providing social proof to encourage users to be a part of the Momverse community", at: 20, side: "r", y: 0, ar: 1, pic: (
                <div className="mo-star">
                  <CaseImage src={`${A}/star-doctor.webp`} width={500} height={830} alt="Dr Pooja Shah, gynaecologist, one of the community’s stars" sizes="(min-width: 1024px) 18vw, 70vw" />
                  <CaseImage src={`${A}/star-posts.webp`} width={900} height={200} alt="120+ posts by moms, 100+ posts by doctors" sizes="(min-width: 1024px) 18vw, 70vw" />
                </div>
              ) },
            ]}
          />
        </section>


      <section aria-labelledby="t-com" className="mo-comm">
        <div className="mo-col">
          <div className="mo-head">
            <h2 id="t-com" data-rv className="mo-h2">Community</h2>
            <p data-rv className="mo-mono">A Momverse platform for users to connect with other moms and doctors, with posts and topics categorised according to stage.</p>
          </div>
          {/* the cards are set again in type from the app's own community screens, so they stay sharp */}
          <div className="mo-hub" data-in="">
            <svg viewBox="0 0 1400 1400" fill="none" aria-hidden="true">{[330, 470, 610, 690].map((r, i) => <circle key={r} cx="700" cy="700" r={r} stroke="#7f86e6" strokeOpacity={0.5 - i * 0.1} strokeWidth="1.5" strokeDasharray={i % 2 ? "2 11" : undefined} strokeLinecap="round" />)}</svg>
            <figure className="mo-screen"><CaseImage src={`${A}/non-onboarded-non-logged-in-2.webp`} width={810} height={1756} alt="Momverse community: a safe space to connect with moms just like you" sizes="(min-width: 1024px) 22vw, 80vw" /></figure>
            {/* phones: the feed opens with its own banner */}
            <figure className="mo-safe"><CaseImage src={`${A}/safe-space.webp`} width={810} height={444} alt="A safe space to connect with moms just like you" sizes="92vw" /></figure>
            <ol>
              <li style={{ "--i": 0 } as V}>
                <h3>Smart feed that caters to topics and posts that the user cares about</h3>
                <div className="mo-card">
                  <p className="mo-tabs"><b>All Posts</b><span>Popular Posts</span><span>Latest Posts</span></p>
                  <div className="mo-line"><CaseImage src={`${A}/av-mom.webp`} width={80} height={80} alt="" sizes="60px" /><p><b>Anonymous</b><br />From a mom to be</p></div>
                  <p><b>Facing some back pain</b></p>
                </div>
              </li>
              <li style={{ "--i": 1 } as V}>
                <h3>Posts and responses by expert doctors</h3>
                <div className="mo-card">
                  <div className="mo-line"><CaseImage src={`${A}/av-doctor.webp`} width={76} height={76} alt="" sizes="60px" /><p><b>Dr Pratibha Kanavi commented</b> on your post: This was very insightful…</p></div>
                </div>
              </li>
              <li style={{ "--i": 2 } as V}>
                <h3>Anonymous posting for those hard to talk about topics</h3>
                <div className="mo-card mo-ask">
                  <p className="mo-field">Is eating fish bad for pregnancy<i aria-hidden="true" /></p>
                  <p className="mo-anon">Post anonymously<span aria-hidden="true" /></p>
                </div>
              </li>
              <li style={{ "--i": 3 } as V}>
                <h3>Interest and stage relevant article and product prompts</h3>
                <div className="mo-card">
                  <div className="mo-line"><CaseImage src={`${A}/av-belly.webp`} width={240} height={240} alt="" sizes="60px" /><p>Here is a new post trending in the topic <b>Stages of Pregnancy</b></p></div>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>


        {/* =================== Consumable =================== */}
        <section id="consumable" aria-labelledby="t-con" className="mo-col mo-sec">
          <Chapter id="t-con">make content consumable</Chapter>
          <div className="mo-art">
            <div data-rv>
              <Note t="Jump to relevant sections with article guides" b="For quick access to sections of an article that are relevant to the user" />
              <CaseImage className="mo-sheet" src={`${A}/in-this-article-bottom-sheet.webp`} width={1090} height={1142} alt="In this article: a bottom sheet listing the article’s sections" sizes="(min-width: 1024px) 23vw, 80vw" />
            </div>
            <div data-rv><Screen f="full-scroll-view" w={1080} h={2400} alt="A Momverse article, full length" /></div>
            <div data-rv><Screen f="cluster-page" w={1080} h={2400} alt="Momverse topic page with quick tips for the user’s stage" /></div>
            <div data-rv><Note t="Quick relevant stage based tips" b="For all those times that the user has just a few minutes to read up, all they need is to go through these tips" /></div>
          </div>
        </section>

        <section aria-labelledby="t-rev" className="mo-col mo-sec mo-rev">
          <div className="mo-head">
            <h2 id="t-rev" data-rv className="mo-h2">Revenue through relevance</h2>
            <p data-rv className="mo-mono">The focus is to showcase curated content with subtle hints at relevant commerce. The user can then choose to buy products or book an appointment with a doctor specifically recommended for their stage.</p>
          </div>
          {/* the content in the middle; what it leads to, lifted out of its own screens on either side */}
          <div className="mo-lift" data-in="">
            <figure className="mo-screen">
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
        <section id="impact" aria-labelledby="t-shift" className="mo-col mo-sec">
          <h2 id="t-shift" data-rv className="mo-h2">Desired Shifts</h2>
          <ul className="mo-shifts">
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

        {/* =================== Testimonial =================== */}
        <section aria-label="What the client said" className="mo-col mo-sec">
          <figure className="mo-said" data-rv>
            <div aria-hidden="true"><CaseImage src={`${A}/group-1707480934.webp`} width={3088} height={2833} alt="" sizes="(min-width: 1024px) 40vw, 92vw" /></div>
            <blockquote>“HumanX team’s UI/UX is sharp, the development was relentless, and their project management capability is seamless. <span>As a result, their team will build you a damn good product. If you want a product that actually works and drives growth for your business, these are your people.”</span></blockquote>
            <figcaption>
              <span aria-hidden="true">TS</span>
              <p><b>Tarush Singhal</b>Head of Content Marketing, Apollo 247</p>
            </figcaption>
          </figure>
        </section>
      </div>

      {/* =================== Next project =================== */}
      <section aria-labelledby="t-next" className="mo-col mo-next">
        <div className="mo-next-h">
          <h2 id="t-next" data-rv>Explore our Next Project</h2>
          <Link href="/work" data-rv>View all</Link>
        </div>
        <div className="mo-next-r">
          <span aria-hidden="true" className="mo-peek"><CaseImage unoptimized src="/images/work/w-aadhaar-2026-v2.webp" width={1824} height={1280} alt="" sizes="65vw" /></span>
          <Link href="/work/bengaluru-international-airport" className="mo-next-c" aria-label="Next project: Bengaluru International Airport">
            <CaseImage unoptimized src="/images/work/bial-thumb.webp" width={1006} height={610} alt="Pulse, the BLR Airport app: the Welcome to Bengaluru home screen with Care by BLR services" sizes="77vw" />
            <span aria-hidden="true">Read More</span>
          </Link>
          <span aria-hidden="true" className="mo-peek"><CaseImage unoptimized src="/images/work/w-uno-bank-2026.webp" width={1824} height={1280} alt="" sizes="65vw" /></span>
        </div>
        <div className="mo-next-f">
          <p><span>Airport</span>Bengaluru International Airport</p>
          <p>Reimagining the platform that enhances the passenger experience and powers the digital airport economy.</p>
        </div>
      </section>
    </div>
  );
}
