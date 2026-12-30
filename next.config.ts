import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      {
        // Prerendered homepage: let the CDN serve it and revalidate in the
        // background instead of forcing no-store on every visit.
        source: "/",
        headers: [
          {
            key: "Cache-Control",
            value:
              "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        // Public media (video, posters, gallery, project art). One week
        // fresh plus a month of stale-while-revalidate; rename the file
        // when replacing an asset to bust the cache immediately.
        source: "/:all*(mp4|jpg|jpeg|png|svg|webp|avif)",
        headers: [
          {
            key: "Cache-Control",
            value:
              "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
