import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { CaseReveal } from "@/components/CaseReveal";
import { FootTone } from "@/components/FootTone";
import { AadhaarCase } from "@/components/work/AadhaarCase";
import { MoreWork } from "@/components/work/MoreWork";
import { AadhaarMotion } from "@/components/work/AadhaarMotion";
import { NextMotion } from "@/components/work/NextMotion";
import { ORG_ID, TWITTER_HANDLE, absoluteUrl } from "@/lib/seo";
import "./aadhaar.css";

/* myAadhaar, the 2026 case study (Figma 6161:14798), built on its own route: AadhaarCase.tsx */

const path = "/work/myaadhaar";
const title = "myAadhaar - Reimagining digital identity for a billion Indians | HumanX";
const description =
  "How HumanX reimagined the myAadhaar portal for UIDAI: research with citizens, a new information architecture and a trusted, inclusive interface for web, desktop and mobile.";
const image = "/images/work/w-aadhaar-2026-v2.webp";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { type: "article", url: path, siteName: "HumanX", locale: "en_IN", title, description, images: [{ url: image }] },
  twitter: { card: "summary_large_image", site: TWITTER_HANDLE, creator: TWITTER_HANDLE, title, description, images: [image] },
};

/* the frame's ground (#101010) and white type, in the case pages' theme variables (FootTone eases them) */
const theme = {
  "--c-bg": "#101010",
  "--c-fg": "#ffffff",
  "--c-body": "rgba(255,255,255,0.8)",
  "--c-muted": "rgba(255,255,255,0.5)",
  "--c-line": "rgba(255,255,255,0.14)",
  "--c-panel": "#1a1714",
  "--c-accent": "#f36609",
  "--c-ink": "#ffffff",
  "--c-deep": "#0e0e0e",
} as CSSProperties;

export default function MyAadhaarPage() {
  return (
    <div className="case-page bg-[var(--c-bg)] text-[var(--c-fg)]" style={theme} data-mode="dark">
      <Header current="/work" theme="dark" />
      <main id="main" className="overflow-x-clip bg-[var(--c-bg)] text-[var(--c-fg)]">
        <AadhaarCase />
        <MoreWork current="aadhaar" />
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
            name: "myAadhaar: reimagining digital identity and governance for a billion Indians",
            headline: "How HumanX reimagined digital identity and governance for a billion Indians",
            description,
            url: absoluteUrl(path),
            image: absoluteUrl(image),
            creator: { "@id": ORG_ID },
            publisher: { "@id": ORG_ID },
            inLanguage: "en",
            mainEntityOfPage: absoluteUrl(path),
            about: "myAadhaar",
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Work", item: absoluteUrl("/work") },
              { "@type": "ListItem", position: 3, name: "myAadhaar", item: absoluteUrl(path) },
            ],
          },
        ]}
      />
    </div>
  );
}
