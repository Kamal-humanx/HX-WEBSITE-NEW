import { NextResponse, type NextRequest } from "next/server";

/**
 * Content negotiation for AI agents. A request for a page that prefers `text/markdown` over
 * `text/html` is answered with the page's Markdown edition (src/app/md); an address that does not
 * exist gets a Markdown 404 with links back into the site. Browsers and search crawlers never ask
 * for Markdown, so they keep getting the HTML pages untouched, apart from a `Vary: Accept` header
 * that tells caches the two editions share an address.
 */

/** the quality an Accept header gives a type (0 = not accepted), and how early it lists it */
function preference(accept: string, type: string): { q: number; at: number } {
  const parts = accept.split(",").map((p) => p.trim().toLowerCase());
  const at = parts.findIndex((p) => p.split(";")[0].trim() === type);
  if (at < 0) return { q: 0, at: Infinity };
  const q = /;\s*q=([0-9.]+)/.exec(parts[at]);
  return { q: q ? Number(q[1]) || 0 : 1, at };
}

export function middleware(req: NextRequest) {
  const accept = req.headers.get("accept") ?? "";
  const md = preference(accept, "text/markdown");
  const html = preference(accept, "text/html");
  const wantsMarkdown = md.q > 0 && (md.q > html.q || (md.q === html.q && md.at < html.at));

  if (wantsMarkdown && (req.method === "GET" || req.method === "HEAD")) {
    const headers = new Headers(req.headers);
    headers.set("x-hx-markdown", "1");
    const url = req.nextUrl.clone();
    url.pathname = `/md${url.pathname === "/" ? "" : url.pathname}`;
    return NextResponse.rewrite(url, { request: { headers } });
  }

  const res = NextResponse.next();
  res.headers.append("Vary", "Accept");
  return res;
}

export const config = {
  /* pages only: not Next's own files, the API, the admin area, the Markdown route itself, or any
     file with an extension (images, sitemap.xml, llms.txt, favicon.ico…) */
  matcher: ["/((?!_next/|api/|admin|md/|md$|.*\\.[a-zA-Z0-9]+$).*)"],
};
