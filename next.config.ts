import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { inlineCss: true },
  // Optimised images are content-addressed by URL + width, so they can be cached for a long time.
  // Six screen widths instead of the default eight (750 and 1080 dropped; phones take the next size
  // up): every responsive image lists one file per width, and the longer lists added more markup
  // than content to the pages.
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 31536000, deviceSizes: [640, 828, 1200, 1920, 2048, 3840] },
  poweredByHeader: false,
  async redirects() {
    const to = (destination: string) => (source: string) => ({ source, destination, permanent: true });
    return [
      // The Work section moved from /works to /work; old links and search results keep working.
      { source: "/works", destination: "/work", permanent: true },
      { source: "/works/:slug*", destination: "/work/:slug*", permanent: true },

      /* The previous (Webflow) site, replaced Nov 2026. Its addresses, taken from the Internet
         Archive's record of the site and checked against the Webflow CMS export, go to the page
         that now covers the same thing, so old links, bookmarks and search results still land
         somewhere useful. Its template leftovers (/post, /categories, /tags, /author) were never
         real content and are left to 404. */

      // case studies that exist on this site, under their old names
      { source: "/case-studies/:slug(bengaluru-international-airport|minitv|apollo-momverse|quickplay|ask-financials|hurun|setu-app|csbc|drivex|unobank)", destination: "/work/:slug", permanent: true },
      ...["/work/amazon-minitv"].map(to("/work/minitv")),
      ...["/work/ask-asset-wealth-management"].map(to("/work/ask-financials")),
      ...["/work/bangalore-international-airport-old"].map(to("/work/bengaluru-international-airport")),
      ...["/work/hurun-india"].map(to("/work/hurun")),
      ...["/project/setu", "/work/setu"].map(to("/work/setu-app")),
      ...["/case-studies/hypothesis-by-oml", "/work/hypothesis-by-oml", "/work/only-much-louder"].map(to("/work/oml")),

      // old project pages with no case study here yet: the Work page. (Listed one by one; a
      // wildcard on /work/* would swallow the real case studies.)
      {
        source:
          "/work/:slug(abc-money-for-life|abc-motor-insurance|activ-health-wearable-app|amazon-smartbiz|central-square-foundation|cnbc-tv18|crittr|dbs-bank|dbs-study-abroad|dell-foundation|dsp-mutual-funds|et-prime|fes|fox-star-studios|furtados|getsetup|hp-connect|ht-media|infinity-learn-assessments|marcellus|money20|national-payments-corporation-of-india|omidyar-network|qi-spine-clinic|quest|sbi-mutual-funds|shvaas|taylor-and-francis|thriveworks|times-bridge|tuneprotect|videocv-by-catalyst|wellthy|zype)",
        destination: "/work",
        permanent: true,
      },
      ...["/case-studies", "/case-studies/:path*", "/project", "/project/:path*", "/expertise", "/expertise/:path*", "/feature/:path*", "/hp-connect---latest", "/our-work"].map(to("/work")),

      // hiring
      ...["/job-roles", "/job-roles/:path*", "/join-the-team", "/design-challenge"].map(to("/careers")),

      // the rest
      ...["/work-with-us", "/thank-you"].map(to("/contact")),
      ...["/team"].map(to("/about")),
      // the podcast now lives in the home page's learning section
      ...["/podcast", "/podcast/:path*"].map(to("/")),
      // the masterclass kept its old address (src/app/communicationfordesigners); the one-m spelling lands on it
      ...["/comunicationfordesigners"].map(to("/communicationfordesigners")),
    ];
  },
  async headers() {
    return [
      {
        // Static artwork, icons and logos: let browsers keep them for a day and refresh in the
        // background, instead of re-checking every file on every visit.
        source: "/:dir(images|careers-ref)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
