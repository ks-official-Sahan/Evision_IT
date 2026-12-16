import type { MetadataRoute } from "next";
import { siteConfig, SUPPORTED_LOCALES, DEFAULT_LOCALE } from "@/lib/config";
import { services, blogPosts } from "@/lib/data";

type Entry = MetadataRoute.Sitemap[number];

/**
 * Lists only canonical, localized URLs. Bare paths such as /services
 * redirect to /en/..., and redirecting URLs do not belong in a sitemap.
 * Each entry names its language alternates so crawlers see one page in
 * four languages rather than four unrelated pages.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const localized = (
    path: string,
    extra: Omit<Entry, "url" | "alternates">,
  ): MetadataRoute.Sitemap => {
    const languages = Object.fromEntries([
      ...SUPPORTED_LOCALES.map((l) => [l, `${base}/${l}${path}`]),
      ["x-default", `${base}/${DEFAULT_LOCALE}${path}`],
    ]);
    return SUPPORTED_LOCALES.map((l) => ({
      url: `${base}/${l}${path}`,
      alternates: { languages },
      ...extra,
    }));
  };

  return [
    ...localized("", { changeFrequency: "weekly", priority: 1 }),
    ...localized("/services", { changeFrequency: "monthly", priority: 0.9 }),
    // Service details and articles are English-only: one URL each.
    ...services.map((s) => ({
      url: `${base}/${DEFAULT_LOCALE}/services/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...localized("/how-we-work", { changeFrequency: "yearly", priority: 0.8 }),
    ...localized("/contact", { changeFrequency: "yearly", priority: 0.8 }),
    ...localized("/company", { changeFrequency: "yearly", priority: 0.7 }),
    ...localized("/blog", { changeFrequency: "weekly", priority: 0.6 }),
    ...blogPosts.map((p) => ({
      url: `${base}/${DEFAULT_LOCALE}/blog/${p.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
      lastModified: new Date(p.updatedAt ?? p.publishedAt),
    })),
    ...localized("/privacy", { changeFrequency: "yearly", priority: 0.2 }),
    ...localized("/terms", { changeFrequency: "yearly", priority: 0.2 }),
    // English only: one URL, not one per locale.
    { url: `${base}/${DEFAULT_LOCALE}/developer`, priority: 0.3 },
  ];
}
