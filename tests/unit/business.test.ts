import { describe, it, expect } from "vitest";
import { company } from "../../src/content/companies";
import { products } from "../../src/content/products";
import { validateEnquiry } from "../../src/lib/enquiries";

const enquiry = {
  name: "Alex Martin",
  email: "alex@example.com",
  company: "Example Company",
  interest: "staffing",
  message: "We would like to discuss a dedicated engineering team in India.",
  consent: true,
};

describe("CloudNausor commercial scope", () => {
  it("includes corporate, engineering, offshore staffing and careers routes", () => {
    const slugs = company.pages.map((page) => page.slug);
    expect(slugs).toEqual([
      "solutions",
      "technology",
      "industries",
      "about",
      "partners",
      "resources",
      "privacy",
      "terms",
      "ai-development",
      "software-development",
      "bpo-customer-support",
      "staffing",
      "hire-salesforce-developers",
      "hire-microsoft-developers",
      "hire-java-developers",
      "hire-ai-engineers",
      "hire-oracle-consultants",
      "hire-remote-teams",
      "engagement-models",
      "careers",
    ]);
  });

  it("marks unfinished software and separates the marketplace", () => {
    expect(
      products
        .filter((product) => product.status === "In development")
        .map((product) => product.name),
    ).toEqual(["CRM", "ERP & Accounting"]);
    expect(products.find((product) => product.name === "BestKaam")?.group).toBe(
      "marketplace",
    );
  });
});

describe("Enquiry validation", () => {
  it("accepts engineering, product, offshore staffing and careers enquiries", () => {
    for (const interest of [
      "solutions",
      "technology",
      "products",
      "partners",
      "staffing",
      "careers",
    ]) {
      expect(
        validateEnquiry({ ...enquiry, interest }, "cloudnausor"),
      ).toMatchObject({
        email: "alex@example.com",
        interest,
      });
    }
  });

  it.each([
    { email: "invalid" },
    { consent: false },
    { message: "short" },
    { website: "spam" },
    { interest: "unknown" },
    { email: "a@example.com\r\nBcc:x@example.com" },
  ])("rejects invalid or unsupported input %j", (change) =>
    expect(
      validateEnquiry({ ...enquiry, ...change }, "cloudnausor"),
    ).toBeNull(),
  );
});
