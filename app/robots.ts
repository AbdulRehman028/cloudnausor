import { siteOrigin } from "@/lib";
import { companies } from "@/content";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: siteOrigin(companies.cloudnausor) + "/sitemap.xml",
  };
}
