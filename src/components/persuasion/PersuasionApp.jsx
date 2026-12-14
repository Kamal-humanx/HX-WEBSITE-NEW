"use client";
/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */

/*
 * The Art of Persuasion masterclass (humanx.io/communicationfordesigners), carried over as it was
 * from the previous site, where it ran as a self-contained React app embedded in a Webflow page:
 * the same markup, inline styles, copy, quiz scoring, modules and checklist. Progress is kept in
 * the visitor's browser (localStorage keys hx-completed, hx-checklist, hx-score), as before.
 * Its class styles and the old site's base styles it relied on are in persuasion.css.
 * Changed for this site only: the logo is a file instead of an inline data URL, and going back to
 * the top on a view change goes through the site's smooth scroller when it is running.
 */
import { Fragment, useEffect, useState } from "react";
import "./persuasion.css";

/* back to the top when the view changes, as the original did with window.scrollTo */
function toTop() {
  try {
    if (window.lenis) window.lenis.scrollTo(0, {});
    else window.scrollTo({ top: 0, behavior: "smooth" });
  } catch {
    window.scrollTo(0, 0);
  }
}

const Svg = (e) => {
    const { size: a = 24, color: i = "currentColor", fill: t = "none", style: r, children: l } = e;
    return (
      <svg
        width={a}
        height={a}
        viewBox="0 0 24 24"
        fill={t}
        stroke={i}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={r}
      >
        {l}
      </svg>
    );
  },
  ArrowRight = (e) => (
    <Svg {...e}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </Svg>
  ),
  CheckCircle2 = (e) => (
    <Svg {...e}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </Svg>
  ),
  Circle = (e) => (
    <Svg {...e}>
      <circle cx="12" cy="12" r="10" />
    </Svg>
  ),
  Play = (e) => (
    <Svg {...e}>
      <polygon points="6 3 20 12 6 21 6 3" />
    </Svg>
  ),
  RotateCcw = (e) => (
    <Svg {...e}>
      <polyline points="1 4 1 10 7 10" />
      <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
    </Svg>
  ),
  BookOpen = (e) => (
    <Svg {...e}>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </Svg>
  ),
  ExternalLink = (e) => (
    <Svg {...e}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </Svg>
  ),
  Sparkles = (e) => (
    <Svg {...e}>
      <path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5A2 2 0 0 0 15.5 9.94l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z" />
      <path d="M20 3v4" />
      <path d="M22 5h-4" />
      <path d="M4 17v2" />
      <path d="M5 18H3" />
    </Svg>
  ),
  ListChecks = (e) => (
    <Svg {...e}>
      <path d="m3 17 2 2 4-4" />
      <path d="m3 7 2 2 4-4" />
      <path d="M13 6h8" />
      <path d="M13 12h8" />
      <path d="M13 18h8" />
    </Svg>
  ),
  LOGO_URL = "/images/persuasion/humanx-logo.webp",
  VectorLogo = ({ size: e = 30, showTagline: a = !1, color: i = "#0E0E10" }) => {
    const t = Math.round(e * 1.05);
    return (
      <span
        style={{
          display: "inline-flex",
          flexDirection: "column",
          lineHeight: 1,
          fontFamily: "'General Sans', -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        <span style={{ position: "relative", display: "inline-flex", alignItems: "flex-start", whiteSpace: "nowrap" }}>
          <span style={{ fontWeight: 300, fontSize: `${e}px`, color: i, letterSpacing: "0.005em" }}>human</span>
          <svg
            width={t}
            height={t}
            viewBox="0 0 120 120"
            style={{ marginLeft: `${-Math.round(e * 0.04)}px`, marginTop: `${-Math.round(e * 0.42)}px`, flexShrink: 0 }}
            aria-label="X"
            role="img"
          >
            <defs>
              <linearGradient id="hxX1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#34509E" />
                <stop offset="28%" stopColor="#7A2E8F" />
                <stop offset="52%" stopColor="#C81E6E" />
                <stop offset="74%" stopColor="#EF4F3A" />
                <stop offset="100%" stopColor="#F7A23B" />
              </linearGradient>
              <linearGradient id="hxX2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F7A23B" />
                <stop offset="26%" stopColor="#EF4F3A" />
                <stop offset="50%" stopColor="#E12E78" />
                <stop offset="74%" stopColor="#7A2E8F" />
                <stop offset="100%" stopColor="#34509E" />
              </linearGradient>
            </defs>
            <g fill="none" strokeLinecap="round">
              <line x1="14" y1="10" x2="106" y2="110" stroke="url(#hxX1)" strokeWidth="17" />
              <line x1="106" y1="10" x2="14" y2="110" stroke="url(#hxX2)" strokeWidth="17" />
              <line x1="24" y1="8" x2="114" y2="104" stroke="#E12E78" strokeWidth="3.5" opacity="0.85" />
              <line x1="6" y1="18" x2="98" y2="116" stroke="#F7A23B" strokeWidth="3" opacity="0.8" />
              <line x1="96" y1="8" x2="6" y2="104" stroke="#34509E" strokeWidth="3.5" opacity="0.85" />
              <line x1="114" y1="18" x2="22" y2="116" stroke="#EF4F3A" strokeWidth="3" opacity="0.8" />
            </g>
          </svg>
        </span>
        {a && (
          <span
            style={{
              fontWeight: 400,
              fontSize: `${Math.round(e * 0.33)}px`,
              letterSpacing: "0.16em",
              color: i,
              marginTop: `${Math.round(e * 0.16)}px`,
            }}
          >
            elevate the experience
          </span>
        )}
      </span>
    );
  },
  HumanXMark = ({ size: e = 30, showTagline: a = !1, color: i = "#0E0E10" }) =>
    LOGO_URL ? (
      <img
        className="comunication-logo"
        src={LOGO_URL}
        alt="HumanX — elevate the experience"
        style={{ height: `${Math.round(e * (a ? 1.7 : 1.05))}px`, width: "auto", display: "block" }}
      />
    ) : (
      <VectorLogo size={e} showTagline={a} color={i} />
    ),
  QUIZ = [
    {
      q: "A senior PM dismisses your proposal in the first 30 seconds. Your next move?",
      options: [
        { label: "Drop it. Pick a battle that's easier to win", pts: 2 },
        { label: "Send a follow-up doc with way more supporting detail", pts: 5 },
        { label: "Book a 1:1 to ask what she's optimising for, not to re-pitch", pts: 10 },
        { label: "Bring it up again in the next group review with allies present", pts: 4 },
      ],
    },
    {
      q: "You need leadership to fund a redesign that won't show metrics for two quarters. You open with\u2026",
      options: [
        { label: "Side-by-side screenshots of competitors who already did this", pts: 5 },
        { label: "The cost of inaction \u2014 what we're losing every week we wait", pts: 10 },
        { label: "User quotes and a 90-second video reel of their frustration", pts: 7 },
        { label: "The Figma file with detailed annotations on what changes", pts: 2 },
      ],
    },
    {
      q: "Engineering says 'this adds three weeks \u2014 can we cut it?' You respond with\u2026",
      options: [
        { label: "'Sure, what's the simplest version that still solves the problem?'", pts: 6 },
        { label: "'Walk me through the three weeks \u2014 where's the slowest part?'", pts: 10 },
        { label: "'Let me check with my design lead and get back to you'", pts: 2 },
        { label: "'It's not negotiable \u2014 this is critical for the user'", pts: 4 },
      ],
    },
    {
      q: "You're opening a design review with the CEO in the room. You start with\u2026",
      options: [
        { label: "Screen one of the prototype, then click forward", pts: 3 },
        { label: "The user we're designing for and what's broken today", pts: 10 },
        { label: "Where this fits in the company's strategy and OKRs", pts: 8 },
        { label: "Three directions: ambitious, balanced, safe \u2014 let them weigh in", pts: 6 },
      ],
    },
    {
      q: "Your design got vetoed last quarter. You still believe it's right. What do you do?",
      options: [
        { label: "Find a different stakeholder who'll champion it instead", pts: 4 },
        { label: "Quietly hold it. Wait for the right moment to bring it up again", pts: 5 },
        { label: "Come back with new data or a changed context \u2014 then revisit", pts: 10 },
        { label: "Re-pitch the same idea with stronger conviction and better slides", pts: 3 },
      ],
    },
  ],
  MODULES = [
    {
      id: "influence",
      num: "01",
      title: "The art of influence",
      sub: "The single most important skill AI can't replace",
      speaker: "Jessica Fain",
      org: "Lenny's Podcast \xB7 Webflow, ex-Slack",
      duration: "1h 34m",
      videoId: "RP4vJeIb7WU",
      thumbnailUrl: "https://i.ytimg.com/vi/RP4vJeIb7WU/maxresdefault.jpg",
      why: "Jessica was Chief of Staff to the CPO at Slack. She watched executives make decisions for years and figured out the pattern most product folks miss. The highest-signal episode Lenny has ever shipped on influence \u2014 and it's a masterclass in why most great ideas die unnecessarily.",
      takeaways: [
        "Executive calendars are 'strobe lights' \u2014 the first 30 seconds of any meeting carry the whole context-setting load.",
        "Stop pitching for approval. Start co-creating with the exec \u2014 go in to learn, not to convince.",
        "When a leader says something that seems wrong: 'That's so interesting. What led you to believe that?' is the unlock.",
      ],
      exercise:
        "Before your next stakeholder review, write down what THEY are optimising for at the company level \u2014 not what you want from the meeting. Open with that, in 60 seconds.",
    },
    {
      id: "articulate",
      num: "02",
      title: "Articulate your decisions",
      sub: "Defend your work without getting defensive",
      speaker: "Tom Greever",
      org: "Author, Articulating Design Decisions",
      duration: "55 min",
      videoId: "gCQIyH6i8YQ",
      thumbnailUrl: "https://i.ytimg.com/vi/gCQIyH6i8YQ/maxresdefault.jpg",
      why: "Tom literally wrote the book. The whole talk is about turning 'I don't like it' into a productive conversation \u2014 translating gut feedback into language you can actually engage with. Every product designer should watch this once a year.",
      takeaways: [
        "Listen for the real concern hiding underneath the surface objection. 'Make it pop' is never about pop.",
        "Frame every decision around the user's goal, not the pixel. Specifics beat aesthetics every time.",
        "Close every review by repeating back what was decided \u2014 and put it in writing. Memory is unreliable; Slack is searchable.",
      ],
      exercise:
        "Next time someone gives vague feedback ('feels off', 'not right'), respond with one question: 'Tell me what you'd want a user to feel here.' Notice what shifts.",
    },
    {
      id: "storytelling",
      num: "03",
      title: "Storytelling for product",
      sub: "Stop showing screens. Start telling stories.",
      speaker: "Donna Lichaw",
      org: "Author, The User's Journey",
      duration: "44 min",
      videoId: "o1BtPn7CsV8",
      thumbnailUrl: "https://i.ytimg.com/vi/o1BtPn7CsV8/maxresdefault.jpg",
      why: "Donna came from film and brings narrative structure to product. After this you'll never present a flow as a linear walkthrough again \u2014 you'll present it as a story with a hero, a stake, and a payoff. This single shift changes how rooms react to your work.",
      takeaways: [
        "Every product moment has a beginning, middle, and end. So should your presentation.",
        "Make the user the hero. Your design is the supporting cast \u2014 never the main character.",
        "Find the cliffhanger \u2014 the moment of tension where the user almost gives up. Design for that, present from that.",
      ],
      exercise:
        "Take a flow you're working on. Write it out as three acts: setup (the user's situation), conflict (what's hard), resolution (how the design helps). Use this as your opening slide next review.",
    },
    {
      id: "persuasion",
      num: "04",
      title: "The persuasion playbook",
      sub: "Behavioural economics for product designers",
      speaker: "Rory Sutherland",
      org: "Vice Chairman, Ogilvy \xB7 Author of Alchemy",
      duration: "1h",
      videoId: "8V__yo-T5wU",
      thumbnailUrl: "https://i.ytimg.com/vi/8V__yo-T5wU/maxresdefault.jpg",
      why: "Rory is the most quotable persuasion mind on the planet. This talk is the product designer's missing manual: why perception beats specification, why irrational solutions outperform logical ones, and why most of the value in a product lives in how it FEELS, not what it does.",
      takeaways: [
        "Reframing is cheaper than rebuilding. Sometimes the design doesn't need to change \u2014 the language around it does.",
        "Humans don't think what they feel, don't say what they think, and don't do what they say. Design for behaviour, not stated preference.",
        "The opposite of a good idea can also be a good idea. Stop optimising \u2014 try inverting.",
      ],
      exercise:
        "Pick a feature your team is shipping. List five ways to make it FEEL more valuable without changing a single line of code. Bring the best one to your next standup.",
    },
    {
      id: "taste",
      num: "05",
      title: "Taste, craft & quiet conviction",
      sub: "Making the case for opinionated work",
      speaker: "Karri Saarinen",
      org: "Lenny's Podcast \xB7 Co-founder & CEO, Linear",
      duration: "1h 40m",
      videoId: "4muxFVZ4XfM",
      thumbnailUrl: "https://i.ytimg.com/vi/4muxFVZ4XfM/maxresdefault.jpg",
      why: "Linear is the most-loved product on the internet \u2014 and Karri runs it without A/B tests, without focus groups, with one PM. This episode is gold because it's about communicating CONVICTION. How do you defend a design choice when the data is silent? Karri's answer rewires how you talk about taste.",
      takeaways: [
        "Build opinionated software. The more you flatten options to please everyone, the more invisible you become.",
        "Craft IS communication. A perfectly resolved interface tells stakeholders 'we know what we're doing' before you say a word.",
        "When you can't measure it, name it. 'This feels right because\u2026' followed by a real reason is more persuasive than any chart.",
      ],
      exercise:
        "Find one place in your product where you've said 'we'll let users choose' to avoid a hard call. Make the call. Write a one-paragraph defence of it. Share it with your team.",
    },
    {
      id: "feedback",
      num: "06",
      title: "The feedback loop",
      sub: "Receive without flinching. Give without flattening.",
      speaker: "Julie Zhuo",
      org: "Former VP Design, Facebook",
      duration: "32 min",
      videoId: "SWoZ5t5o24A",
      thumbnailUrl: "https://i.ytimg.com/vi/SWoZ5t5o24A/maxresdefault.jpg",
      why: "Julie ran design at Facebook through its hardest growth years. Her framing \u2014 feedback as a gift, not an audit \u2014 is the single biggest mindset shift most mid-level product designers need to unlock the next level.",
      takeaways: [
        "Ask for feedback at the level you want it: task-specific, behavioural, or 360. Vague asks get vague answers.",
        "When giving feedback: name the action, your reaction, the why. Optional: a suggestion. That's the whole formula.",
        "Always check if it landed. 'Does that resonate?' is the secret weapon \u2014 it turns a monologue into a conversation.",
      ],
      exercise:
        "This week, ask one teammate for behavioural feedback (not work feedback). Try: 'What's one thing I do that helps the team, and one thing I could do differently?' Listen. Don't defend.",
    },
  ],
  BONUS = {
    title: "The design process is dead",
    speaker: "Jenny Wen",
    org: "Head of Design at Claude \xB7 Lenny's Podcast",
    videoId: "eh8bcBIAAFo",
    blurb:
      "Jenny leads design at Anthropic and previously ran FigJam and Slides at Figma. In this March 2026 Lenny's episode, she argues the discovery \u2192 mock \u2192 iterate cycle most of us were taught is finished \u2014 and what's replacing it puts persuasion, taste, and conviction at the centre of the role. The most current take on what product design actually is right now.",
  },
  CHECKLIST = [
    { id: "c1", from: "01", text: "Open every meeting by setting context in 60 seconds \u2014 the user, the goal, the ask." },
    { id: "c2", from: "01", text: "Go in to learn, not to convince. Map what your stakeholder is optimising for before you pitch." },
    { id: "c3", from: "01", text: "Use 'That's interesting \u2014 what led you to believe that?' instead of disagreeing." },
    { id: "c4", from: "02", text: "Trade 'I don't like it' for 'Tell me what you'd want a user to feel here.'" },
    { id: "c5", from: "02", text: "Close every review by writing down the decisions made. Memory fades; Slack is searchable." },
    { id: "c6", from: "03", text: "Open with the user problem, not the prototype. Make the user the hero." },
    { id: "c7", from: "03", text: "Find the cliffhanger \u2014 the moment a user nearly gives up \u2014 and present from there." },
    { id: "c8", from: "04", text: "Reframe before you rebuild. Often the design is fine; the language around it isn't." },
    { id: "c9", from: "04", text: "Design for behaviour, not stated preference. People don't do what they say." },
    { id: "c10", from: "05", text: "Make the call. When you let everyone 'choose', you become invisible." },
    { id: "c11", from: "06", text: "End every share with 'Does that resonate?' Turn monologues into conversations." },
    { id: "c12", from: "06", text: "Ask one teammate for behavioural feedback this month \u2014 not work feedback." },
  ],
  getBand = (e) =>
    e <= 40
      ? {
          label: "The Quiet Maker",
          tagline: "Strong craft. Time to step into the room.",
          desc: "Your instinct is to let the work speak \u2014 that's a beautiful trait, and a ceiling. The most senior product designers you'll ever meet are also the most influential, not because they pitch louder, but because they understand how decisions actually get made. Start at Module 01 with Jessica Fain and move sequentially.",
          start: "influence",
        }
      : e <= 70
        ? {
            label: "The Persuader",
            tagline: "You move conversations. Now learn to move organisations.",
            desc: "You can hold your ground in a review and you've stopped saying 'because it looks better'. Storytelling and behavioural persuasion are where mid-level product designers level up to senior. Jump to Modules 03 and 04 \u2014 Donna Lichaw and Rory Sutherland will sharpen the edge.",
            start: "storytelling",
          }
        : {
            label: "The Influencer",
            tagline: "Top tier. Push the ceiling.",
            desc: "You communicate decisions, run reviews, and people actually do what you suggest. The next frontier: behavioural persuasion and quiet conviction at the executive level. Modules 04 (Sutherland) and 05 (Saarinen) are calibrated for you.",
            start: "persuasion",
          };
export default function PersuasionApp() {
  const [e, a] = useState("home"),
    [i, t] = useState(null),
    [r, l] = useState(0),
    [n, c] = useState([]),
    [d, s] = useState({}),
    [o, g] = useState({}),
    [m, u] = useState(null);
  (useEffect(() => {
    try {
      const p = localStorage.getItem("hx-completed");
      p && s(JSON.parse(p));
      const h = localStorage.getItem("hx-checklist");
      h && g(JSON.parse(h));
      const y = localStorage.getItem("hx-score");
      y && u(JSON.parse(y));
    } catch {}
  }, []),
    useEffect(() => {
      toTop();
    }, [e, i]));
  const f = (p) => {
      s(p);
      try {
        localStorage.setItem("hx-completed", JSON.stringify(p));
      } catch {}
    },
    v = (p) => {
      g(p);
      try {
        localStorage.setItem("hx-checklist", JSON.stringify(p));
      } catch {}
    },
    b = (p) => {
      u(p);
      try {
        localStorage.setItem("hx-score", JSON.stringify(p));
      } catch {}
    },
    w = Object.values(d).filter(Boolean).length,
    x = Object.values(o).filter(Boolean).length;
  return (
    <div style={{ background: "#FFFFFF", minHeight: "100vh", color: "#0E0E10" }}>
      <nav
        style={{
          padding: "20px 32px",
          borderBottom: "1px solid #E5E2DD",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "sticky",
          top: 0,
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(8px)",
          zIndex: 50,
        }}
      >
        <a href="https://www.humanx.io/" style={{ cursor: "pointer", display: "flex", alignItems: "center", textDecoration: "none" }}>
          <HumanXMark size={30} />
        </a>
        <div className="hx-body" style={{ display: "flex", gap: "24px", alignItems: "center" }}>
          <button
            className="perception-btn"
            onClick={() => a("checklist")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "'General Sans', -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: "14px",
              fontWeight: 500,
              color: "#0E0E10",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <ListChecks size={16} /> Persuasion Checklist {x > 0 && <span style={{ color: "#6B6B70" }}>· {x}/12</span>}
          </button>
          <span className="hx-eyebrow" style={{ display: "flex", gap: "12px" }}>
            <span>{w}/6 modules</span>
            {m !== null && (
              <Fragment>
                <span>·</span>
                <span>Score {m}</span>
              </Fragment>
            )}
          </span>
        </div>
      </nav>
      <div className="hx-body" style={{ maxWidth: "1140px", margin: "0 auto", padding: "0 32px" }}>
        {e === "home" && <HomeView setView={a} setActiveModule={t} completed={d} />}
        {e === "quiz" && (
          <QuizView
            quizStep={r}
            setQuizStep={l}
            answers={n}
            setAnswers={c}
            onComplete={(p) => {
              (b(p), a("result"));
            }}
          />
        )}
        {e === "result" && (
          <ResultView
            score={m}
            setView={a}
            setActiveModule={t}
            resetQuiz={() => {
              (c([]), l(0), a("quiz"));
            }}
          />
        )}
        {e === "module" && i && <ModuleView module={i} setView={a} setActiveModule={t} completed={d} saveCompleted={f} />}
        {e === "checklist" && <ChecklistView checked={o} saveChecked={v} setView={a} setActiveModule={t} />}
      </div>
      <footer style={{ borderTop: "1px solid #E5E2DD", marginTop: "100px", padding: "48px 32px", background: "#FAFAF7" }}>
        <div
          className="hx-body"
          style={{
            maxWidth: "1140px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "40px",
            alignItems: "start",
          }}
        >
          <div>
            <a href="https://www.humanx.io/" style={{ display: "inline-block", textDecoration: "none" }}>
              <HumanXMark size={30} showTagline />
            </a>
            <p className="hx-display" style={{ fontSize: "32px", margin: "24px 0 0", lineHeight: 1.1, maxWidth: "440px" }}>
              Don't just let the work <span className="hx-italic hx-grad-text">do the talking.</span>
            </p>
            <p style={{ fontSize: "14px", color: "#6B6B70", margin: "16px 0 0", maxWidth: "440px", lineHeight: 1.5 }}>
              The Art of Persuasion Masterclass, by HumanX. Curated talks on influence, persuasion, and behaviour change — the skills that
              turn craft into outcomes.
            </p>
          </div>
          <div className="hx-eyebrow" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ color: "#0E0E10", fontWeight: 600 }}>HumanX</span>
            <a href="https://www.humanx.io" target="_blank" rel="noreferrer" style={{ color: "#6B6B70", textDecoration: "none" }}>
              humanx.io
            </a>
            <a href="https://www.humanx.io/work" target="_blank" rel="noreferrer" style={{ color: "#6B6B70", textDecoration: "none" }}>
              Our work
            </a>
            <a href="https://www.humanx.io/podcast" target="_blank" rel="noreferrer" style={{ color: "#6B6B70", textDecoration: "none" }}>
              Unmistakably Human podcast
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
function HomeView({ setView: e, setActiveModule: a, completed: i }) {
  return (
    <div className="hx-fade">
      <section style={{ padding: "100px 0 80px" }}>
        <div className="hx-eyebrow" style={{ display: "none", marginBottom: "32px" }}>
          Influence · Articulation · Storytelling · Persuasion
        </div>
        <h1
          className="hx-display"
          style={{
            fontSize: "clamp(48px, 8.5vw, 104px)",
            lineHeight: 0.98,
            margin: "0 0 32px",
            fontWeight: 600,
            letterSpacing: "-0.045em",
            maxWidth: "900px",
          }}
        >
          The Art of <span className="hx-grad-text">Persuasion</span>
          <span
            style={{
              display: "block",
              fontFamily: "'General Sans', -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: "30px",
              fontWeight: 500,
              lineHeight: "1.4",
              color: "#6B6B70",
              letterSpacing: "0",
              marginTop: "16px",
            }}
          >
            A curated series of talks from experts
          </span>
        </h1>
        <p
          style={{
            display: "none",
            fontSize: "21px",
            maxWidth: "680px",
            lineHeight: 1.5,
            color: "#3A3A3F",
            marginBottom: "48px",
            fontWeight: 400,
          }}
        >
          Six curated modules on influence, articulation, storytelling, and behavioural persuasion. Taught by Jessica Fain, Tom Greever,
          Donna Lichaw, Rory Sutherland, Karri Saarinen, and Julie Zhuo. Built for product designers who've realised the work alone isn't
          moving the org.
        </p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <button className="hx-btn-primary" onClick={() => e("quiz")}>
            <Sparkles size={16} /> Take the 2-minute quiz
          </button>
          <button className="hx-btn-secondary" onClick={() => e("checklist")}>
            <ListChecks size={16} /> See the Persuasion Checklist
          </button>
        </div>
      </section>
      <div className="hx-rule" />
      <section style={{ padding: "80px 0", display: "grid", gridTemplateColumns: "1fr 2fr", gap: "80px", alignItems: "start" }}>
        <h2 className="hx-display" style={{ fontSize: "44px", margin: 0, lineHeight: 1 }}>
          Don't just let the work
          <br />
          <span className="hx-italic hx-grad-text">do the talking.</span>
        </h2>
        <div style={{ fontSize: "18px", lineHeight: 1.6, color: "#1F1F23" }}>
          <p style={{ margin: "0 0 18px" }}>
            This isn't another course on Figma shortcuts or portfolio polish. It's not theory you'll forget by Friday.
          </p>
          <p style={{ margin: "0 0 18px" }}>
            It's a focused programme on the skills that compound — influence, articulation, storytelling, persuasion. The skills that turn
            craft into outcomes and designers into decision-makers.
          </p>
          <p style={{ margin: 0, color: "#6B6B70" }}>
            Curated from Lenny's Podcast, Rory Sutherland, and the modern canon. Each module pairs a video with one drill you can run on
            real work this week.
          </p>
        </div>
      </section>
      <div className="hx-rule" />
      <section style={{ padding: "80px 0" }} className="hx-six-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: "48px" }}>
          <h2 className="hx-display" style={{ fontSize: "44px", margin: 0 }}>
            The <span className="hx-italic">Talks</span>
          </h2>
          <span className="hx-eyebrow">Sequential or à la carte</span>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "0",
            borderTop: "1px solid #E5E2DD",
          }}
        >
          {MODULES.map((t, r) => (
            <div
              key={t.id}
              className="hx-card hx-card-clickable"
              style={{
                padding: "32px",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "300px",
                borderTop: "none",
                borderLeft: r % 3 === 0 ? "1px solid #E5E2DD" : "none",
              }}
              onClick={() => {
                (a(t), e("module"));
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "20px" }}>
                  <span className="hx-display" style={{ fontSize: "22px", color: "#A0A0A5", lineHeight: 1 }}>
                    /{t.num}
                  </span>
                  {i[t.id] ? <CheckCircle2 size={18} color="#0E0E10" /> : <Circle size={18} color="#D5D2CC" />}
                </div>
                <h3 className="hx-display" style={{ fontSize: "30px", lineHeight: 1.05, margin: "0 0 12px" }}>
                  {t.title}
                </h3>
                <p className="hx-italic" style={{ fontSize: "16px", color: "#6B6B70", margin: 0, lineHeight: 1.4 }}>
                  {t.sub}
                </p>
              </div>
              <div
                style={{
                  marginTop: "32px",
                  paddingTop: "20px",
                  borderTop: "1px solid #E5E2DD",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 600 }}>{t.speaker}</div>
                  <div className="hx-eyebrow" style={{ marginTop: "2px" }}>
                    {t.duration}
                  </div>
                </div>
                <ArrowRight size={18} />
              </div>
            </div>
          ))}
        </div>
        {}
        <a
          href={`https://www.youtube.com/watch?v=${BONUS.videoId}`}
          target="_blank"
          rel="noreferrer"
          className="hx-card"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 2fr",
            gap: "40px",
            alignItems: "center",
            padding: "44px",
            marginTop: "40px",
            textDecoration: "none",
            color: "#0E0E10",
          }}
        >
          <div>
            <div className="hx-eyebrow hx-grad-text" style={{ marginBottom: "14px" }}>
              The closing act
            </div>
            <h3 className="hx-display" style={{ fontSize: "32px", margin: "0 0 10px", lineHeight: 1.05 }}>
              {BONUS.title}
            </h3>
            <div style={{ fontSize: "14px", fontWeight: 600 }}>{BONUS.speaker}</div>
            <div className="hx-eyebrow" style={{ marginTop: "3px" }}>
              {BONUS.org}
            </div>
          </div>
          <div>
            <p style={{ fontSize: "16px", lineHeight: 1.6, margin: "0 0 22px", color: "#1F1F23" }}>{BONUS.blurb}</p>
            <span className="hx-btn-secondary">
              <Play size={14} /> Watch on YouTube <ExternalLink size={12} />
            </span>
          </div>
        </a>
      </section>
      <section style={{ padding: "0 0 100px" }}>
        <div style={{ marginBottom: "40px", maxWidth: "660px" }}>
          <div className="hx-eyebrow" style={{ marginBottom: "16px" }}>
            Take it with you
          </div>
          <h2 className="hx-display" style={{ fontSize: "44px", margin: 0, lineHeight: 1 }}>
            Six talks, twelve <span className="hx-italic">moves.</span>
          </h2>
        </div>
        <div
          className="hx-card"
          style={{
            padding: "56px",
            display: "grid",
            gridTemplateColumns: "1fr 1.4fr",
            gap: "48px",
            alignItems: "center",
            background: "#0E0E10",
            color: "#FFFFFF",
            border: "none",
            borderRadius: "8px",
          }}
        >
          <div>
            <div className="hx-eyebrow" style={{ color: "#A0A0A5", marginBottom: "20px" }}>
              Practitioner's checklist
            </div>
            <h3 className="hx-display" style={{ fontSize: "48px", margin: 0, lineHeight: 1 }}>
              The Persuasion <span className="hx-italic hx-grad-text">Checklist.</span>
            </h3>
            <p style={{ fontSize: "16px", color: "#C5C5CA", margin: "20px 0 28px", lineHeight: 1.5, maxWidth: "380px" }}>
              Twelve highest-leverage moves distilled from across the masterclass. One-line actions you can run on real work this week.
            </p>
            <button className="hx-btn-secondary" style={{ borderColor: "#FFFFFF", color: "#FFFFFF" }} onClick={() => e("checklist")}>
              Open the checklist <ArrowRight size={16} />
            </button>
          </div>
          <div>
            {CHECKLIST.slice(0, 4).map((t) => (
              <div
                key={t.id}
                style={{ padding: "14px 0", borderTop: "1px solid #2A2A30", display: "flex", gap: "16px", alignItems: "start" }}
              >
                <span className="hx-display" style={{ fontSize: "18px", color: "#6B6B70" }}>
                  /{t.from}
                </span>
                <span style={{ fontSize: "15px", lineHeight: 1.5 }}>{t.text}</span>
              </div>
            ))}
            <div style={{ padding: "14px 0", borderTop: "1px solid #2A2A30", color: "#6B6B70", fontSize: "14px", fontStyle: "italic" }}>
              + 8 more →
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
function QuizView({ quizStep: e, setQuizStep: a, answers: i, setAnswers: t, onComplete: r }) {
  const l = QUIZ[e],
    n = ((e + 1) / QUIZ.length) * 100,
    c = (d) => {
      const s = [...i, d];
      (t(s), e + 1 >= QUIZ.length ? r(s.reduce((o, g) => o + g, 0) * 2) : a(e + 1));
    };
  return (
    <div className="hx-fade" style={{ padding: "80px 0", maxWidth: "760px", margin: "0 auto" }}>
      <div style={{ marginBottom: "48px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <span className="hx-eyebrow">
            Calibration · {e + 1} of {QUIZ.length}
          </span>
          <span className="hx-eyebrow">No wrong answers</span>
        </div>
        <div style={{ height: "2px", background: "#E5E2DD", overflow: "hidden" }}>
          <div className="hx-grad-bg" style={{ height: "100%", width: `${n}%`, transition: "width 0.4s ease" }} />
        </div>
      </div>
      <h2 className="hx-display" style={{ fontSize: "40px", lineHeight: 1.15, margin: "0 0 40px" }}>
        {l.q}
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {l.options.map((d, s) => (
          <button key={s} className="hx-quiz-option" onClick={() => c(d.pts)}>
            <span className="hx-italic" style={{ fontSize: "20px", marginRight: "14px", color: "#A0A0A5" }}>
              {String.fromCharCode(97 + s)}.
            </span>
            {d.label}
          </button>
        ))}
      </div>
    </div>
  );
}
function ResultView({ score: e, setView: a, setActiveModule: i, resetQuiz: t }) {
  const r = getBand(e ?? 0),
    l = MODULES.find((n) => n.id === r.start);
  return (
    <div className="hx-fade" style={{ padding: "80px 0", maxWidth: "820px", margin: "0 auto" }}>
      <div className="hx-eyebrow" style={{ marginBottom: "20px" }}>
        Your starting point
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: "20px", margin: "0 0 16px" }}>
        <span className="hx-display hx-grad-text" style={{ fontSize: "140px", lineHeight: 1 }}>
          {e}
        </span>
        <span className="hx-display" style={{ fontSize: "36px", color: "#A0A0A5" }}>
          /100
        </span>
      </div>
      <h1 className="hx-display" style={{ fontSize: "60px", lineHeight: 1, margin: "0 0 12px" }}>
        {r.label.split(" ").slice(0, -1).join(" ")} <span className="hx-italic">{r.label.split(" ").slice(-1)}</span>
      </h1>
      <p className="hx-italic" style={{ fontSize: "24px", color: "#6B6B70", margin: "0 0 28px" }}>
        {r.tagline}
      </p>
      <p style={{ fontSize: "18px", lineHeight: 1.6, color: "#1F1F23", marginBottom: "40px" }}>{r.desc}</p>
      <div className="hx-card" style={{ padding: "28px", marginBottom: "28px" }}>
        <div className="hx-eyebrow" style={{ marginBottom: "10px" }}>
          Recommended starting module
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px" }}>
          <div>
            <h3 className="hx-display" style={{ fontSize: "30px", margin: "0 0 4px", lineHeight: 1.1 }}>
              /{l.num} · {l.title}
            </h3>
            <div style={{ fontSize: "14px", color: "#6B6B70" }}>
              {l.speaker} · {l.duration}
            </div>
          </div>
          <button
            className="hx-btn-primary"
            onClick={() => {
              (i(l), a("module"));
            }}
          >
            Begin <ArrowRight size={16} />
          </button>
        </div>
      </div>
      <div style={{ display: "flex", gap: "12px" }}>
        <button className="hx-btn-secondary" onClick={() => a("home")}>
          <BookOpen size={14} /> Browse all modules
        </button>
        <button className="hx-btn-secondary" onClick={t}>
          <RotateCcw size={14} /> Retake quiz
        </button>
      </div>
    </div>
  );
}
function ModuleView({ module: e, setView: a, setActiveModule: i, completed: t, saveCompleted: r }) {
  const l = MODULES.findIndex((s) => s.id === e.id),
    n = MODULES[l + 1],
    c = MODULES[l - 1],
    d = !!t[e.id];
  return (
    <div className="hx-fade" style={{ padding: "60px 0" }}>
      <button
        onClick={() => a("home")}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          fontFamily: "'General Sans', -apple-system, BlinkMacSystemFont, sans-serif",
          fontSize: "13px",
          color: "#6B6B70",
          padding: 0,
          marginBottom: "24px",
        }}
      >
        ← All modules
      </button>
      <div style={{ display: "flex", gap: "16px", alignItems: "center", marginBottom: "24px" }}>
        <span className="hx-display" style={{ fontSize: "20px", color: "#A0A0A5" }}>
          /{e.num}
        </span>
        <span className="hx-eyebrow">
          {e.duration} · {e.org}
        </span>
      </div>
      <h1 className="hx-display" style={{ fontSize: "clamp(48px, 7vw, 80px)", lineHeight: 1, margin: "0 0 16px" }}>
        {e.title.split(" ").slice(0, -1).join(" ")} <span className="hx-italic">{e.title.split(" ").slice(-1)}</span>
      </h1>
      <p className="hx-italic" style={{ fontSize: "24px", color: "#6B6B70", margin: "0 0 48px" }}>
        {e.sub}
      </p>
      <a
        href={`https://www.youtube.com/watch?v=${e.videoId}`}
        target="_blank"
        rel="noreferrer"
        className="hx-video"
        style={{
          display: "block",
          position: "relative",
          paddingBottom: "56.25%",
          height: 0,
          marginBottom: "16px",
          borderRadius: "8px",
          overflow: "hidden",
          border: "1px solid #E5E2DD",
          textDecoration: "none",
          background: "#0E0E10",
        }}
      >
        <div className="hx-grad-bg" style={{ position: "absolute", inset: 0, opacity: 0.16 }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(120% 120% at 50% -10%, rgba(255,255,255,0.06) 0%, rgba(14,14,16,0) 55%)",
          }}
        />
        <div style={{ position: "absolute", left: "22px", bottom: "18px", right: "150px" }}>
          <div className="hx-display" style={{ color: "#FFFFFF", fontSize: "clamp(18px, 2.4vw, 24px)", lineHeight: 1.1 }}>
            {e.title}
          </div>
          <div className="hx-eyebrow" style={{ color: "rgba(255,255,255,0.7)", marginTop: "4px" }}>
            {e.speaker} · {e.duration}
          </div>
        </div>
        <img
          src={e.thumbnailUrl}
          referrerPolicy="no-referrer"
          alt={`${e.title} \u2014 ${e.speaker}`}
          onLoad={(s) => {
            const o = s.currentTarget;
            o.naturalWidth &&
              o.naturalWidth <= 121 &&
              o.dataset.fb !== "1" &&
              ((o.dataset.fb = "1"), (o.src = `https://i.ytimg.com/vi/${e.videoId}/hqdefault.jpg`));
          }}
          onError={(s) => {
            const o = s.currentTarget;
            o.dataset.fb !== "1"
              ? ((o.dataset.fb = "1"), (o.src = `https://i.ytimg.com/vi/${e.videoId}/hqdefault.jpg`))
              : (o.style.display = "none");
          }}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(14,14,16,0.3) 0%, rgba(14,14,16,0) 28%, rgba(14,14,16,0) 70%, rgba(14,14,16,0.34) 100%)",
          }}
        />
        <div
          className="hx-eyebrow"
          style={{
            position: "absolute",
            top: "20px",
            left: "22px",
            color: "rgba(255,255,255,0.9)",
            textShadow: "0 1px 6px rgba(0,0,0,0.6)",
          }}
        >
          Module /{e.num} · Video
        </div>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div
            className="hx-grad-bg hx-play"
            style={{
              width: "76px",
              height: "76px",
              borderRadius: "999px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 10px 36px rgba(0,0,0,0.5)",
            }}
          >
            <Play size={30} color="#FFFFFF" fill="#FFFFFF" style={{ marginLeft: "5px" }} />
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "16px",
            right: "16px",
            background: "rgba(14,14,16,0.78)",
            color: "#FFFFFF",
            padding: "7px 14px",
            borderRadius: "999px",
            fontSize: "13px",
            fontWeight: 500,
            display: "flex",
            alignItems: "center",
            gap: "6px",
            backdropFilter: "blur(4px)",
          }}
        >
          <ExternalLink size={13} /> Watch on YouTube
        </div>
      </a>
      <p className="hx-eyebrow" style={{ marginBottom: "48px", color: "#A0A0A5" }}>
        Opens in a new tab
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "60px", marginBottom: "60px" }}>
        <div>
          <div className="hx-eyebrow" style={{ marginBottom: "12px" }}>
            Why this one
          </div>
          <h3 className="hx-display" style={{ fontSize: "32px", margin: 0, lineHeight: 1.05 }}>
            <span className="hx-italic">Featuring</span>
            <br />
            {e.speaker}
          </h3>
        </div>
        <p style={{ fontSize: "18px", lineHeight: 1.6, color: "#1F1F23", margin: 0 }}>{e.why}</p>
      </div>
      <div className="hx-rule" style={{ marginBottom: "60px" }} />
      <div style={{ marginBottom: "60px" }}>
        <h3 className="hx-display" style={{ fontSize: "36px", margin: "0 0 28px" }}>
          Three things to <span className="hx-italic">walk away with</span>
        </h3>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {e.takeaways.map((s, o) => (
            <div
              key={o}
              style={{
                display: "flex",
                gap: "32px",
                alignItems: "start",
                padding: "28px 0",
                borderTop: "1px solid #E5E2DD",
                borderBottom: o === e.takeaways.length - 1 ? "1px solid #E5E2DD" : "none",
              }}
            >
              <span className="hx-display" style={{ fontSize: "44px", lineHeight: 1, color: "#A0A0A5", minWidth: "80px" }}>
                /0{o + 1}
              </span>
              <p style={{ fontSize: "18px", lineHeight: 1.5, margin: 0, fontWeight: 400, color: "#1F1F23" }}>{s}</p>
            </div>
          ))}
        </div>
      </div>
      <div style={{ background: "#0E0E10", color: "#FFFFFF", padding: "48px", marginBottom: "60px", borderRadius: "8px" }}>
        <div className="hx-eyebrow" style={{ color: "#A0A0A5", marginBottom: "16px" }}>
          This week's drill
        </div>
        <h3 className="hx-display" style={{ fontSize: "36px", margin: "0 0 20px", lineHeight: 1.05 }}>
          Try this on <span className="hx-italic hx-grad-text">real work.</span>
        </h3>
        <p style={{ fontSize: "18px", lineHeight: 1.6, margin: 0, color: "#E5E2DD" }}>{e.exercise}</p>
      </div>
      <div
        style={{
          marginBottom: "60px",
          textAlign: "center",
          padding: "40px 0",
          borderTop: "1px solid #E5E2DD",
          borderBottom: "1px solid #E5E2DD",
        }}
      >
        <button className={d ? "hx-btn-secondary" : "hx-btn-primary"} onClick={() => r({ ...t, [e.id]: !d })}>
          {d ? (
            <Fragment>
              <CheckCircle2 size={16} /> Completed · click to undo
            </Fragment>
          ) : (
            <Fragment>
              <CheckCircle2 size={16} /> Mark module complete
            </Fragment>
          )}
        </button>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
        {c ? (
          <button className="hx-btn-secondary" onClick={() => i(c)}>
            ← /{c.num} {c.title}
          </button>
        ) : (
          <div />
        )}
        {n ? (
          <button className="hx-btn-primary" onClick={() => i(n)}>
            Next: {n.title} <ArrowRight size={16} />
          </button>
        ) : (
          <button className="hx-btn-primary" onClick={() => a("home")}>
            Back to overview <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
function ChecklistView({ checked: e, saveChecked: a, setView: i, setActiveModule: t }) {
  const r = Object.values(e).filter(Boolean).length,
    l = (n) => a({ ...e, [n]: !e[n] });
  return (
    <div className="hx-fade" style={{ padding: "60px 0", maxWidth: "880px", margin: "0 auto" }}>
      <button
        onClick={() => i("home")}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          fontFamily: "'General Sans', -apple-system, BlinkMacSystemFont, sans-serif",
          fontSize: "13px",
          color: "#6B6B70",
          padding: 0,
          marginBottom: "24px",
        }}
      >
        ← Back to masterclass
      </button>
      <div className="hx-eyebrow" style={{ marginBottom: "20px" }}>
        Practitioner's checklist
      </div>
      <h1 className="hx-display" style={{ fontSize: "clamp(56px, 8vw, 96px)", lineHeight: 0.95, margin: "0 0 24px" }}>
        The Persuasion <span className="hx-italic hx-grad-text">Checklist.</span>
      </h1>
      <p style={{ fontSize: "20px", lineHeight: 1.5, color: "#3A3A3F", margin: "0 0 16px", maxWidth: "640px" }}>
        Twelve highest-leverage moves a product designer can run on real work this week. Distilled from across the masterclass — each linked
        back to the module it came from.
      </p>
      <p className="hx-italic" style={{ fontSize: "16px", color: "#6B6B70", margin: "0 0 48px" }}>
        Tick them off as you put each one into practice. Progress saves automatically.
      </p>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 0",
          borderTop: "1px solid #0E0E10",
          borderBottom: "1px solid #E5E2DD",
        }}
      >
        <span className="hx-display" style={{ fontSize: "28px" }}>
          {r} <span style={{ color: "#A0A0A5" }}>of 12 in practice</span>
        </span>
        <div style={{ width: "200px", height: "2px", background: "#E5E2DD", overflow: "hidden" }}>
          <div className="hx-grad-bg" style={{ height: "100%", width: `${(r / 12) * 100}%`, transition: "width 0.4s ease" }} />
        </div>
      </div>
      <div>
        {CHECKLIST.map((n, c) => {
          const d = !!e[n.id],
            s = MODULES.find((o) => o.num === n.from);
          return (
            <div key={n.id} className="hx-checklist-item" onClick={() => l(n.id)} style={{ alignItems: "start" }}>
              <span className="hx-display" style={{ fontSize: "20px", color: "#A0A0A5", minWidth: "44px", paddingTop: "2px" }}>
                {String(c + 1).padStart(2, "0")}
              </span>
              <div style={{ flex: 1 }}>
                <p
                  style={{
                    fontSize: "17px",
                    lineHeight: 1.5,
                    margin: 0,
                    color: d ? "#A0A0A5" : "#0E0E10",
                    textDecoration: d ? "line-through" : "none",
                    textDecorationThickness: "1px",
                    fontWeight: 400,
                  }}
                >
                  {n.text}
                </p>
                {s && (
                  <span
                    className="hx-eyebrow"
                    onClick={(o) => {
                      (o.stopPropagation(), t(s), i("module"));
                    }}
                    style={{
                      marginTop: "6px",
                      display: "inline-block",
                      cursor: "pointer",
                      textDecoration: "underline",
                      textDecorationColor: "#D5D2CC",
                    }}
                  >
                    From /{n.from} · {s.title}
                  </span>
                )}
              </div>
              <div style={{ paddingTop: "2px" }}>
                {d ? <CheckCircle2 size={22} color="#0E0E10" /> : <Circle size={22} color="#D5D2CC" />}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ padding: "60px 0", textAlign: "center" }}>
        <p
          className="hx-italic"
          style={{
            fontSize: "20px",
            color: "#6B6B70",
            margin: "0 0 24px",
            maxWidth: "520px",
            marginLeft: "auto",
            marginRight: "auto",
            lineHeight: 1.4,
          }}
        >
          Don't just let the work <span className="hx-grad-text">do the talking.</span>
        </p>
        <button className="hx-btn-primary" onClick={() => i("home")}>
          Back to the modules <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
