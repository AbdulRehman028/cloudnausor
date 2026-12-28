import type { Brand } from "@/content";
import { contactInterests } from "@/content";

export const interests = contactInterests;
export interface Enquiry {
  name: string;
  email: string;
  company: string;
  interest: string;
  message: string;
  consent: true;
  website?: string;
}

export function validateEnquiry(value: unknown, brand: Brand): Enquiry | null {
  if (brand !== "cloudnausor" || !value || typeof value !== "object")
    return null;
  const data = value as Record<string, unknown>;
  for (const key of ["name", "email", "company", "interest", "message"])
    if (typeof data[key] !== "string") return null;
  const name = (data.name as string).trim();
  const email = (data.email as string).trim();
  const company = (data.company as string).trim();
  const interest = data.interest as string;
  const message = (data.message as string).trim();
  if (
    name.length < 2 ||
    name.length > 100 ||
    company.length < 2 ||
    company.length > 160 ||
    message.length < 20 ||
    message.length > 4000
  )
    return null;
  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    /[\r\n]/.test(email)
  )
    return null;
  if (
    !interests.includes(interest as (typeof interests)[number]) ||
    data.consent !== true
  )
    return null;
  if (
    data.website &&
    (typeof data.website !== "string" || data.website.length > 0)
  )
    return null;
  return { name, email, company, interest, message, consent: true };
}

const attempts = new Map<string, { count: number; expires: number }>();
function withinRateLimit(key: string) {
  const now = Date.now();
  for (const [id, entry] of attempts)
    if (entry.expires < now) attempts.delete(id);
  const entry = attempts.get(key);
  if (entry && entry.expires > now) {
    entry.count++;
    return entry.count <= 20;
  }
  attempts.set(key, { count: 1, expires: now + 60_000 });
  return true;
}

export async function handleContact(
  request: Request,
  brand: Brand,
): Promise<Response> {
  const reply = (status: number, error: string) =>
    Response.json(
      { error },
      { status, headers: { "Cache-Control": "no-store" } },
    );
  if (request.headers.get("origin") !== new URL(request.url).origin)
    return reply(403, "origin");
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return reply(415, "content_type");
  if (!withinRateLimit(brand)) return reply(429, "rate_limit");
  if (Number(request.headers.get("content-length") ?? 0) > 16_384)
    return reply(413, "payload");
  let body = "";
  try {
    const reader = request.body?.getReader();
    if (!reader) return reply(400, "invalid");
    const decoder = new TextDecoder();
    let bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 16_384) {
        await reader.cancel();
        return reply(413, "payload");
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
  } catch {
    return reply(400, "invalid");
  }
  let enquiry: Enquiry | null;
  try {
    enquiry = validateEnquiry(JSON.parse(body), brand);
  } catch {
    return reply(400, "invalid");
  }
  if (!enquiry) return reply(400, "invalid");
  const endpoint = process.env.CONTACT_WEBHOOK_URL;
  if (!endpoint) return reply(503, "not_configured");
  try {
    const url = new URL(endpoint);
    if (url.protocol !== "https:" || url.username || url.password)
      return reply(503, "not_configured");
    const result = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CONTACT_WEBHOOK_TOKEN
          ? { Authorization: `Bearer ${process.env.CONTACT_WEBHOOK_TOKEN}` }
          : {}),
      },
      body: JSON.stringify({ brand, ...enquiry }),
      signal: AbortSignal.timeout(8000),
      redirect: "error",
    });
    if (!result.ok) return reply(502, "delivery_failed");
    return Response.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return reply(502, "delivery_failed");
  }
}
