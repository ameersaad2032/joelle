import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const output = path.resolve(process.cwd(), "out");
const services = ["implants", "smile-design", "orthodontics", "cosmetic-dentistry"];
const locales = ["", "en/", "ku/"];
const routes = [
  { route: "", label: "Arabic homepage", required: ['id="services"'] },
  { route: "en/", label: "English homepage" },
  { route: "ku/", label: "Sorani Kurdish homepage" },
  ...locales.flatMap((locale) =>
    services.map((slug) => ({
      route: locale + "services/" + slug + "/",
      label: (locale || "ar/") + " service: " + slug,
      required: ["wa.me/9647864489988"]
    }))
  )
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

if (failures.length) {
  console.error("\nStatic export smoke test failed:");
  for (const failure of failures) console.error("✗ " + failure);
  process.exitCode = 1;
} else {
  console.log("\nStatic export smoke test passed: " + routes.length + " routes and the brand mark verified.");
}
