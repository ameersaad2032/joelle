import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./ayad-joelle.css";

export const metadata: Metadata = {
  title: "مركز جويل التخصصي لطب وتجميل الأسنان",
  description:
    "مركز جويل التخصصي لطب وتجميل الأسنان — ابتسامتك تستحق رعاية الخبراء.",
  metadataBase: new URL("https://ameersaad2032.github.io/joelle/"),
  openGraph: {
    title: "مركز جويل التخصصي لطب وتجميل الأسنان",
    description: "ابتسامتك تستحق رعاية الخبراء",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
