import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const output = path.resolve(process.cwd(), "out");
const production = process.env.JOELLE_DEPLOY_TARGET === "production";
const origin = new URL(process.env.NEXT_PUBLIC_SITE_URL || (production ? "https://joellesc.iq" : "https://ameersaad2032.github.io")).origin;
const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH;
const basePath = configuredBasePath !== undefined ? configuredBasePath : production ? "" : "/joelle";
const base = basePath.replace(/\/+$/, "");
const absoluteUrl = (route) => new URL(base + (route.startsWith("/") ? route : "/" + route), origin).toString();

const services = ["implants", "smile-design", "orthodontics", "cosmetic-dentistry"];
const locales = ["", "en/", "ku/"];
const routes = [
  { route: "", label: "Arabic homepage", required: ['id="services"'] },
  { route: "en/", label: "English homepage" },
  { route: "ku/", label: "Sorani Kurdish homepage" },
  ...locales.flatMap((locale) => services.map((slug) => ({
    route: locale + "services/" + slug + "/",
    label: (locale || "ar/") + " service: " + slug,
    required: ["wa.me/9647864489988"]
  })))
];

const failures = [];
for (const item of routes) {
  const file = path.join(output, item.route, "index.html");
  try {
    const [html, info] = await Promise.all([readFile(file, "utf8"), stat(file)]);
    if (info.size < 5000) failures.push(item.label + ": exported HTML is unexpectedly small");
    if (!html.includes("JOELLE")) failures.push(item.label + ": JOELLE branding is missing");
    for (const fragment of item.required ?? []) {
      if (!html.includes(fragment)) failures.push(item.label + ": missing required fragment " + fragment);
    }
    const expectedCanonical = absoluteUrl(item.route ? "/" + item.route : "/");
    if (!html.includes('rel="canonical" href="' + expectedCanonical + '"')) failures.push(item.label + ": canonical URL does not match " + expectedCanonical);
    const robotsMeta = html.match(/<meta name="robots" content="([^"]+)"/i);
    const hasNoIndex = /noindex/i.test(robotsMeta?.[1] ?? "");
    if (production && hasNoIndex) failures.push(item.label + ": production page is marked noindex");
    if (!production && !hasNoIndex) failures.push(item.label + ": preview page is not marked noindex");
    console.log("✓ " + item.label);
  } catch {
    failures.push(item.label + ": missing export " + path.relative(output, file));
  }
}

try {
  const logo = await readFile(path.join(output, "brand", "joelle-mark.svg"), "utf8");
  if (!logo.includes("<svg")) failures.push("Brand mark is not a valid SVG");
  else console.log("✓ Brand mark");
} catch {
  failures.push("Brand mark: public/brand/joelle-mark.svg was not exported");
}

try {
  const robots = await readFile(path.join(output, "robots.txt"), "utf8");
  if (production) {
    if (!robots.includes("Allow: /")) failures.push("Production robots.txt must allow crawling");
    if (!robots.includes("https://joellesc.iq/sitemap.xml")) failures.push("Production robots.txt must reference the official sitemap");
  } else if (!robots.includes("Disallow: /")) failures.push("Preview robots.txt must disallow crawling");
  console.log("✓ robots.txt");
} catch {
  failures.push("robots.txt was not exported");
}

try {
  const sitemap = await readFile(path.join(output, "sitemap.xml"), "utf8");
  const count = (sitemap.match(/<url>/g) ?? []).length;
  if (production && count !== 15) failures.push("Production sitemap should contain 15 localized routes; found " + count);
  if (production && !sitemap.includes("https://joellesc.iq/")) failures.push("Production sitemap does not use the official domain");
  if (!production && count !== 0) failures.push("Preview sitemap must remain empty and non-indexable");
  console.log("✓ sitemap.xml (" + count + " URLs)");
} catch {
  failures.push("sitemap.xml was not exported");
}

if (failures.length) {
  console.error("\nStatic export smoke test failed:");
  for (const failure of failures) console.error("✗ " + failure);
  process.exitCode = 1;
} else {
  console.log("\nStatic export smoke test passed: " + routes.length + " routes, SEO policy, robots, sitemap, and brand mark verified.");
}
