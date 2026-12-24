import Link from "next/link";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { CaseImage } from "@/components/CaseImage";
import { AadhaarWalk } from "@/components/work/AadhaarWalk";
import { CaseFlush } from "@/components/work/CaseFlush";
import { MoreWork } from "@/components/work/MoreWork";
import { NowChapters } from "@/components/work/NowChapters";

/**
 * Amazon Now (Figma "Amazon NOW", 7933:97790) in BIAL's 2026 case study language: bial.css carries the hero,
 * the facts, the column and the headings; amazon-now.css what is this page's own (nw-). Copy is the frame's.
 * Five problems, each told in its own chapters (NowChapters). Phones: rows of screens are swiped, the checkout
 * becomes the walkthrough, the arrows between screens give way to reading order.
 */

const N = "/images/work/amazon-now";
type V = CSSProperties & Record<`--${string}`, string | number>;

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "discovery", label: "Discovery" },
  { id: "insight", label: "Insight" },
  { id: "strategy", label: "Strategy" },
  { id: "solution", label: "Solution" },
  { id: "impact", label: "Impact" },
] as const;

const FACTS = [
  ["Industry", "Quick Commerce"],
  ["Client", "Amazon"],
  ["Platform", "Consumer App · Operation Dashboards"],
  ["Services", "Strategy · Research · UX/UI"],
] as const;

const PROBLEMS = [
  ["Catching up on the essentials", "Shoppers already expected live tracking, easy support and clear product information. Amazon Now had to meet that standard quickly."],
  ["Shopping took too much effort", "People had to know what they needed, then find it one product at a time."],
  ["Uncertainty around savings", "Indian shoppers are price-conscious. Amazon Now had to make its savings clear before they compared bills elsewhere."],
  ["Growth needed a shared foundation", "New features and markets needed one design system that could scale across Amazon’s quick commerce apps."],
  ["Operations had to keep pace", "As more dark stores opened, teams needed tools that could scale and keep ten-minute delivery possible."],
] as const;

const YEARS = [
  { y: "2024", f: "card-2024.webp", h: 818, alt: "The 2024 product card: two yogurts with price, weight and an Add button", l: ["Little room for tags and offers", "Related details, such as price and discount, sat too far apart"] },
  { y: "2025", f: "card-2025.webp", h: 895, alt: "The 2025 product card: ratings, delivery time, variants and a Sponsored tag added", l: ["Two cards per row", "Ratings and delivery time added", "Variant selection added", "Sponsored tag added", "Refreshed visual design"] },
  { y: "2026", f: "card-2026.webp", h: 920, alt: "The 2026 product card: three borderless cards in a row with more tags and delivery times", l: ["Three cards per row", "Borderless layout that can hold more information", "More delivery-time options as inventory grew"] },
];
/* the frame's run of chevrons, grey to Amazon Now's blue */
const CHEV = ["#80808080", "#78858999", "#718a92aa", "#6a8f9bbb", "#6395a4cc", "#5c9aad", "#559fb6", "#4ea4bf", "#47aac8", "#40afd1"];

const SHOP = [
  ["Need", "A need comes up."],
  ["Calculate", "Work out the products the need requires."],
  ["Search", "Look for the products one by one."],
  ["Decide", "Decide and compare between options."],
  ["Add", "Add the product to the cart."],
  ["Repeat", "Do it all again for every product."],
] as const;

const PLAN = [
  ["icon-need.svg", "Start with the need", "Help people work out what to buy"],
  ["icon-chat.svg", "Make it a conversation", "Help users describe their need and converse with the app about it."],
  ["icon-add.svg", "Suggest and add", "Curate relevant items for the user, and help them add all of those items at once."],
] as const;

const HEARD = [
  ["Users compare bill prices across apps", "People told us they compare the final bill before deciding where to order."],
  ["Some already had a favourite", "And didn’t want to switch from it."],
  ["No app always has the best deals", "No single application always gives the best savings, so unless you calculate the final bill, you wouldn’t really know where you’re saving the most."],
] as const;

/* the checkout's notes: `at` is the line's place down the screen (px of its 2117), `box` the part it is about */
const CHECKOUT = [
  { t: "Transparency of savings post-order", at: 263, box: [12, 156, 336, 212] },
  { t: "Total payable and deductibles", at: 1636, box: [24, 1594, 312, 66] },
  { t: "Transparency of cashback post-order", at: 1756, box: [24, 1664, 312, 160] },
  { t: "Net effective price after receiving cashback post-order", at: 1860, box: [24, 1828, 312, 62] },
];

