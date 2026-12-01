// Server-side deployment settings. Never infer the canonical URL from a request.
export function resolveSiteUrl(env = process.env) {
  const configured = env.SITE_URL?.trim();
  const vercelHost = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const value = configured || (vercelHost ? `https://${vercelHost}` : null);
  if (!value) return null;
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash || url.pathname !== "/") {
    throw new Error("SITE_URL must be an HTTPS origin without credentials, path, query or hash.");
  }
  return url.origin;
}

export function canIndexSite(env = process.env) {
  return Boolean(resolveSiteUrl(env)) && (!env.VERCEL_ENV || env.VERCEL_ENV === "production");
}
