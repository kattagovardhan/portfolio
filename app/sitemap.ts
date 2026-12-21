import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"

// Add "/work" here when that page is published.
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/service", "/privacy-policy"].map((path) => ({
    url: `${SITE_URL}${path}`,
  }))
}
