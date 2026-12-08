import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { CaseReveal } from "@/components/CaseReveal";
import { FootTone } from "@/components/FootTone";
import { AadhaarMotion } from "@/components/work/AadhaarMotion";
import { ApolloCase } from "@/components/work/ApolloCase";
import { NextMotion } from "@/components/work/NextMotion";
import { caseStudy } from "@/content/caseStudies";
import { ORG_ID, TWITTER_HANDLE, absoluteUrl } from "@/lib/seo";
import "./apollo.css";

/* Apollo Momverse on BIAL's case study language, white: ApolloCase.tsx and apollo.css */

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

/* white ground and ink; Momverse's orange; FootTone eases them to the footer's night */
const theme = {
  "--c-bg": "#ffffff",
  "--c-fg": "#515151",
  "--c-body": "#515151",
  "--c-muted": "#8a8a8a",
  "--c-line": "rgba(0,0,0,0.12)",
  "--c-panel": "#faf5f1",
  "--c-accent": "#f36609",
  "--c-ink": "#b8460f",
  "--c-deep": "#4a2fb4",
} as CSSProperties;

export default function MomversePage() {
  return (
    <div className="case-page bg-[var(--c-bg)] text-[var(--c-fg)]" style={theme} data-mode="light">
      <Header current="/work" theme="light" />
      <main id="main" className="overflow-x-clip bg-[var(--c-bg)] text-[var(--c-fg)]">
        <ApolloCase />
      </main>
      <Footer />
      <CaseReveal />
      <AadhaarMotion />
      <FootTone at=".ap-close" />
      <NextMotion />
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
