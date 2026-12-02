import { ADDRESS, FOOTER_COPY, LEGAL_NAME, NAV, SITE_NAME, SITE_URL, SOCIAL } from "@/lib/site";
import { PAGE_META } from "@/lib/seo";
import { HOME } from "@/content/home";
import { ABOUT, TEAM } from "@/content/about";
import { WORKS } from "@/content/works";
import { CAREERS } from "@/content/careers";
import { CONTACT } from "@/content/contact";
import { PRIVACY } from "@/content/privacy";
import { CAPABILITIES, LEARNING } from "@/content/shared";
import { CASE_STUDIES, type CaseStudy } from "@/content/caseStudies";

/**
 * Markdown editions of the public pages, for AI agents that ask for `Accept: text/markdown`
 * (see src/middleware.ts). Every word comes from the same content files the HTML pages render, so
 * the two cannot drift apart; nothing here is written fresh.
 */

const u = (p: string) => `${SITE_URL}${p === "/" ? "" : p}`;
const flat = (s: string) => s.replace(/\s+/g, " ").trim();
/** the case studies mark highlighted phrases with **double asterisks**, which Markdown reads as bold */
const list = (items: string[]) => items.map((i) => `- ${flat(i)}`).join("\n");

const footer = () => `---

${SITE_NAME} (${LEGAL_NAME}) · ${ADDRESS.full} · ${ADDRESS.hours}

${[...NAV.map((n) => `[${n.label}](${u(n.href)})`), `[Contact](${u("/contact")})`, `[${FOOTER_COPY.privacy.label}](${u(FOOTER_COPY.privacy.href)})`, `[Sitemap](${u("/sitemap.xml")})`, `[llms.txt](${u("/llms.txt")})`].join(" · ")}
`;

function home() {
  const m = HOME.manifesto;
  return `# ${flat(HOME.hero.heading.line1 + HOME.hero.heading.line2)}

${HOME.hero.intro}

${FOOTER_COPY.manifesto}

## Clients

${HOME.clients.map((c) => c.name).join(", ")}

## ${HOME.work.title}

${HOME.work.cases.map((c) => `- **${c.title}** (${c.label}): ${c.description}${"href" in c && c.href ? ` [Read more](${u(c.href)})` : ""}`).join("\n")}

[${HOME.work.seeAll}](${u("/work")})

## ${CAPABILITIES.title}

${CAPABILITIES.rows.map((r) => `- **${flat(r.title)}**: ${r.columns.flat().join(", ")}`).join("\n")}

## ${HOME.testimonial.title}

${HOME.testimonial.items.map((t) => `> ${flat(t.quote)}\n>\n> ${[t.name, (t as { role?: string }).role ?? t.company].filter(Boolean).join(", ")}`).join("\n\n")}

## ${m.title}

${flat(m.body)}

${m.quote}

## ${LEARNING.title}

${LEARNING.posts.map((p) => `- **${p.type}**: ${flat(p.excerpt)}${p.href ? ` [${p.cta}](${p.href})` : ""}`).join("\n")}
`;
}

function about() {
  return `# ${ABOUT.heading}

${ABOUT.intro}

## ${ABOUT.process}

${ABOUT.stats.map((s) => `- **${s.value}**: ${s.caption}`).join("\n")}

## ${ABOUT.principles.title}

${ABOUT.principles.items.map((p) => `${Number(p.n)}. **${p.title}**: ${p.caption}`).join("\n")}

## ${CAPABILITIES.title}

${CAPABILITIES.rows.map((r) => `- **${flat(r.title)}**: ${r.columns.flat().join(", ")}`).join("\n")}

## ${TEAM.title}

${TEAM.members.map((p) => `- ${p.name}, ${p.role}`).join("\n")}

[${TEAM.cta.label}](${u(TEAM.cta.href)})
`;
}

function work() {
  const f = WORKS.featured;
  const seen = new Set<string>();
  const rows = WORKS.projects.filter((p) => (seen.has(p.name) ? false : (seen.add(p.name), true)));
  return `# ${WORKS.title}

${WORKS.intro}

## Featured

**${f.title}** (${flat(f.label)}): ${f.description} [${f.cta}](${u(f.href)})

## ${WORKS.allWork}

${rows
  .map((p) => {
    const href = (p as { href?: string }).href;
    const desc = (p as { description?: string }).description;
    const soon = (p as { soon?: boolean }).soon !== false;
    return `- **${p.name}** (${p.cats.join(", ")})${desc ? `: ${desc}` : ""}${href ? ` [Case study](${u(href)})` : soon ? ` (${WORKS.badge})` : ""}`;
  })
  .join("\n")}
`;
}

