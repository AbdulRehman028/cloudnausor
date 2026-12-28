"use client";
import Link from "next/link";
import { useRef } from "react";
import type { Company, Locale } from "@/content";
import { getMessages } from "@/content";

export function MobileNavigation({
  company,
  locale,
}: {
  company: Company;
  locale: Locale;
}) {
  const details = useRef<HTMLDetailsElement>(null);
  const t = getMessages(locale);
  return (
    <details
      className="mobile-menu"
      ref={details}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          details.current?.removeAttribute("open");
          details.current?.querySelector("summary")?.focus();
        }
      }}
    >
      <summary>{t.menu}</summary>
      <nav
        aria-label="Mobile navigation"
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a"))
            details.current?.removeAttribute("open");
        }}
      >
        {company.nav.map((item) => (
          <Link key={item.slug} href={`/${locale}/${item.slug}`}>
            {item.label}
          </Link>
        ))}
        <Link href={`/${locale}/contact`}>{t.contact}</Link>
      </nav>
    </details>
  );
}
