import type { Metadata } from "next";
import PersuasionApp from "@/components/persuasion/PersuasionApp";
import { SITE_NAME } from "@/lib/site";

/* Title as on the previous site's page. That page had no description, so none is written here. */
const TITLE = "Communication for Designers";
const PATH = "/communicationfordesigners";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  alternates: { canonical: PATH },
  openGraph: { type: "website", url: PATH, siteName: SITE_NAME, title: TITLE, locale: "en_IN" },
  twitter: { title: TITLE },
};

/**
 * The Art of Persuasion masterclass: the page from the previous site, at its old address, with its
 * own bar and footer (it never used the site's). The two typefaces it was set in are loaded from
 * the same places as before: General Sans from Fontshare, Playfair Display from Google Fonts.
 */
export default function CommunicationForDesignersPage() {
  return (
    <>
      <link rel="preconnect" href="https://api.fontshare.com" />
      <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" precedence="default" href="https://api.fontshare.com/v2/css?f[]=general-sans@200,300,400,500,600,700&display=swap" />
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" />
      <main id="main" className="hxp">
        <PersuasionApp />
      </main>
    </>
  );
}
