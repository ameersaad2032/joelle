export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { serviceSlugs } from "@/lib/joelle-locales";
import { isIndexable, siteUrl } from "@/lib/site-config";

const languagePaths = { ar: "", en: "/en", "ckb-IQ": "/ku", ku: "/ku" };

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexable) return [];
  const languages = (path: string) => ({
    languages: Object.fromEntries(Object.entries(languagePaths).map(([locale, prefix]) => [locale, siteUrl(prefix + path)]))
  });
  const entries: MetadataRoute.Sitemap = [
    { url: siteUrl("/"), changeFrequency: "monthly", priority: 1, alternates: languages("/") },
    ...(["/en", "/ku"] as const).map((path) => ({
      url: siteUrl(path + "/"), changeFrequency: "monthly" as const, priority: 0.9, alternates: languages("/")
    }))
  ];
  for (const slug of serviceSlugs) {
    const path = "/services/" + slug + "/";
    entries.push({ url: siteUrl(path), changeFrequency: "monthly", priority: 0.8, alternates: languages(path) });
    entries.push({ url: siteUrl("/en" + path), changeFrequency: "monthly", priority: 0.7, alternates: languages(path) });
    entries.push({ url: siteUrl("/ku" + path), changeFrequency: "monthly", priority: 0.7, alternates: languages(path) });
  }
  return entries;
}
