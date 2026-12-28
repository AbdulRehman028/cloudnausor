import { afterEach, it, expect, vi } from "vitest";
import { company } from "../../src/content/companies";
import { siteOrigin, metadata, makeSitemap } from "../../src/lib/seo";

afterEach(() => vi.unstubAllEnvs());

it("uses the CloudNausor canonical origin", () => {
  vi.stubEnv("SITE_URL", "");
  expect(siteOrigin(company)).toBe("https://cloudnausor.com");
  expect(
    metadata(company, "en", "Title", "Description").alternates?.canonical,
  ).toBe("https://cloudnausor.com/en");
});

it("normalizes operator configuration and rejects non-HTTP origins", () => {
  vi.stubEnv("SITE_URL", "https://preview.example/path");
  expect(siteOrigin(company)).toBe("https://preview.example");
  vi.stubEnv("SITE_URL", "javascript:alert(1)");
  expect(() => siteOrigin(company)).toThrow();
});

it("publishes all 22 English content URLs", () => {
  vi.stubEnv("SITE_URL", "");
  const urls = makeSitemap(company).map((entry) => entry.url);
  expect(urls).toHaveLength(22);
  expect(new Set(urls).size).toBe(22);
  expect(
    urls.every((url) => url.startsWith("https://cloudnausor.com/en")),
  ).toBe(true);
});