const TREE = [
  ["Foundations", ["Colour System", "Typography", "Spacing & Sizing", "Icon Libraries", "Logos", "Illustrations", "Shadows, Elevation & Overlays", "Motion Design", "Writing Style"]],
  ["Structure", ["Elements", "Components & Patterns", "Modules"]],
  ["Rules", ["Design Principles / Vision / Philosophy", "Accessibility", "Implementation Guidelines", "Governance"]],
] as const;

const STORE = [
  ["Receive", "Stock arrives at the dark store."],
  ["Log", "Staff log each item in the app."],
  ["Store", "The app guides them to the exact place to store it."],
  ["Live", "The item joins the inventory and becomes available to shoppers."],
] as const;

/* ---------------------------------------------------------------- pieces */

function Problem({ n, id, children }: { n: number; id: string; children: ReactNode }) {
  return (
    <header>
      <p data-rv className="nw-prob">Problem 0{n}</p>
      <h2 id={id} data-rv className="bl-h2">{children}</h2>
    </header>
  );
}

/** a chapter's small label; its block carries the chapter for the list at the left */
function Label({ children }: { children: ReactNode }) {
  return <p data-rv className="nw-label">{children}</p>;
}

type Shot = readonly [file: string, w: number, h: number, alt: string, caption?: string];
/** a row of phone screens, side by side; swiped on phones. `children` are the arrows drawn over it */
function Row({ shots, className = "", sizes, label, children }: { shots: readonly Shot[]; className?: string; sizes: string; label: string; children?: ReactNode }) {
  return (
    <div className={`nw-row ${className}`}>
      <ul tabIndex={0} aria-label={label}>
        {shots.map(([f, w, h, alt, cap], i) => (
          <li key={f} data-rv style={{ "--i": i } as V}>
            {cap && <h4>{cap}</h4>}
            <figure><CaseImage src={`${N}/${f}`} width={w} height={h} alt={alt} sizes={sizes} /></figure>
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}

/** an arrow between screens, in Figma px of its own box; it draws itself as it comes in */
function Arrow({ id, box, d, head, from, to, className = "" }: { id: string; box: [number, number]; d: string; head: string; from: [number, number]; to: [number, number]; className?: string }) {
  return (
    <svg aria-hidden="true" data-in="" className={`nw-arrow ${className}`} viewBox={`0 0 ${box[0]} ${box[1]}`} fill="none" stroke={`url(#${id})`} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" style={{ "--w": box[0], "--h": box[1] } as V}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]}>
          <stop stopColor="#ff91d7" />
          <stop offset="1" stopColor="#f07412" />
        </linearGradient>
      </defs>
      <path d={d} pathLength={1} className="nw-line" />
      <path d={head} className="nw-tip" />
    </svg>
  );
}

const GREY = "Ten-minute delivery was already the standard expectation.";
const LIT = "We had to match it, then give people a better reason to choose Amazon Now.";

/* right-hand blocks whose longest line meets the right edge (CaseFlush) */
const FLUSH = [".nw-two > .nw-r"];

export function AmazonNowCase() {
  return (
    <div className="bl nw">
      <CaseFlush blocks={FLUSH} />
      {/* =================== Hero =================== */}
      <section aria-labelledby="case-title" className="bl-hero">
        <h1 id="case-title" data-rv className="bl-title">Amazon<br /> NOW</h1>
        {/* the home screen in front; the cart and Alaara come out from behind it */}
        <figure className="bl-hero-pic nw-hero" role="group" aria-label="Three Amazon Now screens">
          <CaseImage src={`${N}/hero-cart.webp`} width={675} height={1501} priority sizes="(min-width: 1024px) 15vw, 34vw" alt="Amazon Now cart: You’re saving ₹223, with each saving listed" />
          <CaseImage src={`${N}/hero-alaara.webp`} width={675} height={1501} priority sizes="(min-width: 1024px) 15vw, 34vw" alt="Alaara, Amazon Now’s shopping assistant, suggesting bread and condensed milk" />
          <CaseImage src={`${N}/hero-home.webp`} width={840} height={1867} priority sizes="(min-width: 1024px) 18vw, 44vw" alt="Amazon Now home screen: delivery in 8 minutes, deals, and the savings so far" />
        </figure>
        <div className="bl-hero-foot">
          <nav aria-label="Breadcrumb">
            <ol className="bl-crumb">
              <li><Link href="/">Home</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link href="/work">Work</Link></li>
              <li aria-hidden="true">›</li>
              <li aria-current="page">Amazon Now</li>
            </ol>
          </nav>
          <p data-rv className="bl-sub">Helping build Amazon Now in an established, competitive domain, into an app people trust.</p>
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
        <div className="bl-nav"><NowChapters items={NAV} /></div>

        {/* =================== Overview =================== */}
        <section id="overview" data-ch="overview" aria-label="Overview" className="bl-col nw-brief">
          <p data-rv>The brief</p>
          <p data-rv>Amazon Now entered Indian quick commerce in 2024, against competitors with a four-to-five-year head start. Our brief was to help it catch up and compete for an equal share of the market, grow revenue, scale operations, and then go beyond the industry standard.</p>
        </section>

        <section aria-label="Statement" className="bl-col bl-state">
          {/* eslint-disable-next-line @next/next/no-img-element -- the frame's glowing X, glow included */}
          <img src={`${N}/mark.webp`} alt="" aria-hidden="true" width={683} height={681} className="bl-mark" />
          <p>
            <em>{GREY}</em>{" "}
            <strong data-scrub="">{LIT.split(" ").map((w, i) => <Fragment key={i}><span>{w}</span>{" "}</Fragment>)}</strong>
          </p>
        </section>

        {/* =================== The five problems: each card goes to its own =================== */}
        <section id="challenge" data-ch="challenge" aria-labelledby="t-five" className="bl-col nw-five">
          <span aria-hidden="true" className="nw-glow" />
          <h2 id="t-five" data-rv className="bl-h2">Five problems we <br />set out to solve</h2>
          <ol>
            {PROBLEMS.map(([t, b], i) => (
              <li key={t} data-rv>
                <a href={`#p${i + 1}`} className="nw-card">
                  <span className="nw-prob">Problem 0{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{b}</p>
                </a>
              </li>
            ))}
          </ol>
        </section>

        {/* =================== Problem 01 =================== */}
        <section id="p1" aria-labelledby="t-p1" className="bl-col nw-sec">
          <div id="solution" data-ch="solution">
            <Problem n={1} id="t-p1">Catching up on the essentials</Problem>
            <Label>Solutions</Label>
            <div className="nw-two">
              <h3 data-rv className="nw-h3">One product card, three years of evolution</h3>
              <p data-rv className="nw-r bl-mono" style={{ "--w": 724 } as V}>The product card is where shoppers compare and decide. We refined it from 2024 to 2026, making room for more information without making it harder to scan.</p>
            </div>
          </div>
          <ol className="nw-years">
            {YEARS.map((y, i) => (
              <li key={y.y} data-rv className="nw-card">
                <h4 data-in="">
                  {y.y}
                  {i < 2 && (
                    <svg viewBox="0 0 273 26" fill="none" aria-hidden="true">
                      {CHEV.map((c, j) => <path key={c} d={`M${1 + j * 29} 1l10 12-10 12`} stroke={c} strokeWidth="2" style={{ "--j": j } as V} />)}
                    </svg>
                  )}
                </h4>
                <CaseImage src={`${N}/${y.f}`} width={1000} height={y.h} alt={y.alt} sizes="(min-width: 1024px) 21vw, 80vw" />
                <ul>{y.l.map((t) => <li key={t}>{t}</li>)}</ul>
              </li>
            ))}
          </ol>

          <div className="nw-feat">
            <div data-rv className="nw-note">
              <h3>Multi-shipment and map tracking</h3>
              <p>Shoppers can follow their order on a live map. When an order arrives in several shipments, they can track each one.</p>
            </div>
            <Row
              label="Multi-shipment and map tracking, three screens"
              sizes="(min-width: 1024px) 15vw, 66vw"
              shots={[
                ["track-1.webp", 720, 1599, "Cart split into three deliveries: This order includes multiple deliveries"],
                ["track-2.webp", 720, 1599, "Why multiple deliveries? A map shows stores each sending part of the order"],
                ["track-3.webp", 720, 1597, "Live map with a tab for each delivery, and the order being packed"],
              ]}
            >
              <Arrow id="nw-a1" className="nw-a1" box={[60, 230]} d="M2 8H10Q26 8 26 24V200Q26 218 42 218H54" head="M44 207l11 11-11 11" from={[0, 8]} to={[40, 230]} />
              {/* the frame's highlight round the delivery tabs */}
              <span aria-hidden="true" data-in="" className="nw-ring" />
            </Row>
          </div>

          <div className="nw-feat">
            <div data-rv className="nw-note">
              <h3>Customer support</h3>
              <p>People can report a problem with an order, request a refund and follow it until the money is returned, resulting in reduction in live customer support.</p>
            </div>
            <Row
              label="Customer support, three screens"
              sizes="(min-width: 1024px) 15vw, 66vw"
              shots={[
                ["support-1.webp", 720, 1598, "Support chat: select the items with a problem"],
                ["support-2.webp", 720, 1598, "Support chat asks what issue the shopper is facing with the item"],
                ["support-3.webp", 720, 1598, "Support chat offers a refund of ₹400 or reporting the issue"],
              ]}
            />
          </div>

          <div className="nw-live">
            <div data-rv className="nw-note">
              <h3>Live activity notifications</h3>
              <p>Order status appears on the lock screen and in notifications, so people don’t have to keep opening the app. Designed for mobile, smartwatch and CarPlay.</p>
            </div>
            <figure data-rv className="nw-watch"><CaseImage src={`${N}/live-watch.webp`} width={650} height={715} alt="On a watch: Order is on the way, arriving in 7 mins" sizes="(min-width: 1024px) 14vw, 62vw" /></figure>
            <figure data-rv className="nw-car"><CaseImage src={`${N}/live-carplay.webp`} width={2360} height={922} alt="On CarPlay: Order is on the way, arriving in 9 mins" sizes="(min-width: 1024px) 49vw, 92vw" /></figure>
            <figure data-rv className="nw-lock"><CaseImage src={`${N}/live-lock.webp`} width={1068} height={2170} alt="On the lock screen: Order is placed, arriving in 10 mins" sizes="(min-width: 1024px) 22vw, 78vw" /></figure>
          </div>
        </section>

        {/* =================== Problem 02 =================== */}
        <section id="p2" aria-labelledby="t-p2" className="bl-col nw-sec">
          <div data-ch="challenge">
            <Problem n={2} id="t-p2">The effort of shopping</Problem>
            <Label>Challenge</Label>
            <div className="nw-two">
              <h3 data-rv className="nw-h3">Finding a product only works if you know what to look for</h3>
              <p data-rv className="nw-r bl-mono" style={{ "--w": 772 } as V}>Navigating to the exact product you want to buy takes effort, whether through the search bar or through categories. And it only works if you already know what to look for and what to buy.</p>
            </div>
          </div>

          <div id="discovery" data-ch="discovery" className="nw-block">
            <Label>Discovery</Label>
            <h3 data-rv className="nw-h3 nw-tight">What it takes to shop</h3>
            <div className="nw-shop" data-in="">
              <ol>
                {SHOP.map(([t, b], i) => (
                  <li key={t} style={{ "--i": i } as V}>
                    <span>0{i + 1}</span>
                    <h4>{t}</h4>
                    <p>{b}</p>
                  </li>
                ))}
              </ol>
              <div className="nw-carry">
                <Arrow id="nw-a2" className="nw-a2" box={[1424, 32]} d="M2 16H1418" head="M1406 3l14 13-14 13" from={[0, 0]} to={[1424, 1]} />
                <p><span aria-hidden="true">⚠️</span>Plus, remember every required item throughout the process</p>
              </div>
            </div>
            <p data-rv className="nw-sans">The work begins well before the first search, and repeats for every product.</p>
          </div>

          <div id="strategy" data-ch="strategy" className="nw-block">
            <Label>Strategy</Label>
            <div className="nw-planbox">
              <span aria-hidden="true" className="nw-glow nw-glow-2" />
            <ol className="nw-plan">
              {PLAN.map(([icon, t, b], i) => (
                <Fragment key={t}>
                  {i > 0 && (
                    <li aria-hidden="true" data-in="" className="nw-swap">
                      <svg viewBox="0 0 98 60" fill="none" stroke="url(#nw-sw)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                        <defs><linearGradient id="nw-sw" gradientUnits="userSpaceOnUse" x1="0.16" y1="1.08" x2="4" y2="27.35"><stop offset="0.457" stopColor="#ff91d7" /><stop offset="1" stopColor="#f07412" /></linearGradient></defs>
                        <path transform="translate(2 2)" d="M31.25 0L0 21.32H94" /><path transform="translate(96 57.32) rotate(180)" d="M31.25 0L0 21.32H94" />
                      </svg>
                    </li>
                  )}
                  <li data-rv className="nw-card">
                    {/* eslint-disable-next-line @next/next/no-img-element -- the frame's icon */}
                    <img src={`${N}/${icon}`} alt="" width={48} height={48} />
                    <h4>{t}</h4>
                    <p>{b}</p>
                  </li>
                </Fragment>
              ))}
            </ol>
            </div>
          </div>

          <div data-ch="solution" className="nw-block nw-alaara">
            <Label>Solution</Label>
            <div className="nw-two">
              <h3 data-rv className="nw-grad">Alaara, an AI shopping assistant</h3>
              <div data-rv className="nw-r nw-sans" style={{ "--w": 700 } as V}>
                <p>Tell Alaara what you need by typing, speaking or sharing a photo of your shopping list. It finds matching products and groups them by item.</p>
                <p>It also suggests things you may have missed. Everything can be added to the cart from the same chat.</p>
              </div>
            </div>
            <Row
              className="nw-four"
              label="Alaara, four screens"
              sizes="(min-width: 1024px) 18vw, 72vw"
              shots={[
                ["alaara-1.webp", 837, 1860, "Alaara reads a photo of a handwritten shopping list and lists the seven items on it", "Upload Shopping List"],
                ["alaara-2.webp", 837, 1860, "A voice note sent to Alaara", "Talk to Your Assistant"],
                ["alaara-3.webp", 837, 1860, "Alaara suggests products grouped under bread and condensed milk", "Curated Items"],
                ["alaara-4.webp", 837, 1860, "A typed request: things for a pantry restock like bread, condensed milk, flour and coffee", "Custom Instructions"],
              ]}
            />
          </div>
        </section>

        {/* =================== Problem 03 =================== */}
        <section id="p3" aria-labelledby="t-p3" className="bl-col nw-sec">
          <div data-ch="discovery">
            <Problem n={3} id="t-p3">The uncertainty around savings</Problem>
            <Label>Discovery</Label>
            <div className="nw-two">
              <h3 data-rv className="nw-grad">For everyday shopping, every rupee counts.</h3>
              <p data-rv className="nw-r bl-mono" style={{ "--w": 530 } as V}>Household shopping is frequent and necessary, so small savings add up. People notice which app helps them save more.</p>
            </div>
            {/* what people said, flowing into what we took from it */}
            <div className="nw-heard" data-in="">
              <svg aria-hidden="true" viewBox="0 0 717 513" preserveAspectRatio="none">
                <defs><linearGradient id="nw-fun" x1="0" x2="1" y1="0" y2="0"><stop stopColor="#b2eafa" stopOpacity="0" /><stop offset="0.6" stopColor="#b2eafa" stopOpacity="0.09" /><stop offset="1" stopColor="#b2eafa" stopOpacity="0.02" /></linearGradient></defs>
                <path d="M0 0H398C455 0 480 40 503 84L545 160Q572 204.500 640 204.500H717V316H640Q572 316 545 360L503 432C480 474 455 513 398 513H0Z" fill="url(#nw-fun)" />
              </svg>
              <div>
                <p data-rv className="nw-src">
                  {["icon-bubble.svg", "icon-user.svg"].map((f) => <span key={f} aria-hidden="true"><img src={`${N}/${f}`} alt="" width={24} height={24} /></span>)}
                  From interviews
                </p>
                <ul>
                  {HEARD.map(([t, b]) => (
                    <li key={t} data-rv>
                      <h4>{t}</h4>
                      <p>{b}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="nw-card nw-real">
                <h4>What We Realised</h4>
                <p>People shouldn’t have to reach the final bill to know they are saving. Showing savings clearly throughout the journey gives them a reason to stay.</p>
              </div>
            </div>
            <div className="nw-market">
              <p data-rv className="nw-src">
                {["icon-search.svg", "icon-building.svg"].map((f) => <span key={f} aria-hidden="true"><img src={`${N}/${f}`} alt="" width={24} height={24} /></span>)}
                From the market
              </p>
              <ul>
                <li data-rv>
                  <CaseImage src={`${N}/zepto.webp`} width={265} height={263} alt="Zepto" sizes="106px" />
                  <div>
                    <h4>Zepto got there first</h4>
                    <p>Zepto was the first mover in building savings perception. They anchored their communication around savings, helping build strong perception in the market.</p>
                  </div>
                </li>
                <li data-rv>
                  <CaseImage src={`${N}/instamart.webp`} width={263} height={263} alt="Instamart" sizes="106px" />
                  <div>
                    <h4>The rest of the market converged</h4>
                    <p>Soon after, other players leaned heavily into savings-led messaging. Stores that hadn’t led with savings began showing deals, Max Saver and other features built around savings.</p>
                  </div>
                </li>
              </ul>
              <Row
                className="nw-four"
                label="Savings messages across the market, four screens"
                sizes="(min-width: 1024px) 17vw, 66vw"
                shots={[
                  ["market-1.webp", 810, 1758, "Zepto: lowest prices and free delivery"],
                  ["market-2.webp", 810, 1758, "Zepto bill summary with every fee free, marked Lowest Prices"],
                  ["market-3.webp", 810, 1758, "Instamart: free ₹50 cash on the next order"],
                  ["market-4.webp", 810, 1758, "Instamart: no extra charges on orders above ₹199"],
                ]}
              />
            </div>
          </div>

          <div id="insight" data-ch="insight" className="nw-block nw-insight">
            <Label>Insight</Label>
            <h3 data-rv className="nw-grad nw-big">Savings win users only after the perception of saving is built.</h3>
            <p data-rv className="nw-sans">Users won’t always wait for the final bill and then compare it across applications, because that is more effortful. It’s easier for them when an app helps them build the perception of saving.</p>
          </div>

          <div data-ch="solution" className="nw-block nw-close-up">
            <Label>Solution</Label>
            <div className="nw-two">
              <h3 data-rv className="nw-h3">Cart progress and celebrations</h3>
              <div data-rv className="nw-r nw-sans nw-soft" style={{ "--w": 724 } as V}>
                <p>A progress bar stays in view throughout the journey, showing how close the next cashback reward is. Reaching it triggers a celebration.</p>
                <p>A button beside it suggests relevant items to help people get there sooner.</p>
              </div>
            </div>
            <Row
              className="nw-four nw-cart"
              label="Cart progress and celebrations, four screens"
              sizes="(min-width: 1024px) 17vw, 66vw"
              shots={[
                ["cart-1.webp", 810, 1800, "Home screen with a progress bar: add ₹269 more to get ₹100 cashback"],
                ["cart-2.webp", 810, 1800, "The reward is reached and a gift box rises: ₹200 cashback unlocked"],
                ["cart-3.webp", 810, 1800, "Woohoo! Cashback earned, a ₹200 coin with ribbons"],
                ["cart-4.webp", 810, 1800, "Suggested items under 50% off, opened from the progress bar"],
              ]}
            />

            <div className="nw-check">
              <div data-rv className="nw-check-t">
                <h3 className="nw-h3">A transparent checkout page</h3>
                <p className="nw-sans nw-soft">Savings lead the page, and every rupee saved is traced to its source. Each item shows its own saving, and the bill shows the effective price after cashback.</p>
              </div>
              <figure data-rv><CaseImage src={`${N}/checkout.webp`} width={900} height={5293} alt="Amazon Now checkout, full length: savings at the top, items, bill summary, cashback and the effective price" sizes="(min-width: 1024px) 19vw, 1px" /></figure>
              <ol>
                {CHECKOUT.map((c) => <li key={c.t} data-in="" style={{ "--at": c.at } as V}>{c.t}</li>)}
              </ol>
              <AadhaarWalk
                size={[360, 2117]}
                view={400}
                fade
                points={CHECKOUT.map(({ t, box: [x, y, w, h] }) => ({ t, b: "", x, y, w, h }))}
                screen={<CaseImage src={`${N}/checkout.webp`} width={900} height={5293} alt="Amazon Now checkout" sizes="(min-width: 1024px) 1px, 92vw" className="block h-auto w-full" />}
              />
              <p data-rv className="nw-sans nw-wallet-t">Cashback from each order lands in a wallet that is visible and easy to reach. At checkout, people can spend it on the order in front of them, which starts the cycle again.</p>
              <Arrow id="nw-a3" className="nw-a3" box={[545, 180]} d="M527 4V74Q527 90 511 90H34Q18 90 18 106V166" head="M5 156l13 13 13-13" from={[500, 0]} to={[60, 180]} />
              <Arrow id="nw-a4" className="nw-a4" box={[40, 90]} d="M34 2Q18 2 18 18V76" head="M5 66l13 13 13-13" from={[60, -60]} to={[0, 90]} />
            </div>
            <Row
              className="nw-wallet"
              label="Cashback wallet and lifetime savings, three screens"
              sizes="(min-width: 1024px) 15vw, 66vw"
              shots={[
                ["wallet-1.webp", 720, 1600, "Cashback wallet: Amazon Pay balance, monthly earnings and each cashback received"],
                ["wallet-2.webp", 720, 1600, "Home screen banner: You’ve saved ₹8,625, with a My Savings button"],
                ["wallet-3.webp", 720, 1600, "My Savings: ₹8,625 saved, broken down by cashback, delivery, handling and MRP discount"],
              ]}
            >
              <Arrow id="nw-a5" className="nw-a5" box={[140, 232]} d="M2 4H20Q36 4 36 20V200Q36 216 52 216H103Q119 216 119 200V166" head="M106 177l13-13 13 13" from={[0, 200]} to={[-10, 60]} />
            </Row>
            <p data-rv className="nw-sans nw-soft nw-life"><strong>Lifetime Savings</strong> turns scattered checkout wins into a single, clear story of value. An upfront banner shows the cumulative total, and one tap reveals the breakdown alongside an average savings rate and monthly progress. By making total value legible at a glance, it builds habit, justifies loyalty.</p>
          </div>
        </section>

        {/* =================== Problem 04 =================== */}
        <section id="p4" data-ch="solution" aria-labelledby="t-p4" className="bl-col nw-sec">
          <Problem n={4} id="t-p4">One system, built to grow</Problem>
          <Label>Solution</Label>
          <div className="nw-sys">
            <div data-rv>
              <h3 className="nw-h3">Design system overview</h3>
              <p className="bl-mono">Foundations, components and rules, designed to work together</p>
              <CaseImage src={`${N}/nimith.webp`} width={500} height={500} alt="Nimith, the design system’s logo" sizes="200px" />
            </div>
            <div className="nw-tree" data-in="">
              {TREE.map(([t, l]) => (
                <div key={t}>
                  <h4>{t}</h4>
                  <ul>{l.map((x, i) => <li key={x} style={{ "--i": i } as V}>{x}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
          <div className="nw-libs">
            <div>
              <h3 data-rv className="nw-h3">Token library</h3>
              <figure data-rv className="nw-tokens"><CaseImage src={`${N}/tokens.webp`} width={1645} height={2655} alt="The token library: base colours from neutral to violet, each with its value" sizes="(min-width: 1024px) 35vw, 92vw" /></figure>
            </div>
            <div>
              <h3 data-rv className="nw-h3">Component library</h3>
              <figure data-rv className="max-lg:hidden"><CaseImage src={`${N}/components.webp`} width={1780} height={2655} alt="The component library: a search box’s master component, its variants, and old against new" sizes="37vw" /></figure>
              {/* phones: the same picture without the frame's fade, so "Old vs new" can be read */}
              <figure data-rv className="lg:hidden"><CaseImage src={`${N}/components-full.webp`} width={1780} height={2654} alt="The component library: a search box’s master component, its variants, and old against new" sizes="92vw" /></figure>
            </div>
          </div>
          <div className="nw-use">
            <Label>Already in use by</Label>
            <ul>
              {([["logo-now-in.svg", "Amazon Now", "India"], ["logo-now-ae.svg", "Amazon Now", "UAE"], ["logo-fresh.svg", "Amazon Fresh", "India"]] as const).map(([f, n, c]) => (
                <li key={f} data-rv className="nw-card">
                  {/* eslint-disable-next-line @next/next/no-img-element -- the frame's logo */}
                  <img src={`${N}/${f}`} alt={n} width={243} height={58} />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <p data-rv className="bl-mono">One flexible system now supports three Amazon apps across India and the UAE, with room to add more.</p>
          </div>
        </section>

        {/* =================== Problem 05 =================== */}
        <section id="p5" data-ch="solution" aria-labelledby="t-p5" className="bl-col nw-sec nw-p5">
          <Problem n={5} id="t-p5">Making ten minutes possible inside the dark store</Problem>
          <Label>Solution</Label>
          <div className="nw-shop nw-store" data-in="">
            <ol>
              {STORE.map(([t, b], i) => (
                <li key={t} style={{ "--i": i } as V}>
                  <span>0{i + 1}</span>
                  <h4>{t}</h4>
                  <p>{b}</p>
                </li>
              ))}
            </ol>
            <div className="nw-card nw-over">
              <h4>Oversee</h4>
              <p>Managers track progress on a dashboard and clear bottlenecks as they appear.</p>
            </div>
          </div>
          <div className="nw-feat nw-ops">
            <div data-rv className="nw-note">
              <h3 className="nw-h3">Operations mobile app</h3>
              <p className="bl-mono">For dark store personnel</p>
            </div>
            <Row
              label="Operations mobile app, three screens"
              sizes="(min-width: 1024px) 15vw, 66vw"
              shots={[
                ["ops-1-soft.webp", 720, 1120, "Stow: point the scanner at an item’s barcode"],
                ["ops-2-soft.webp", 720, 1120, "Stow: a carton of milk’s exact bay and bin, B3, marked on the shelf plan"],
                ["ops-3-soft.webp", 720, 1120, "Validate items: expected, stowed and missing quantities, with a reason for the gap"],
              ]}
            />
          </div>
          <div className="nw-feat nw-dash">
            <div data-rv className="nw-note">
              <h3 className="nw-h3">Operations desktop dashboard</h3>
              <p className="bl-mono">For dark store managers</p>
            </div>
            <figure data-rv><CaseImage src={`${N}/dashboard-soft.webp`} width={2320} height={1570} alt="Dark store dashboard: today’s priorities, 58 active orders by stage, and the actions needed first" sizes="(min-width: 1024px) 48vw, 92vw" /></figure>
          </div>
        </section>

        {/* =================== Impact =================== */}
        <section id="impact" data-ch="impact" aria-labelledby="t-imp" className="bl-col nw-sec nw-imp">
          <h2 id="t-imp" data-rv className="bl-h2">Key Outcomes</h2>
          <ol>
            <li data-rv className="nw-card">
              <span>01</span>
              <div className="nw-up">
                <svg aria-hidden="true" data-in="" viewBox="0 0 34 200" fill="none" stroke="url(#nw-up)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                  <defs><linearGradient id="nw-up" gradientUnits="userSpaceOnUse" x1="0" y1="140" x2="1" y2="0"><stop stopColor="#ff91d7" /><stop offset="1" stopColor="#f07412" /></linearGradient></defs>
                  <path className="nw-line" pathLength={1} d="M17 196V6" /><path className="nw-tip" d="M4 19L17 5l13 14" />
                </svg>
                <div>
                  <b data-count="20" data-suf="%">20%</b>
                  <h3>Average order <br />value increased</h3>
                  <p>with savings-focused journeys</p>
                </div>
              </div>
            </li>
            <li data-rv className="nw-card">
              <span>02</span>
              <h3>Undelivered <br />orders reduced by</h3>
              <p className="nw-num"><b data-count="44" data-suf="%">44%</b><Down /></p>
              <p>relative to pre-launch of <br />map and location features</p>
            </li>
            <li data-rv className="nw-card">
              <span>03</span>
              <h3>Count of daily reported <br />inventory issues reduced by</h3>
              <p className="nw-num"><b data-count="83" data-suf="%">83%</b><Down /></p>
              <p>relative to pre-launch of improved <br />operations tools</p>
            </li>
            <li data-rv className="nw-card">
              <span>04</span>
              <h3>Supported expansion to <br />more than</h3>
              <p className="nw-num"><b data-count="120">120</b><strong>cities across <br />India</strong></p>
            </li>
          </ol>
        </section>
      </div>

      <MoreWork current="amazon-now" />
    </div>
  );
}

/** the frame's falling arrow: a dash, a gap, then the arrow */
function Down() {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 52" width="36" height="52" fill="none" stroke="#c26624" strokeWidth="4" className="nw-down">
      <path d="M18 0v7M18 13v7M18 25v23M2 33l16 16 16-16" />
    </svg>
  );
}
