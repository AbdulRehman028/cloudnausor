import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { qaOrigin } from "./origins";

test("Industry links stay readable, support keyboard navigation and open the matching detail", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${qaOrigin()}/en`);
  const section = page.getByRole("region", {
    name: /Made for real work/,
  });
  const cards = section.getByRole("listitem");
  await expect(cards).toHaveCount(4);
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await section.scrollIntoViewIfNeeded();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    for (const card of await cards.all()) {
      const title = (await card.getByRole("heading").boundingBox())!;
      const body = (await card.getByRole("paragraph").boundingBox())!;
      expect(
        body.y >= title.y + title.height - 1 ||
          body.x >= title.x + title.width - 1,
      ).toBe(true);
    }
  }
  const scan = await new AxeBuilder({ page })
    .include(".cn-industries")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(scan.violations).toEqual([]);
  const finance = section.getByRole("link", {
    name: "Business & finance",
    exact: true,
  });
  await finance.focus();
  await expect(finance).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/en\/industries#section-3$/);
  await expect(page.locator("#section-3")).toContainText(
    "Finance & business operations",
  );
});
