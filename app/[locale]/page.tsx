import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JoelleLivingFilmExperience from "@/components/JoelleLivingFilmExperience";
import { isLocale, localeCopy } from "@/lib/joelle-locales";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "ku" }];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale) || rawLocale === "ar") return {};
  const t = localeCopy[rawLocale];
  return {
    title: rawLocale === "en" ? "JOELLE | Aesthetic Dentistry in Baghdad" : "JOELLE | پزیشکی و جوانکاری ددان",
    description: t.hero.description,
    alternates: {
      canonical: rawLocale === "en" ? "/joelle/en/" : "/joelle/ku/",
      languages: { ar: "/joelle/", en: "/joelle/en/", "ckb-IQ": "/joelle/ku/", ku: "/joelle/ku/" }
    },
    openGraph: {
      title: "JOELLE — Aesthetic Dentistry",
      description: t.hero.description,
      type: "website",
      locale: rawLocale === "en" ? "en_IQ" : "ckb_IQ",
      images: [{ url: "https://joellesc.iq/wp-content/uploads/2024/08/290_result.webp", width: 800, height: 450 }]
    },
    robots: { index: false, follow: true }
  };
}

export default async function LocalizedHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale) || rawLocale === "ar") notFound();
  return <JoelleLivingFilmExperience locale={rawLocale} />;
}
