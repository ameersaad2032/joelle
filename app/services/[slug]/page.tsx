import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailPage from "@/components/ServiceDetailPage";
import { localeCopy, serviceSlugs, type ServiceSlug } from "@/lib/joelle-locales";
import { isIndexable, siteUrl } from "@/lib/site-config";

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
      canonical: siteUrl("/services/" + slug + "/"),
      languages: {
        ar: siteUrl("/services/" + slug + "/"),
        en: siteUrl("/en/services/" + slug + "/"),
        "ckb-IQ": siteUrl("/ku/services/" + slug + "/"), ku: siteUrl("/ku/services/" + slug + "/")
      }
    },
    openGraph: {
      title: service.title + " | مركز جويل",
      description: service.description,
      type: "website",
      url: siteUrl("/services/" + slug + "/"),
      images: [{ url: "https://joellesc.iq/wp-content/uploads/2024/08/290_result.webp", width: 800, height: 450 }]
    },
    robots: { index: isIndexable, follow: true }
  };
}

export default async function ArabicService({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!serviceSlugs.includes(slug as ServiceSlug)) notFound();
  return <ServiceDetailPage locale="ar" slug={slug as ServiceSlug} />;
}
