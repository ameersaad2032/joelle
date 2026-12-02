export type JoelleLocale = "ar" | "en" | "ku";
type Attribution = {
  source: string;
  medium: string;
  campaign: string;
  content: string;
  term: string;
  landing_page: string;
  referrer_host: string;
};
type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

const STORAGE_KEY = "joelle:campaign-attribution:v1";

function clean(value: string | null | undefined, fallback = ""): string {
  const normalized = (value ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
  return normalized.slice(0, 90) || fallback;
}

function getReferrerHost(): string {
  try {
    return document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : "";
  } catch {
    return "";
  }
}

export function getJoelleAttribution(): Attribution {
  if (typeof window === "undefined") {
    return { source: "direct", medium: "none", campaign: "none", content: "", term: "", landing_page: "/", referrer_host: "" };
  }

  const params = new URLSearchParams(window.location.search);
  let stored: Partial<Attribution> = {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) stored = JSON.parse(raw) as Partial<Attribution>;
  } catch {
    stored = {};
  }

  const referrerHost = getReferrerHost();
  const attribution: Attribution = {
    source: clean(params.get("utm_source")) || clean(stored.source) || referrerHost || "direct",
    medium: clean(params.get("utm_medium")) || clean(stored.medium) || (referrerHost ? "referral" : "none"),
    campaign: clean(params.get("utm_campaign")) || clean(stored.campaign) || "none",
    content: clean(params.get("utm_content")) || clean(stored.content),
    term: clean(params.get("utm_term")) || clean(stored.term),
    landing_page: clean(stored.landing_page) || window.location.pathname,
    referrer_host: clean(stored.referrer_host) || referrerHost
  };

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attribution));
  } catch {
    // Attribution still works for the current page when session storage is unavailable.
  }
  return attribution;
}

export function trackJoelleEvent(eventName: string, params: EventParams = {}, callback?: () => void): void {
  if (typeof window === "undefined") { callback?.(); return; }
  const attribution = getJoelleAttribution();
  const payload: Record<string, unknown> = {
    event: eventName,
    ...params,
    page_path: window.location.pathname,
    utm_source: attribution.source,
    utm_medium: attribution.medium,
    utm_campaign: attribution.campaign,
    utm_content: attribution.content || undefined,
    utm_term: attribution.term || undefined,
    landing_page: attribution.landing_page,
    referrer_host: attribution.referrer_host || undefined
  };
  let completed = false;
  const complete = () => {
    if (completed || !callback) return;
    completed = true;
    callback();
  };
  if (callback) {
    payload.eventCallback = complete;
    payload.eventTimeout = 1500;
  }
  const layer = window.dataLayer ?? (window.dataLayer = []);
  layer.push(payload);
  const tagManagerWindow = window as Window & { google_tag_manager?: unknown };
  if (callback && !tagManagerWindow.google_tag_manager) complete();
}

export function buildJoelleWhatsAppUrl(message: string, reference: string, locale: JoelleLocale): string {
  const attribution = getJoelleAttribution();
  const safeReference = clean(reference, "JOELLE_WEB");
  const details = [safeReference, attribution.source, attribution.medium, attribution.campaign].join(" | ");
  const note = locale === "en"
    ? "\n\n[JOELLE REF: " + details + "]"
    : locale === "ku"
      ? "\n\n[کۆدی بەدواداچوون: " + details + "]"
      : "\n\n[رمز المتابعة: " + details + "]";
  return "https://wa.me/9647864489988?text=" + encodeURIComponent(message + note);
}
