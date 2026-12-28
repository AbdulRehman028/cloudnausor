"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import type { Brand, Locale } from "@/content";
import { ContactForm } from "./ContactForm";
function QueryForm({ brand, locale }: { brand: Brand; locale: Locale }) {
  const query = useSearchParams();
  return (
    <ContactForm
      key={`${query.get("interest") ?? ""}:${query.get("product") ?? ""}:${query.get("role") ?? ""}`}
      brand={brand}
      locale={locale}
      initialInterest={query.get("interest") ?? ""}
      product={(query.get("product") ?? "").slice(0, 100)}
      role={(query.get("role") ?? "").slice(0, 100)}
    />
  );
}
export function ContactSection(props: { brand: Brand; locale: Locale }) {
  return (
    <Suspense fallback={<ContactForm {...props} loading />}>
      <QueryForm {...props} />
    </Suspense>
  );
}
