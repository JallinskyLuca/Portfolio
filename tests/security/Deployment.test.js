// @vitest-environment node
import { existsSync } from "node:fs";
import { join } from "node:path";
import { POST } from "@/app/api/contact/route";
import { canIndexSite, resolveSiteUrl } from "@/lib/site";
import { personalInfo, projects, socialLinks } from "@/data/data";

it("never acknowledges or reads messages sent to the retired contact API", async () => {
  const readBody = vi.fn(() => { throw new Error("Body must not be read"); });
  const response = await POST({ json: readBody });
  expect(response.status).toBe(410);
  expect(response.headers.get("cache-control")).toBe("no-store");
  expect(await response.json()).toMatchObject({ success: false });
  expect(readBody).not.toHaveBeenCalled();
});

it("uses the confirmed domain or the stable Vercel production domain, never a preview host", () => {
  expect(resolveSiteUrl({ SITE_URL: "https://portfolio.example/", VERCEL_PROJECT_PRODUCTION_URL: "stable.vercel.app" })).toBe("https://portfolio.example");
  expect(resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "stable.vercel.app", VERCEL_URL: "preview.vercel.app" })).toBe("https://stable.vercel.app");
  expect(resolveSiteUrl({ VERCEL_URL: "preview.vercel.app" })).toBeNull();
});

it.each(["http://portfolio.example", "https://user:pass@portfolio.example", "https://portfolio.example/wrong", "https://portfolio.example?q=1", "javascript:alert(1)"])("rejects an unsafe or malformed canonical origin: %s", (SITE_URL) => {
  expect(() => resolveSiteUrl({ SITE_URL })).toThrow();
});

it("prevents indexing previews and deployments without a confirmed canonical origin", () => {
  expect(canIndexSite({ SITE_URL: "https://portfolio.example", VERCEL_ENV: "preview" })).toBe(false);
  expect(canIndexSite({})).toBe(false);
  expect(canIndexSite({ VERCEL_PROJECT_PRODUCTION_URL: "stable.vercel.app", VERCEL_ENV: "production" })).toBe(true);
});

it("keeps all published cover images, gallery assets and the CV available locally", () => {
  const assets = [personalInfo.cvUrl, "/images/profile-optimized.webp", ...projects.flatMap((project) => [project.image, ...(project.demoMedia || []).map((media) => media.src)])];
  for (const asset of assets.filter(Boolean)) {
    expect(asset).toMatch(/^\/(?!\/)/);
    expect(existsSync(join(process.cwd(), "public", asset))).toBe(true);
  }
});

it("only exposes HTTPS external links and unique project identifiers", () => {
  const urls = [personalInfo.repository, ...socialLinks.map((item) => item.url), ...projects.flatMap((project) => [project.link, project.codeUrl])].filter(Boolean);
  for (const value of urls) {
    const url = new URL(value);
    expect(url.protocol).toBe("https:");
    expect(url.username + url.password).toBe("");
  }
  expect(new Set(projects.map((project) => project.id)).size).toBe(projects.length);
});
