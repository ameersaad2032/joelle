import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./joelle-experience.css";

const previewUrl = "https://ameersaad2032.github.io/joelle/";
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "مركز جويل التخصصي لطب وتجميل الأسنان",
  alternateName: "JOELLE Specialized Dental Center",
  url: "https://joellesc.iq/",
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
  metadataBase: new URL(previewUrl),
  openGraph: {
    title: "JOELLE — Aesthetic Dentistry",
    description: "Care, in balance. تجربة عناية متخصصة في بغداد.",
    type: "website",
    locale: "ar_IQ",
    url: previewUrl
  },
  twitter: { card: "summary_large_image", title: "JOELLE — Aesthetic Dentistry", description: "Care, in balance." },
  robots: { index: false, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="ar" dir="rtl">
    <body>
      {children}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </body>
  </html>;
}
