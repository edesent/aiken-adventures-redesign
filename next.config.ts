import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
      {
        protocol: "https",
        hostname: "aikenadventures.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/", has: [{ type: "query", key: "park", value: "peppa-pig" }], destination: "/parks/peppa-pig", permanent: true },
      { source: "/", has: [{ type: "query", key: "park", value: "disney-world" }], destination: "/parks/disney-world", permanent: true },
      /* The first build served every post at a second URL; keep those out of
         circulation rather than letting them 404. */
      { source: "/posts/:slug", destination: "/:slug", permanent: true },
      /* Matches the 301 the live WordPress site already serves. */
      {
        source: "/our-surviving-disney-essentials-kit",
        destination: "/surviving-disney-essentials-kit",
        permanent: true,
      },
      { source: "/privacy-policy-2", destination: "/privacy-policy", permanent: true },
      { source: "/videos/florida-water-parks", destination: "/videos/theme-parks#video-park-water-parks", permanent: true },
    ];
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
