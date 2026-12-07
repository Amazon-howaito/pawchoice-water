import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { conditions } from "@/data/conditions";
import { comparisons } from "@/data/comparisons";
import { waterGuides } from "@/data/guides";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";
const sitemapUrl = (path: string) => absoluteUrl(path === "/" ? path : `${path}/`);
const updatedGuides = new Set(["filter-replacement", "pump-cleaning", "multi-pet", "placement", "water-level-auto-stop"]);
const updatedConditions = new Set(["large-capacity", "cordless", "stainless"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const base = ["/", "/water-fountains", "/water-fountains/guide", "/water-fountains/faq", "/about", "/privacy", "/disclosure"];
  return [
    ...base.map((url) => ({ url: sitemapUrl(url), lastModified: "2026-08-27" })),
    { url: sitemapUrl("/water-fountains/guides"), lastModified: "2026-09-03" },
    ...products.map((p) => ({ url: sitemapUrl(`/water-fountains/${p.slug}`), lastModified: p.checkedAt })),
    ...conditions.filter((c) => c.status === "active").map((c) => ({ url: sitemapUrl(`/water-fountains/${c.slug}`), lastModified: updatedConditions.has(c.slug) ? "2026-12-07" : "2026-08-27" })),
    ...waterGuides.map((guide) => ({ url: sitemapUrl(`/water-fountains/guides/${guide.slug}`), lastModified: updatedGuides.has(guide.slug) ? "2026-12-07" : "2026-09-03" })),
    ...comparisons.map((comparison) => ({ url: sitemapUrl(`/water-fountains/vs/${comparison.slug}`), lastModified: "2026-12-07" })),
  ];
}
