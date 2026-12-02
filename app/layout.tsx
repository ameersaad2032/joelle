import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./joelle-experience.css";
import "./joelle-locales.css";
import "./joelle-living-film.css";
import "./joelle-service-film.css";
import { isIndexable, siteMetadataBase, siteUrl } from "@/lib/site-config";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "مركز جويل التخصصي لطب وتجميل الأسنان",
  alternateName: "JOELLE Specialized Dental Center",
  url: siteUrl("/"),
  telephone: "+9647864489988",
  email: "dr-zain.jamal@joellesc.iq",
  address: {
    "@type": "PostalAddress",
    addressLocality: "المنصور، بغداد",
    addressRegion: "بغداد",
    addressCountry: "IQ"
  }
};

export const metadata: Metadata = {
  title: "JOELLE | مركز جويل التخصصي لطب وتجميل الأسنان",
  description: "تعرّف على خدمات مركز جويل التخصصي لطب وتجميل الأسنان في المنصور، بغداد. رحلة عناية تبدأ بالاستشارة وتستمر مع الفريق الطبي.",
  metadataBase: siteMetadataBase,
  alternates: { canonical: siteUrl("/"), languages: { ar: siteUrl("/"), en: siteUrl("/en/"), "ckb-IQ": siteUrl("/ku/"), ku: siteUrl("/ku/") } },
  icons: { icon: "/brand/joelle-mark.svg", shortcut: "/brand/joelle-mark.svg" },
  openGraph: {
    title: "JOELLE — Aesthetic Dentistry",
    description: "Care, in balance. تجربة عناية متخصصة في بغداد.",
    type: "website",
    locale: "ar_IQ",
    url: siteUrl("/"),
    images: [{ url: "https://joellesc.iq/wp-content/uploads/2024/08/290_result.webp", width: 800, height: 450, alt: "مركز جويل التخصصي لطب وتجميل الأسنان" }]
  },
  twitter: { card: "summary_large_image", title: "JOELLE — Aesthetic Dentistry", description: "Care, in balance." },
  robots: { index: isIndexable, follow: true }
};

export const viewport: Viewport = { themeColor: "#123A31", colorScheme: "light", viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="ar" dir="rtl">
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="preconnect" href="https://joellesc.iq" />
    </head>
    <body>
      {children}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </body>
  </html>;
}
