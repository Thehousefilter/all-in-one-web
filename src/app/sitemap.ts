import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content";
import { TOWN_PAGES } from "@/towns";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/snow-contracts", ...TOWN_PAGES.map(({ slug }) => `/${slug}`)].map((path) => ({ url: `${SITE_URL}${path}` }));
}
