import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { CaseReveal } from "@/components/CaseReveal";
import { FootTone } from "@/components/FootTone";
import { AadhaarMotion } from "@/components/work/AadhaarMotion";
import { MomverseCase } from "@/components/work/MomverseCase";
import { caseStudy } from "@/content/caseStudies";
import { ORG_ID, TWITTER_HANDLE, absoluteUrl } from "@/lib/seo";
import "./momverse.css";

/* Apollo Momverse in the 2026 case study language, light, on its own route: MomverseCase.tsx */

const path = "/work/apollo-momverse";
const c = caseStudy("apollo-momverse")!;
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

/* Figma "Apollo Momverse - New" (6368:90345): its white ground and ink; FootTone eases them to the footer's night */
const theme = {
  "--c-bg": "#ffffff",
  "--c-fg": "#3a3a3a",
  "--c-body": "#515151",
  "--c-muted": "#737373",
  "--c-line": "rgba(58,58,58,0.16)",
  "--c-panel": "#fff3ea",
  "--c-accent": "#d85d23",
  "--c-ink": "#b8460f",
  "--c-deep": "#4a2fb4",
} as CSSProperties;

export default function MomversePage() {
  return (
    <div className="case-page bg-[var(--c-bg)] text-[var(--c-fg)]" style={theme} data-mode="light">
      <Header current="/work" theme="light" />
      <main id="main" className="overflow-x-clip bg-[var(--c-bg)] text-[var(--c-fg)]">
        <MomverseCase />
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
