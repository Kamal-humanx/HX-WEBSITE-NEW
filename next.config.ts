import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { inlineCss: true },
  // Optimised images are content-addressed by URL + width, so they can be cached for a long time.
  // Six screen widths instead of the default eight (750 and 1080 dropped; phones take the next size
  // up): every responsive image lists one file per width, and the longer lists added more markup
  // than content to the pages.
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 31536000, deviceSizes: [640, 828, 1200, 1920, 2048, 3840] },
  poweredByHeader: false,
  // The Work section moved from /works to /work; old links and search results keep working.
  async redirects() {
    return [
      { source: "/works", destination: "/work", permanent: true },
      { source: "/works/:slug*", destination: "/work/:slug*", permanent: true },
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
