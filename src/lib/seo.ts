import type { Metadata } from "next";
import { ADDRESS, LEGAL_NAME, SITE_NAME, SITE_URL, SOCIAL } from "./site";
import { CAPABILITIES } from "@/content/shared";
import { TEAM } from "@/content/about";

/**
 * Page titles + descriptions. These are the ONLY newly written strings in the project
 * (drafted from existing Figma copy) — listed in REPORT.md for review.
 */
export const PAGE_META = {
  home: {
    path: "/",
    title: "HumanX - CX Design and Tech Studio | Unmistakably Human",
    description:
      "HumanX is a CX Design and Tech studio that shapes digital experiences with a human edge. We partner with global CXOs who seek to build future ready experiences.",
  },
  about: {
    path: "/about",
    title: "About HumanX - We Partner With Ambitious Brands",
    description:
      "We partner with ambitious brands and challenge convention. Meet the HumanX team, the principles behind every decision we make, and what we bring to the table.",
  },
  works: {
    path: "/work",
    title: "Work - HumanX Projects and Case Studies",
    description:
      "Work that starts with people: Bengaluru International Airport, Apollo Momverse, Juice AI, MyAadhaar, Quickplay, Stream Discovery and more from the HumanX studio.",
  },
  careers: {
    path: "/careers",
    title: "Careers at HumanX - Open Design Roles in Mumbai",
    description:
      "Research the problem, try it with AI, prototype it, write the code, ship it. Explore open design roles at HumanX in Mumbai, from Product Design Intern to Design Lead.",
  },
  contact: {
    path: "/contact",
    title: "Contact HumanX - Start a Project",
    description:
      "Every great idea needs a co-conspirator. Tell us what brings you here, visit the HumanX studio in Goregaon East, Mumbai, or send us a message.",
  },
  privacy: {
    path: "/privacy",
    title: "Privacy Policy - HumanX",
    description:
      "What the HumanX website collects through its contact form and analytics, why, who helps us process it, how long we keep it, and the choices and rights you have.",
  },
} as const;

export type PageKey = keyof typeof PAGE_META;

/** The share card shown when a HumanX link is pasted into WhatsApp, Slack, LinkedIn, X… (Figma 5896:40884).
 *  The logo and tagline are scaled to sit inside the central square, because some apps show a small
 *  square thumbnail cut from the middle of the image instead of the full card.
 *  A small JPEG on purpose: WhatsApp silently drops preview images that are too heavy. */
export const OG_IMAGE = { url: "/share-card.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "HumanX - Crafting Products That Are Unmistakably Human" };

export function pageMetadata(key: PageKey): Metadata {
  const m = PAGE_META[key];
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: { canonical: m.path },
    // Where the studio is, for the search engines that read these (Bing and the assistants built on it).
    other: { "geo.region": "IN-MH", "geo.placename": ADDRESS.addressLocality },
    openGraph: {
      type: "website",
      url: m.path,
      siteName: SITE_NAME,
      title: m.title,
      description: m.description,
      locale: "en_IN",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      title: m.title,
      description: m.description,
      images: [OG_IMAGE.url],
    },
  };
}

/** X/Twitter handle for link-preview cards, read from the profile URL in site.ts. */
export const TWITTER_HANDLE = (() => {
  const href = SOCIAL.find((s) => s.label.startsWith("Twitter"))?.href ?? "";
  const handle = href.replace(/\/$/, "").split("/").pop();
  return handle ? `@${handle}` : undefined;
})();

/** The studio's services, exactly as listed under "What We Bring To The Table". */
const SERVICE_GROUPS = CAPABILITIES.rows.map((r) => ({ name: r.title.replace(/\s+/g, " "), services: r.columns.flat() }));

const abs = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;
const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

export function organizationSchema() {
  const sameAs = SOCIAL.map((s) => s.href).filter(Boolean);
  return {
    "@context": "https://schema.org",
    // also a ProfessionalService (a kind of local business), so the studio can match searches by place
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: SITE_NAME,
    legalName: LEGAL_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon-512.png`,
    image: `${SITE_URL}${OG_IMAGE.url}`,
    description:
      "We are a CX Design and Tech studio that shapes digital experiences with a human edge. We partner with global CXOs who seek to build future ready experiences.",
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS.streetAddress,
      addressLocality: ADDRESS.addressLocality,
      addressRegion: ADDRESS.addressRegion,
      postalCode: ADDRESS.postalCode,
      addressCountry: ADDRESS.addressCountry,
    },
    ...(sameAs.length ? { sameAs } : {}),
    // Machine-readable versions of facts already on the pages, for search and answer engines.
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      url: `${SITE_URL}/contact`,
      availableLanguage: "en",
    },
    // Who runs the studio and how big it is, as stated on the About page (team cards; "50+ strategists,
    // designers, and operations managers").
    founder: TEAM.members.filter((p) => p.role === "Co-Founder").map((p) => ({ "@type": "Person", name: p.name, jobTitle: p.role })),
    numberOfEmployees: { "@type": "QuantitativeValue", minValue: 50 },
    areaServed: [{ "@type": "City", name: "Mumbai" }, { "@type": "Country", name: "India" }, "Worldwide"],
    // the hours on the Contact page ("Mon–Fri: 9:00–19:00 IST")
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "19:00",
    },
    // the studio's own service list, plus the plain names people search for the same work under
    // (machine-readable only; never shown on a page)
    knowsAbout: [...SERVICE_GROUPS.flatMap((g) => g.services), "UI/UX design", "User experience (UX) design", "User interface (UI) design", "Customer experience (CX) design", "Product design", "Mobile app design", "Website design and development"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: CAPABILITIES.title,
      itemListElement: SERVICE_GROUPS.map((g) => ({
        "@type": "OfferCatalog",
        name: g.name,
        itemListElement: g.services.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service, provider: { "@id": ORG_ID } },
        })),
      })),
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

type PageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";

export function webPageSchema(key: PageKey, type: PageType, extra: Record<string, unknown> = {}) {
  const m = PAGE_META[key];
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${abs(m.path)}#webpage`,
    url: abs(m.path),
    name: m.title,
    description: m.description,
    inLanguage: "en",
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}${OG_IMAGE.url}`, width: OG_IMAGE.width, height: OG_IMAGE.height },
    // The page's own headline is the part voice assistants and answer engines should quote.
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1"] },
    ...extra,
  };
}

export function breadcrumbSchema(key: PageKey, label: string) {
  const items = [{ name: "Home", path: "/" }];
  if (key !== "home") items.push({ name: label, path: PAGE_META[key].path });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export { abs as absoluteUrl, ORG_ID };
