import { it, expect, vi, afterEach } from "vitest";
import { handleContact } from "../../src/lib/enquiries";
const data = {
  name: "Alex Martin",
  email: "alex@example.com",
  company: "Example Company",
  interest: "products",
  message: "We would like to discuss a software implementation.",
  consent: true,
};
function request(origin = "https://example.com", body: unknown = data) {
  return new Request("https://example.com/api/contact", {
    method: "POST",
    headers: { origin, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}
afterEach(() => vi.unstubAllEnvs());
it("rejects cross-origin enquiries", async () =>
  expect(
    (await handleContact(request("https://other.example"), "cloudnausor"))
      .status,
  ).toBe(403));
it("never reports success without transport", async () => {
  vi.stubEnv("CONTACT_WEBHOOK_URL", "");
  expect((await handleContact(request(), "cloudnausor")).status).toBe(503);
});
it("delivers validated data and regional identity", async () => {
  vi.stubEnv("CONTACT_WEBHOOK_URL", "https://delivery.example/enquiries");
  const fetcher = vi
    .spyOn(globalThis, "fetch")
    .mockResolvedValue(new Response(null, { status: 202 }));
  expect((await handleContact(request(), "cloudnausor")).status).toBe(200);
  expect(JSON.parse(fetcher.mock.calls[0][1]?.body as string)).toMatchObject({
    brand: "cloudnausor",
    email: data.email,
  });
});
it("reports delivery failure honestly", async () => {
  vi.stubEnv("CONTACT_WEBHOOK_URL", "https://delivery.example/enquiries");
  vi.spyOn(globalThis, "fetch").mockResolvedValue(
    new Response(null, { status: 500 }),
  );
  expect((await handleContact(request(), "cloudnausor")).status).toBe(502);
});
it("rejects an oversized request", async () =>
  expect(
    (
      await handleContact(
        request("https://example.com", { ...data, message: "a".repeat(17000) }),
        "cloudnausor",
      )
    ).status,
  ).toBe(413));
