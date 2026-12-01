import { canIndexSite, resolveSiteUrl } from "@/lib/site";

export default function robots() {
  const baseUrl = resolveSiteUrl();
  return {
    rules: { userAgent: "*", allow: canIndexSite() ? "/" : undefined, disallow: canIndexSite() ? "/terminal" : "/" },
    sitemap: canIndexSite() ? `${baseUrl}/sitemap.xml` : undefined,
  };
}
