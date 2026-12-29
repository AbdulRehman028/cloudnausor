import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { qaOrigin } from "./origins";

const origin = qaOrigin();
const tags = ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"];

for (const [title, path] of [
  ["Privacy Policy", "privacy"],
  ["Terms of Service", "terms"],
])
  test(`${title} opens over the form and keeps what was typed`, async ({
    page,
  }) => {
    await page.goto(`${origin}/en/contact`);
    const name = page.getByLabel("Your name");
    const link = page.locator("form").getByRole("link", { name: title });
    const popup = page.getByRole("dialog", { name: title });
    await expect(
      page.getByRole("button", { name: "Send enquiry" }),
    ).toBeEnabled();
    await name.fill("Alex Martin");

    await link.click();
    await expect(popup).toBeVisible();
    await expect(page).toHaveURL(`${origin}/en/contact`);
    // Wait for the opening fade, or colours are measured half transparent.
    await popup.evaluate((node) =>
      Promise.all(node.getAnimations().map((item) => item.finished)),
    );
    expect(
      (await new AxeBuilder({ page }).withTags(tags).analyze()).violations,
    ).toEqual([]);

    // Every way out leads back to the same form.
    await popup.getByRole("button", { name: "Back to the form" }).click();
    await expect(popup).toBeHidden();
    await link.click();
    await popup.getByRole("button", { name: "Close" }).click();
    await expect(popup).toBeHidden();
    await link.click();
    await expect(popup).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(popup).toBeHidden();
    await link.click();
    await expect(popup).toBeVisible();
    await page.mouse.click(5, 300);
    await expect(popup).toBeHidden();

    await expect(name).toHaveValue("Alex Martin");
    await expect(page.getByRole("checkbox")).not.toBeChecked();
    expect(await link.getAttribute("href")).toBe(`/en/${path}`);
  });

test("The popup fits a phone and scrolls inside", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto(`${origin}/en/contact`);
  // Before the page is ready, the link opens the full policy page instead.
  await expect(
    page.getByRole("button", { name: "Send enquiry" }),
  ).toBeEnabled();
  await page
    .locator("form")
    .getByRole("link", { name: "Privacy Policy" })
    .click();
  const popup = page.getByRole("dialog");
  const box = (await popup.boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(320);
  await expect(
    popup.getByRole("button", { name: "Back to the form" }),
  ).toBeInViewport();
  expect(
    await popup
      .getByRole("region")
      .evaluate(
        (node) =>
          node.scrollHeight > node.clientHeight &&
          node.scrollWidth <= node.clientWidth,
      ),
  ).toBe(true);
});

test("The footer leads to both policy pages", async ({ page }) => {
  for (const [title, path] of [
    ["Privacy Policy", "privacy"],
    ["Terms of Service", "terms"],
  ]) {
    await page.goto(`${origin}/en`);
    await page.locator("footer").getByRole("link", { name: title }).click();
    await expect(page).toHaveURL(`${origin}/en/${path}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(page.locator("main")).toContainText("Last updated");
    expect(
      (await new AxeBuilder({ page }).withTags(tags).analyze()).violations,
    ).toEqual([]);
  }
});
