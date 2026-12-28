import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { company } from "../../src/content/companies";
import { qaOrigin } from "./origins";
const origin = qaOrigin();

test("CloudNausor service tabs, role cards and FAQ work by keyboard and lead to contextual enquiries", async ({
  page,
}) => {
  await page.goto(`${origin}/en`);
  const software = page.getByRole("tab", {
    name: "Software development",
    exact: true,
  });
  await page.getByRole("tab", { name: "AI engineering", exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(software).toHaveAttribute("aria-selected", "true");
  await expect(
    page.getByRole("tabpanel", { name: "Software development", exact: true }),
  ).toContainText("Software delivered in milestones you can accept or reject");
  const role = page.getByRole("link", { name: "Java developers", exact: true });
  await role.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(`${origin}/en/hire-java-developers`);
  await page
    .getByRole("main")
    .getByRole("link", { name: "Discuss your team", exact: true })
    .click();
  await expect(page).toHaveURL(
    /\/en\/contact\?interest=staffing&role=Java%20developers/,
  );
  await expect(page.getByLabel("I’m interested in")).toHaveValue("staffing");
  await expect(page.getByLabel("What would you like to explore?")).toHaveValue(
    /Java developers/,
  );
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.goto(`${origin}/en`);
  await page
    .getByText("Can we begin with a smaller AI pilot?", { exact: true })
    .click();
  await expect(
    page.getByText("A focused use case, an agreed evaluation method", {
      exact: false,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Visit Easy Interviewer/ }),
  ).toHaveAttribute("href", "https://easyinterviewer.com/");
  await expect(
    page.getByRole("link", { name: /Visit Checkmaily/ }),
  ).toHaveAttribute("href", "https://checkmaily.vercel.app/");
});

test("CloudNausor logos load and the homepage moves without a motion button", async ({
  page,
}) => {
  await page.goto(`${origin}/en`);
  for (const [selector, container] of [
    [".brand-mark img", ".site-header"],
    [".cn-original-logo", ".site-footer"],
  ]) {
    const image = page.locator(selector).first();
    await page.locator(container).scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate((element) => (element as HTMLImageElement).naturalWidth),
      )
      .toBeGreaterThan(0);
  }
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  const running = () =>
    page.evaluate(
      () =>
        document
          .getAnimations()
          .filter(
            (item) =>
              item.playState === "running" &&
              item.effect?.getComputedTiming().iterations === Infinity,
          ).length,
    );
  await expect.poll(running).toBeGreaterThan(0);
  await expect(page.getByRole("button", { name: /motion/ })).toHaveCount(0);
});

test("The hero fills common desktop screens without cutting off its content", async ({
  page,
}) => {
  for (const [width, height] of [
    [1280, 720],
    [1585, 765],
    [1920, 1000],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto(`${origin}/en`);
    const hero = (await page.locator(".cn-hero").boundingBox())!;
    expect(Math.round(hero.y + hero.height), `${width}x${height}`).toBe(height);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});

test("Reduced motion stops the homepage animations and keeps the cloud visible", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${origin}/en`);
  await expect(page.locator(".cn-home")).toHaveAttribute(
    "data-motion",
    "paused",
  );
  await expect(page.getByRole("button", { name: /motion/ })).toHaveCount(0);
  expect(
    await page.evaluate(
      () =>
        document
          .getAnimations()
          .filter(
            (item) =>
              item.playState === "running" &&
              item.effect?.getComputedTiming().iterations === Infinity,
          ).length,
    ),
  ).toBe(0);
  // Either the 3D scene or the static drawing it replaces is on screen.
  await expect(
    page
      .locator(".cn-hero .cloud3d.is-live canvas, .cn-hero .cloud3d-still")
      .filter({ visible: true })
      .first(),
  ).toBeVisible();
});

test("The overlap planner responds to city and start time and carries them into an enquiry", async ({
  page,
}) => {
  // January: no daylight saving in London or New York.
  await page.clock.setFixedTime(new Date("2027-01-12T12:00:00Z"));
  await page.goto(`${origin}/en/staffing`);
  const planner = page.getByRole("region", {
    name: "Different time zones. Real time together.",
  });
  await expect(planner).toContainText("London and India share 5 h 30 min");
  await planner.getByRole("radio", { name: "New York" }).check();
  await expect(planner).toContainText("New York and India share 30 min");
  const start = planner.getByRole("slider");
  await start.focus();
  await page.keyboard.press("End");
  await expect(planner).toContainText(
    "New York and India share 3 h 30 min: 9:00 to 12:30 in New York, 19:30 to 23:00 in India.",
  );
  await page.keyboard.press("Home");
  await expect(planner).toContainText("These two working days do not meet.");
  await page.keyboard.press("End");
  await planner.getByRole("link", { name: "Discuss these hours" }).click();
  await expect(page.getByLabel("I’m interested in")).toHaveValue("staffing");
  await expect(page.getByLabel("What would you like to explore?")).toHaveValue(
    /3 h 30 min of the working day with New York/,
  );
});

test("The footer gives working email and phone links and inner pages respect reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${origin}/en/resources`);
  const footer = page.getByRole("contentinfo");
  await expect(footer).toContainText("Puducherry, 605005");
  await expect(
    footer.getByRole("link", { name: "contact@cloudnausor.com" }),
  ).toHaveAttribute("href", "mailto:contact@cloudnausor.com");
  await expect(
    footer.getByRole("link", { name: "+91 8310895706" }),
  ).toHaveAttribute("href", "tel:+918310895706");
  await expect(
    footer.getByRole("link", { name: "+91 9600434245" }),
  ).toHaveAttribute("href", "tel:+919600434245");
  await expect(page.locator(".cn-page")).toHaveAttribute(
    "data-motion",
    "paused",
  );
});

test("CloudNausor sticky navigation and footer links open the top of a new page", async ({
  page,
}) => {
  await page.goto(`${origin}/en`);
  await page.evaluate(() =>
    scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
  );
  await expect
    .poll(async () =>
      Math.round((await page.locator("header").boundingBox())!.y),
    )
    .toBe(0);
  await page
    .getByRole("navigation", { name: "Main navigation", exact: true })
    .getByRole("link", { name: "Engineering", exact: true })
    .click();
  await expect(page).toHaveURL(`${origin}/en/technology`);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(
    page
      .getByRole("navigation", { name: "Main navigation", exact: true })
      .getByRole("link", { name: "Engineering", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: "About CloudNausor", exact: true })
    .click();
  await expect(page).toHaveURL(`${origin}/en/about`);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page
    .getByRole("navigation", { name: "On this page", exact: true })
    .getByRole("link")
    .nth(1)
    .click();
  await expect(page).toHaveURL(/#section-1$/);
  await expect
    .poll(async () => {
      const top = (await page.locator("#section-1").boundingBox())!.y;
      return top >= 80 && top <= 160;
    })
    .toBe(true);
});

test("CloudNausor inner pages stay usable at 320px and representative journeys have no accessibility violations", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const slug of [
    ...company.pages.map((item) => item.slug),
    "products",
    "contact",
  ]) {
    await page.goto(`${origin}/en/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `Overflow on ${slug}`,
    ).toBe(true);
  }
  await page.setViewportSize({ width: 1280, height: 900 });
  for (const slug of [
    "products",
    "hire-ai-engineers",
    "engagement-models",
    "staffing",
    "resources",
  ]) {
    await page.goto(`${origin}/en/${slug}`);
    const scan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(scan.violations, slug).toEqual([]);
  }
});
