/** Works page copy — verbatim from Figma frame 5740:93418 ("Works – Thumbnails (Coming soon)"). */

export const WORKS = {
  title: "Work That Starts With People",
  intro:
    "Every project is a partnership. Here’s what we built together, and the teams who trusted us with it.",
  /** Filter pills: All, then the project categories (client list, revised Nov 2026), in that list's order.
   *  Each project's `cats` says where it appears. */
  filters: ["All", "Health", "Consumer", "Finance", "B2B", "AI", "Impact"],
  count: "28 projects",
  /** the glass pill on a thumbnail (Figma Frame 2147240663); shown unless a project sets soon: false */
  badge: "Coming Soon",
  featured: {
    label: "AIRPORT SUPER APP",
    title: "Bengaluru International Airport",
    description: "Reimagining the platform that enhances the passenger experience and powers the digital airport economy.",
    cta: "Read More",
    href: "/work/bengaluru-international-airport",
    cats: ["Impact"],
    /** the card is built from its Figma layers (5740:95311) so each can move on its own */
    layers: {
      plane: { src: "/images/work/bial-plane.webp", w: 1568, h: 714 },
      phone: { src: "/images/work/bial-phone.webp", w: 1051, h: 1500 },
      flight: { src: "/images/work/bial-flight.webp", w: 1165, h: 432 },
      care: { src: "/images/work/bial-care.webp", w: 962, h: 436 },
    },
    alt: "Bengaluru International Airport’s Pulse app: the “Welcome to Bengaluru” home screen, an EZPass security-slot card and the Care by BLR services, beside a plane in flight",
  },
  allWork: "All Work",
  /** Grid order: the client's revised list (Dec 2026), two columns, left → right, top → bottom. Names are
   *  as written under each thumbnail in the design. `cats` = the project's category (client list); `meta`
   *  keeps the design's old tags, shown only for a project with no category yet. `line` is the one-line
   *  description under each card (the client's copy, Dec 2026; Figma 6424:43418). `description` is used
   *  when the project is the highlighted card of a category: two lines, about the BIAL card's length. */
  projects: [
    /* BIAL's grid card: only under its categories — under All it's the featured card on top */
    { name: "Bengaluru International Airport", meta: "Mobile · Travel  ·  2024", cats: ["Impact"], soon: false, allHidden: true, key: "bial", href: "/work/bengaluru-international-airport", image: "/images/work/bial-phone.webp", alt: "Bengaluru International Airport’s Pulse app: the “Welcome to Bengaluru” home screen with the EZPass security-slot and Care by BLR cards",
      line: "Shaping the passenger experience and the future of the digital airport" },
    { name: "MyAadhaar", meta: "Mobile · Security  ·  2024", cats: ["Impact"], soon: false, key: "aadhaar", href: "/work/myaadhaar", image: "/images/work/w-aadhaar-2026-v2.webp", alt: "myAadhaar on a laptop and phone: the home page in Hindi and the upload-document step",
      description: "Simplifying government digital identity through intuitive, trust-led design.",
      line: "Rethinking digital identity and governance for a billion Indians" },
    { name: "Apollo Momverse", meta: "AI · Enterprise  ·  2025", cats: ["Health"], soon: false, key: "momverse", href: "/work/apollo-momverse", image: "/images/work/w-momverse.webp", alt: "Apollo Momverse brand and app: a pregnant woman on her phone beside the community post screen",
      description: "A personalised parenting companion with trusted advice for every stage.",
      line: "Helping parents navigate early parenthood with greater confidence" },
    { name: "Amazon Now", meta: "AI · Consumer  ·  2025", cats: ["Consumer", "Impact"], soon: false, key: "amazon-now", href: "/work/amazon-now", image: "/images/work/w-amazon-now.webp", alt: "Amazon Now quick-commerce app on a phone among groceries, with an “Arriving in 10 mins” card",
      description: "Making quick commerce simpler with effortless discovery and shopping journeys.",
      line: "Bringing Amazon’s quick-commerce vision to life from the ground up" },
    { name: "Juice AI", meta: "Consumer · Brand  ·  2025", cats: ["AI"], key: "juice-ai", image: "/images/work/juice-ai-editor.webp", alt: "Juice AI video editor: a clip on the canvas above a timeline with Cutter, Layers, Captions and Sound tools, on a yellow ground",
      description: "Bringing brand strategy and creative production together on one AI platform.",
      line: "Brand strategy meets AI-powered creative production" },
    { name: "Godrej Wealth", meta: "Consumer · Mobile  ·  2024", cats: ["Finance", "AI"], key: "godrej", image: "/images/work/w-godrej.webp", alt: "Godrej wealth app portfolio screens and insight cards: “Opportunities that reflect your behaviour”",
      line: "Shaping the future of wealth management for India’s most trusted institution" },
    { name: "SBI Life", meta: "Consumer · Mobile  ·  2024", cats: ["Finance", "Impact"], key: "sbi-life", image: "/images/work/w-sbi-life.webp", alt: "SBI Life eShield Next protection-plan screens on three phones",
      line: "Shaping life insurance experiences across every stage of the customer and business journey" },
    { name: "Setu App", meta: "Enterprise · Mobile  ·  2024", cats: ["Health"], soon: false, key: "setu", href: "/work/setu-app", image: "/images/work/w-setu.webp", alt: "Setu wellness app held in hand: movement-days progress, supplement subscription and science cards",
      description: "A companion app that helps customers stick to their supplements.",
      line: "Turning everyday supplements into lasting wellness habits" },
    /* no case study yet: description written from the project's screens (city explorer, scores, advisors) */
    { name: "Aokah", meta: "Consumer · Brand  ·  2025", cats: ["B2B", "AI"], key: "aokah", image: "/images/work/w-aokah.webp", alt: "Aokah location explorer dashboard with city recommendations and a “Need expert guidance?” card",
      description: "Helping companies choose where to build their next team, city by city.",
      line: "Powering the next generation of global capability centres through AI" },
    { name: "Hamleys", meta: "Consumer · Brand  ·  2025", cats: ["Consumer"], key: "hamleys", image: "/images/work/w-hamleys-2026.webp", alt: "Hamleys logo on red beside a smiling child against a blue sky",
      line: "Bringing the magic of play to the digital shopping experience" },
    { name: "Seclore", meta: "Enterprise · AI  ·  2025", cats: ["B2B", "AI"], key: "seclore", image: "/images/work/w-seclore-2026.webp", alt: "Seclore data catalog dashboard with file-scanning statistics, on a purple ground",
      line: "Making enterprise data security easier through human-centred design" },
    { name: "Ed-a-Mamma", meta: "", cats: ["Consumer"], key: "ed-a-mamma", image: "/images/work/w-ed-a-mamma-2026.webp", alt: "Ed-a-Mamma website: “Children of mother earth”, under baby clothes hanging on a line and among drawn flowers",
      line: "Bringing conscious parenting and sustainable fashion together through digital commerce" },
    { name: "SBI Mutual Funds", meta: "", cats: ["Consumer", "Finance", "Impact"], key: "sbi-mutual-funds", image: "/images/work/w-sbi-mutual-funds-2026.webp", alt: "SBI Mutual Fund: an index fund’s returns on a phone beside the investor dashboard on a tablet and two gift cards",
      line: "Shaping investment experiences for every kind of investor" },
    { name: "NPCI", meta: "", cats: ["Finance"], key: "npci", image: "/images/work/w-npci-2026.webp", alt: "NPCI’s BHIM app held in hand, with reward offers and a savings goal card",
      line: "Shaping the next chapter of India’s digital payment experiences" },
    /* added Nov 2026 with Hamleys, Seclore, Sho-Up and Amazon Fresh (thumbnails: Figma 6046:98719 and its neighbours) */
    { name: "Fabelle", meta: "Consumer · Brand  ·  2025", cats: ["Consumer"], key: "fabelle", image: "/images/work/w-fabelle-2026.webp", alt: "Fabelle chocolate website on a laptop with product cards, on a brown ground with gold line-art mountains",
      line: "Elevating luxury chocolate shopping through immersive digital design" },
    { name: "Sho-Up", meta: "Consumer · Mobile  ·  2025", cats: ["Consumer", "Health"], key: "sho-up", image: "/images/work/w-sho-up-2026.webp", alt: "Sho-Up fitness app on a phone: “Explore, move, and make every day count!”, beside a silhouette stretching",
      line: "Turning consistency into a fitness habit" },
    { name: "Amazon Fresh", meta: "Consumer · Mobile  ·  2025", cats: ["Consumer", "Impact"], key: "amazon-fresh", image: "/images/work/w-amazon-fresh-2026.webp", alt: "Amazon Fresh grocery order screen on a phone, in a green crate among fruit and vegetables",
      line: "Bringing familiarity and convenience to everyday grocery shopping" },
    { name: "Quickplay", meta: "Enterprise · Mobile  ·  2024", cats: ["Consumer"], soon: false, key: "quickplay", href: "/work/quickplay", image: "/images/work/w-quickplay.webp", alt: "Quickplay screens: a live basketball stream on a phone and the widget builder on a tablet",
      description: "Industry-first generative AI concepts for streaming, unveiled at IBC 2023 in Amsterdam.",
      line: "Personalising entertainment discovery through AI" },
    { name: "ASK", meta: "Mobile · Security  ·  2024", cats: ["Finance"], soon: false, key: "ask", href: "/work/ask-financials", image: "/images/work/w-ask.webp", alt: "ASK Wealth app “Investment Filters” screen over Mumbai’s sea link at night: “Led by foresight realized by expertise”",
      description: "A digital facelift for ASK's HNI and Ultra HNI clientele.",
      line: "Elevating a legacy wealth brand through digital storytelling" },
    { name: "DriveX", meta: "", cats: ["Consumer"], soon: false, key: "drivex", href: "/work/drivex", image: "/images/work/w-drivex-2026.webp", alt: "DriveX app held in hand: “Buy, Sell, Exchange” two-wheelers, with an Assured tag, a bike inspection card and a bike finder",
      line: "Building trust into the pre-owned two-wheeler journey" },
    { name: "Amazon Mini TV", meta: "AI · Consumer  ·  2025", cats: ["Impact"], soon: false, key: "minitv", href: "/work/minitv", image: "/images/work/w-minitv.webp", alt: "Amazon miniTV app with zodiac show picks, Mini Laughs memes and a show notification",
      description: "Reimagining streaming with smarter discovery that keeps viewers watching.",
      line: "Making content discovery the beginning of the entertainment experience" },
    /* added Dec 2026 with DriveX, Ed-a-Mamma, SBI Mutual Funds, NPCI, Aditya Birla Capital, Uno Bank and CSBC
       (thumbnails: Figma section 6561:37166). `cats`: the client's list, Dec 2026. The design gives no tags or year
       for them, so `meta` is empty. */
    { name: "OML", meta: "", cats: ["AI", "B2B"], soon: false, key: "oml", href: "/work/oml", image: "/images/work/w-oml-2026.webp", alt: "OML’s campaign dashboard: a creator card and a video post’s views, likes, reach and engagement, on a dark maroon ground",
      line: "Unlocking smarter influencer marketing through AI-powered creator insights" },
    { name: "Uno Bank", meta: "", cats: ["Finance"], soon: false, key: "uno-bank", href: "/work/unobank", image: "/images/work/w-uno-bank-2026.webp", alt: "Uno Bank website: “Finally, a bank that’s designed around us”, beside a smiling couple on the grass",
      line: "An identity built for the changing face of modern banking" },
    { name: "Hurun India", meta: "AI · Enterprise  ·  2025", cats: ["B2B"], soon: false, key: "hurun", href: "/work/hurun", image: "/images/work/w-hurun.webp", alt: "Hurun India website on a phone over gold line illustrations: “Promoting Indian Entrepreneurship”",
      description: "A facelift telling Hurun's story of championing Indian entrepreneurship.",
      line: "Where wealth intelligence meets a distinguished digital experience" },
    { name: "CSBC", meta: "", cats: ["Impact"], soon: false, key: "csbc", href: "/work/csbc", image: "/images/work/w-csbc-2026.webp", alt: "Centre for Social and Behaviour Change: waste bins and recycling posters, “Empty milk box” and “Trash to Treasure”, on grass",
      line: "Using behavioural design to make waste segregation intuitive" },
    { name: "Aditya Birla Capital", meta: "", cats: ["Finance", "Consumer"], key: "aditya-birla-capital", image: "/images/work/w-aditya-birla-capital-2026.webp", alt: "Aditya Birla Capital Health Insurance dashboard: wellbeing score, health returns and an Activ Health goal message",
      line: "Redefining the health insurance experience for today’s customers" },
  ] as { name: string; meta: string; cats: string[]; key: string; image: string; alt: string; soon?: boolean; href?: string; description?: string; line?: string; allHidden?: boolean }[],
};

/** "Consumer · Brand  ·  2025" → { tags: ["Consumer", "Brand"], year: "2025" } */
export function parseMeta(meta: string) {
  const parts = meta.split("·").map((s) => s.trim());
  return { tags: parts.slice(0, -1), year: parts[parts.length - 1] };
}
