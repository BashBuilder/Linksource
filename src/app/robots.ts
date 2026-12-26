import type { MetadataRoute } from "next";
import { SITE_INFO } from "@/data/site-content";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_INFO.siteUrl}/sitemap.xml`,
  };
}
