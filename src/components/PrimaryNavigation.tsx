"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Company, Locale } from "@/content";

export function PrimaryNavigation({
  company,
  locale,
}: {
  company: Company;
  locale: Locale;
}) {
  const pathname = usePathname();
  return (
    <nav className="desktop-nav" aria-label="Main navigation">
      {company.nav.map((item) => (
        <Link
          key={item.slug}
          href={`/${locale}/${item.slug}`}
          aria-current={
            pathname === `/${locale}/${item.slug}` ? "page" : undefined
          }
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
