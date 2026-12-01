import { canIndexSite, resolveSiteUrl } from "@/lib/site";

export default function sitemap() {
  const baseUrl = resolveSiteUrl();
  if (!canIndexSite()) return [];
  return [
    {
      url: baseUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
