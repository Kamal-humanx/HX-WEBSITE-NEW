import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { CaseReveal } from "@/components/CaseReveal";
import { FootTone } from "@/components/FootTone";
import { AadhaarMotion } from "@/components/work/AadhaarMotion";
import { QuickplayCase } from "@/components/work/QuickplayCase";
import { caseStudy } from "@/content/caseStudies";
import { ORG_ID, TWITTER_HANDLE, absoluteUrl } from "@/lib/seo";
import "../bengaluru-international-airport/bial.css";
import "./quickplay.css";

/* Quickplay in the 2026 case study language, on its own route (as BIAL, whose stylesheet it shares): QuickplayCase.tsx */

const path = "/work/quickplay";
const c = caseStudy("quickplay")!;
/* title, description and share image are the live page's own */
const title = `${c.client} - ${c.title} | HumanX`;
const image = c.hero.imgs[0].src;

export const metadata: Metadata = {
  title: { absolute: title },
  description: c.metaDescription,
  alternates: { canonical: path },
  openGraph: { type: "article", url: path, siteName: "HumanX", locale: "en_IN", title, description: c.metaDescription, images: [{ url: image }] },
  twitter: { card: "summary_large_image", site: TWITTER_HANDLE, creator: TWITTER_HANDLE, title, description: c.metaDescription, images: [image] },
};

/* Figma "Quickplay — New" (6196:24474): the dark ground, white type, Quickplay's orange */
const theme = {
  "--c-bg": "#101010",
  "--c-fg": "#ffffff",
  "--c-body": "rgba(255,255,255,0.8)",
  "--c-muted": "rgba(255,255,255,0.55)",
  "--c-line": "rgba(255,255,255,0.14)",
  "--c-panel": "#1a1714",
  "--c-accent": "#f36609",
  "--c-ink": "#ff91d7",
  "--c-deep": "#3a1530",
} as CSSProperties;

export default function QuickplayPage() {
  return (
    <div className="case-page bg-[var(--c-bg)] text-[var(--c-fg)]" style={theme} data-mode="dark">
      <Header current="/work" theme="dark" />
      <main id="main" className="overflow-x-clip bg-[var(--c-bg)] text-[var(--c-fg)]">
        <QuickplayCase />
      </main>
      <Footer />
      <CaseReveal />
      <AadhaarMotion />
      <FootTone />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: `${c.client}: ${c.title}`,
            headline: c.title,
            description: c.metaDescription,
            url: absoluteUrl(path),
            image: absoluteUrl(image),
            creator: { "@id": ORG_ID },
            publisher: { "@id": ORG_ID },
            inLanguage: "en",
            mainEntityOfPage: absoluteUrl(path),
            about: c.client,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Work", item: absoluteUrl("/work") },
              { "@type": "ListItem", position: 3, name: c.client, item: absoluteUrl(path) },
            ],
          },
        ]}
      />
    </div>
  );
}