function careers() {
  const c = CAREERS;
  return `# ${[c.hero.line1, c.hero.line2, c.hero.line3].join(" ")}

${c.hero.brief}

## ${c.manifesto.line1} ${c.manifesto.line2}

**${c.manifesto.title.join(" ")}** ${c.manifesto.body}

## ${c.openings.title}

${c.openings.roles.map((r) => `- ${r.role} (${r.level}, ${r.location})`).join("\n")}

Location: ${c.hero.location}. Apply at ${u("/careers")}.
`;
}

function contact() {
  return `# ${CONTACT.heading}

## ${CONTACT.where.title}

${CONTACT.where.intro}

- Address: ${ADDRESS.full}
- ${CONTACT.where.hoursLabel}: ${ADDRESS.hours}
- Send a message through the form at ${u("/contact")}

## ${CONTACT.faq.title}

${CONTACT.faq.items
  .filter((i) => i.a)
  .map((i) => `### ${i.q}\n\n${flat(i.a ?? "")}`)
  .join("\n\n")}

## Official profiles

${SOCIAL.filter((s) => s.href).map((s) => `- [${s.label}](${s.href})`).join("\n")}
`;
}

/** Every piece of copy in a case-study block, in reading order. Images and videos (anything with a
 *  `src`) carry no copy of their own and are skipped. */
function blockText(node: unknown, out: string[]) {
  if (typeof node === "string") {
    if (node.trim()) out.push(flat(node));
  } else if (Array.isArray(node)) {
    node.forEach((n) => blockText(n, out));
  } else if (node && typeof node === "object") {
    const o = node as Record<string, unknown>;
    if (typeof o.src === "string") return;
    for (const [k, v] of Object.entries(o)) {
      if (["type", "id", "n", "at", "x", "dw", "cols", "span", "text", "line", "wide", "center", "small", "color", "tagColor", "ground", "side", "follow", "single", "dark", "shade"].includes(k) && typeof v !== "object" && !(k === "text" && o.type === "statement")) continue;
      blockText(v, out);
    }
  }
}

function caseStudy(c: CaseStudy) {
  const chapters = c.chapters
    .map((ch) => {
      if ("testimonial" in ch) {
        const t = ch.testimonial;
        return `> ${flat([t.lead, t.quote].filter(Boolean).join(" "))}\n>\n> ${t.name}, ${t.role}`;
      }
      const lines: string[] = [];
      blockText(ch.blocks, lines);
      return `## ${flat(ch.heading)}\n\n${list(lines)}`;
    })
    .join("\n\n");
  return `# ${c.client}: ${flat(c.title)}

${c.intro.map(flat).join("\n\n")}

${chapters}
${c.closing ? `\n${flat(c.closing)}\n` : ""}
[All work](${u("/work")})
`;
}

function privacy() {
  /* the address itself is never written out (see ObfuscatedEmail); agents are pointed at the form */
  const text = (t: string) => t.replace(/\{email\}/g, `the contact form at ${u("/contact")}`);
  return `# ${PRIVACY.title}

Last updated: ${PRIVACY.updated}

${PRIVACY.intro}

${PRIVACY.sections.map((x) => `## ${x.heading}\n\n${x.body.map((b) => (typeof b === "string" ? text(b) : list([...b]))).join("\n\n")}`).join("\n\n")}
`;
}

const PAGES: Record<string, () => string> = { "/": home, "/about": about, "/work": work, "/careers": careers, "/contact": contact, "/privacy": privacy };

/** The Markdown edition of a public page, or null when there is no such page. */
export function pageMarkdown(path: string): string | null {
  const p = path === "/" ? "/" : path.replace(/\/+$/, "");
  const cs = p.startsWith("/work/") ? CASE_STUDIES.find((c) => `/work/${c.slug}` === p) : undefined;
  const body = PAGES[p]?.() ?? (cs ? caseStudy(cs) : null);
  if (body === null) return null;
  const meta = Object.values(PAGE_META).find((m) => m.path === p);
  const lead = `<!-- ${meta?.title ?? `${cs?.client} | ${SITE_NAME}`} · ${u(p)} -->\n\n`;
  return `${lead}${body}\n${footer()}`;
}

/** What an agent gets for an address that does not exist: what happened, and where to go instead. */
export function notFoundMarkdown(path: string): string {
  return `# Page not found (404)

There is no page at \`${path.slice(0, 200).replace(/`/g, "")}\` on ${SITE_NAME}. The address may have changed or never existed.

## Where to go instead

${[...NAV.map((n) => `- [${n.label}](${u(n.href)})`), `- [Contact](${u("/contact")})`].join("\n")}
- [Sitemap](${u("/sitemap.xml")}): every page on the site
- [llms.txt](${u("/llms.txt")}): a plain-language summary of ${SITE_NAME} for AI agents
`;
}
