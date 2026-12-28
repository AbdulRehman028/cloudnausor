import { test, expect } from "@playwright/test";
import { qaOrigin } from "./origins";

const origin = qaOrigin();

test("cloudnausor: responsive widths and local lab observations", async ({
  page,
}, testInfo) => {
  await page.addInitScript(() => {
    const values = { lcp: 0, cls: 0 };
    Object.assign(window, { __lab: values });
    try {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) values.lcp = entry.startTime;
      }).observe({ type: "largest-contentful-paint", buffered: true });
    } catch {}
    try {
      new PerformanceObserver((list) => {
        for (const raw of list.getEntries()) {
          const entry = raw as PerformanceEntry & {
            hadRecentInput: boolean;
            value: number;
          };
          if (!entry.hadRecentInput) values.cls += entry.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
    } catch {}
  });
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${origin}/en`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      `cloudnausor overflow at ${width}`,
    ).toBe(true);
  }
  await page.evaluate(
    () =>
      new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      ),
  );
  const observations = await page.evaluate(() => ({
    ...(window as unknown as { __lab: { lcp: number; cls: number } }).__lab,
    navigation: performance.getEntriesByType("navigation").map((raw) => {
      const entry = raw as PerformanceNavigationTiming;
      return {
        ttfb: entry.responseStart - entry.requestStart,
        domContentLoaded: entry.domContentLoadedEventEnd,
      };
    }),
  }));
  await testInfo.attach("local-lab-observations", {
    body: JSON.stringify(observations, null, 2),
    contentType: "application/json",
  });
  const social = await page.request.get(`${origin}/en/opengraph-image`);
  expect(social.status()).toBe(200);
  expect(social.headers()["content-type"]).toContain("image/png");
  const sitemap = await page.request.get(`${origin}/sitemap.xml`);
  expect(await sitemap.text()).toContain(
    "<loc>https://cloudnausor.com/en</loc>",
  );
});

test("CloudNausor divisions, staffing specialisms and product filtering work", async ({
  page,
}) => {
  await page.goto(`${origin}/en`);
  await page.getByRole("link", { name: "Explore offshore staffing" }).click();
  await expect(page).toHaveURL(`${origin}/en/staffing`);
  await expect(
    page.getByRole("link", { name: /Explore engagement models/ }),
  ).toBeVisible();
  await page.goto(`${origin}/en/products`);
  await page
    .getByRole("button", { name: "Business software", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "CRM", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Easy Interviewer", exact: true }),
  ).toHaveCount(0);
});
