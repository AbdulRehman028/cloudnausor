import { makeSitemap } from "@/lib";
import { companies } from "@/content";
export default function sitemap() {
  return makeSitemap(companies.cloudnausor);
}
