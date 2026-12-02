import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailPage from "@/components/ServiceDetailPage";
import { localeCopy, serviceSlugs, type ServiceSlug } from "@/lib/joelle-locales";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = localeCopy.ar.services.find((item) => item.slug === slug);
  if (!service) return {};
  return {
    title: service.title + " | مركز جويل",
    description: service.description,
    alternates: {
      canonical: "/joelle/services/" + slug + "/",
      languages: {
        ar: "/joelle/services/" + slug + "/",
        en: "/joelle/en/services/" + slug + "/",
        "ckb-IQ": "/joelle/ku/services/" + slug + "/", ku: "/joelle/ku/services/" + slug + "/"
      }
    },
    robots: { index: false, follow: true }
  };
}

export default async function ArabicService({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!serviceSlugs.includes(slug as ServiceSlug)) notFound();
  return <ServiceDetailPage locale="ar" slug={slug as ServiceSlug} />;
}
