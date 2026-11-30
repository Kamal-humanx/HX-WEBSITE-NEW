import { Fragment } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { ObfuscatedEmail } from "@/components/ObfuscatedEmail";
import { PRIVACY } from "@/content/privacy";
import { EMAIL_DOMAIN, EMAIL_USER } from "@/lib/site";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";

export const metadata = pageMetadata("privacy");

/** a paragraph, with `{email}` swapped for the obfuscated address (never plain text in the HTML) */
function Para({ text }: { text: string }) {
  const parts = text.split("{email}");
  return (
    <p>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < parts.length - 1 && <ObfuscatedEmail user={EMAIL_USER} domain={EMAIL_DOMAIN} className="text-ink underline underline-offset-4" />}
        </Fragment>
      ))}
    </p>
  );
}

/** Privacy policy — no Figma frame; set in the site's existing type and colour language, as a
 *  single readable column. Copy: src/content/privacy.ts. */
export default function PrivacyPage() {
  return (
    <>
      <Header current="" theme="light" />
      <main id="main" className="container-page pb-[clamp(72px,8vw,160px)] pt-[clamp(48px,6vw,120px)]">
        <div className="max-w-[820px]">
          <h1 className="text-h1-xs font-normal leading-[1.1] tracking-[-0.04em] text-ink">{PRIVACY.title}</h1>
          <p className="mt-5 font-mono text-sm tracking-[-0.016em] text-[#6b6b6b]">Last updated: {PRIVACY.updated}</p>
          <p className="mt-[clamp(28px,3vw,48px)] text-lg leading-[1.6] text-ink">{PRIVACY.intro}</p>

          {PRIVACY.sections.map((s) => (
            <section key={s.heading} className="mt-[clamp(40px,4vw,72px)]">
              <h2 className="text-[clamp(1.375rem,1.6vw,1.875rem)] font-normal leading-[1.25] tracking-[-0.02em] text-ink">{s.heading}</h2>
              <div className="mt-4 flex flex-col gap-4 text-base leading-[1.65] text-body">
                {s.body.map((b, i) =>
                  typeof b === "string" ? (
                    <Para key={i} text={b} />
                  ) : (
                    <ul key={i} className="flex list-disc flex-col gap-1.5 pl-5 marker:text-line">
                      {b.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ),
                )}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
      <JsonLd data={[webPageSchema("privacy", "WebPage"), breadcrumbSchema("privacy", PRIVACY.title)]} />
    </>
  );
}
