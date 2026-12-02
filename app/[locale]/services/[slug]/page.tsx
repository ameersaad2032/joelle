import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailPage from "@/components/ServiceDetailPage";
import { isLocale, localeCopy, serviceSlugs, type ServiceSlug } from "@/lib/joelle-locales";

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
      canonical: "/joelle/" + rawLocale + "/services/" + slug + "/",
      languages: {
        ar: "/joelle/services/" + slug + "/",
        en: "/joelle/en/services/" + slug + "/",
        "ckb-IQ": "/joelle/ku/services/" + slug + "/", ku: "/joelle/ku/services/" + slug + "/"
      }
    },
    robots: { index: false, follow: true }
  };
}

export default async function LocalizedService({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: rawLocale, slug: rawSlug } = await params;
  if (!isLocale(rawLocale) || rawLocale === "ar" || !serviceSlugs.includes(rawSlug as ServiceSlug)) notFound();
  return <ServiceDetailPage locale={rawLocale} slug={rawSlug as ServiceSlug} />;
}
