"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/joelle-locales";

export default function LocaleDocumentAttributes({ locale }: { locale: Locale }) {
  useEffect(() => {
    const root = document.documentElement;
    const previousLang = root.lang;
    const previousDir = root.dir;
    root.lang = locale === "ku" ? "ckb-IQ" : locale;
    root.dir = locale === "en" ? "ltr" : "rtl";
    return () => {
      root.lang = previousLang || "ar";
      root.dir = previousDir || "rtl";
    };
  }, [locale]);
  return null;
}
