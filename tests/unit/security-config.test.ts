import { afterEach, it, expect, vi } from "vitest";
import { baseConfig } from "../../src/config/next";
afterEach(() => vi.unstubAllEnvs());
async function policy() {
  const rules = await baseConfig.headers!();
  return rules[0].headers.find(
    (header) => header.key === "Content-Security-Policy",
  )!.value;
}
it("permits React debugging evaluation only in development", async () => {
  vi.stubEnv("NODE_ENV", "development");
  expect(await policy()).toContain("'unsafe-eval'");
});
it("keeps evaluation restricted in production", async () => {
  vi.stubEnv("NODE_ENV", "production");
  expect(await policy()).not.toContain("'unsafe-eval'");
  expect(await policy()).toContain("frame-ancestors 'none'");
});
