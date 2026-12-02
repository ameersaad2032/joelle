import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailPage from "@/components/ServiceDetailPage";
import { isLocale, localeCopy, serviceSlugs, type ServiceSlug } from "@/lib/joelle-locales";
import { isIndexable, siteUrl } from "@/lib/site-config";
import LocaleDocumentAttributes from "@/components/LocaleDocumentAttributes";

export const dynamicParams = false;

export function generateStaticParams() {
  return (["en", "ku"] as const).flatMap((locale) => serviceSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale) || rawLocale === "ar" || !serviceSlugs.includes(slug as ServiceSlug)) return {};
  const service = localeCopy[rawLocale].services.find((item) => item.slug === slug);
  if (!service) return {};
  return {
    title: service.title + " | JOELLE",
    description: service.description,
    alternates: {
      canonical: siteUrl("/" + rawLocale + "/services/" + slug + "/"),
      languages: {
        ar: siteUrl("/services/" + slug + "/"),
        en: siteUrl("/en/services/" + slug + "/"),
        "ckb-IQ": siteUrl("/ku/services/" + slug + "/"), ku: siteUrl("/ku/services/" + slug + "/")
      }
    },
    openGraph: {
      title: service.title + " | JOELLE",
      description: service.description,
      type: "website",
      url: siteUrl("/" + rawLocale + "/services/" + slug + "/"),
      images: [{ url: "https://joellesc.iq/wp-content/uploads/2024/08/290_result.webp", width: 800, height: 450 }]
    },
    robots: { index: isIndexable, follow: true }
  };
}

export default async function LocalizedService({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: rawLocale, slug: rawSlug } = await params;
  if (!isLocale(rawLocale) || rawLocale === "ar" || !serviceSlugs.includes(rawSlug as ServiceSlug)) notFound();
  return <><LocaleDocumentAttributes locale={rawLocale} /><ServiceDetailPage locale={rawLocale} slug={rawSlug as ServiceSlug} /></>;
}
