import type { MetadataRoute } from "next";

/** The redesign re-hosts the live site's articles; keep it out of the index. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
