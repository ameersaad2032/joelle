const isProductionBuild = process.env.JOELLE_DEPLOY_TARGET === "production";
const defaultOrigin = isProductionBuild ? "https://joellesc.iq" : "https://ameersaad2032.github.io";

export const siteOrigin = new URL(process.env.NEXT_PUBLIC_SITE_URL || defaultOrigin).origin;

const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH;
export const siteBasePath = configuredBasePath !== undefined
  ? configuredBasePath
  : isProductionBuild ? "" : "/joelle";

export const isIndexable = isProductionBuild && process.env.NEXT_PUBLIC_INDEXABLE === "true";

export function siteUrl(path: string = "/"): string {
  const normalizedPath = path.startsWith("/") ? path : "/" + path;
  const prefix = siteBasePath.replace(/\/+$/, "");
  return new URL(prefix + normalizedPath, siteOrigin).toString();
}

export const siteMetadataBase = new URL(siteUrl("/"));
