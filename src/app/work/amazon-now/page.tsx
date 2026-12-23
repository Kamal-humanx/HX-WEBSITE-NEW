import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { CaseReveal } from "@/components/CaseReveal";
import { FootTone } from "@/components/FootTone";
import { AadhaarMotion } from "@/components/work/AadhaarMotion";
import { NextMotion } from "@/components/work/NextMotion";
import { AmazonNowCase } from "@/components/work/AmazonNowCase";
import { ORG_ID, TWITTER_HANDLE, absoluteUrl } from "@/lib/seo";
import "../bengaluru-international-airport/bial.css";
import "./amazon-now.css";

/* Amazon Now in the 2026 case study language (Figma 7933:97790): AmazonNowCase.tsx */

const path = "/work/amazon-now";
const name = "Amazon Now";
const description = "Helping build Amazon Now in an established, competitive domain, into an app people trust.";
const title = `${name} | HumanX`;
const image = "/images/work/w-amazon-now.webp";

export const metadata: Metadata = {
  title: { absolute: title },
  description: description,
  alternates: { canonical: path },
  openGraph: { type: "article", url: path, siteName: "HumanX", locale: "en_IN", title, description, images: [{ url: image }] },
  twitter: { card: "summary_large_image", site: TWITTER_HANDLE, creator: TWITTER_HANDLE, title, description, images: [image] },
};

/* the dark ground, with Amazon Now's blue as the accent */
const theme = {
  "--c-bg": "#101010",
  "--c-fg": "#ffffff",
  "--c-body": "rgba(255,255,255,0.8)",
  "--c-muted": "rgba(255,255,255,0.55)",
  "--c-line": "rgba(255,255,255,0.14)",
  "--c-panel": "#1a1714",
  "--c-accent": "#0172bd",
  "--c-ink": "#49b6ff",
  "--c-deep": "#0074c1",
} as CSSProperties;

export default function AmazonNowPage() {
  return (
    <div className="case-page bg-[var(--c-bg)] text-[var(--c-fg)]" style={theme} data-mode="dark">
      <Header current="/work" theme="dark" />
      <main id="main" className="overflow-x-clip bg-[var(--c-bg)] text-[var(--c-fg)]">
        <AmazonNowCase />
      </main>
      <Footer />
      <CaseReveal />
      <AadhaarMotion />
      <FootTone />
      <NextMotion />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name,
            headline: name,
            description: description,
            url: absoluteUrl(path),
            image: absoluteUrl(image),
            creator: { "@id": ORG_ID },
            publisher: { "@id": ORG_ID },
            inLanguage: "en",
            mainEntityOfPage: absoluteUrl(path),
            about: name,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Work", item: absoluteUrl("/work") },
              { "@type": "ListItem", position: 3, name, item: absoluteUrl(path) },
            ],
          },
        ]}
      />
    </div>
  );
}
