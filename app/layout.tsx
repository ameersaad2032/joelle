import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./joelle-experience.css";
export const metadata: Metadata = {
  title: "JOELLE | مركز جويل التخصصي لطب وتجميل الأسنان",
  description: "رحلة عناية متخصصة تبدأ بالاستماع، وتوازن بين صحة الفم وجمال الابتسامة.",
  metadataBase: new URL("https://ameersaad2032.github.io/joelle/"),
  openGraph: { title: "JOELLE — Aesthetic Dentistry", description: "Care, in balance.", type: "website" }
};
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
