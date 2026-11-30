import { notFoundMarkdown, pageMarkdown } from "@/lib/markdown";

/**
 * The Markdown edition of each public page. It is never linked or visited directly: the middleware
 * sends a request here when an agent asks the page's own address for `Accept: text/markdown`, and
 * marks it with a header. Without that mark this address does not exist.
 */
export async function GET(req: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  if (req.headers.get("x-hx-markdown") !== "1") return new Response("Not found", { status: 404 });
  const path = `/${((await params).path ?? []).join("/")}`;
  const body = pageMarkdown(path);
  return new Response(body ?? notFoundMarkdown(path), {
    status: body === null ? 404 : 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Cache-Control": body === null ? "no-store" : "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
