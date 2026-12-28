import Link from "next/link";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ecosystem, getMessages, type Company, type Locale } from "@/content";
import { siteOrigin } from "@/lib";
import { MobileNavigation } from "./MobileNavigation";
import { PrimaryNavigation } from "./PrimaryNavigation";

export function resolveLocale(_company: Company, value: string): Locale {
  if (value !== "en") notFound();
  setRequestLocale(value);
  return "en";
}

export async function SiteLayout({
  company,
  locale: value,
  children,
}: {
  company: Company;
  locale: string;
  children: React.ReactNode;
}) {
  const locale = resolveLocale(company, value);
  setRequestLocale(locale);
  const t = getMessages(locale);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: siteOrigin(company),
    description: company.description,
    areaServed: "Worldwide",
  };
  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body data-brand={company.id}>
        <NextIntlClientProvider locale={locale} messages={t}>
          <a className="skip-link" href="#main">
            {t.skip}
          </a>
          <header className="site-header">
            <div className="container header-inner">
              <Link
                className="brand"
                href={`/${locale}`}
                aria-label={`${company.name} home`}
              >
                <span className="brand-symbol" aria-hidden="true">
                  c
                </span>
                {company.name}
                <span className="brand-period">.</span>
              </Link>
              <PrimaryNavigation company={company} locale={locale} />
              <div className="header-actions">
                <Link
                  className="button button-small"
                  href={`/${locale}/contact`}
                >
                  {t.contact}
                </Link>
              </div>
              <MobileNavigation company={company} locale={locale} />
            </div>
          </header>
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <footer className="site-footer">
            <div className="container">
              <div className="footer-top">
                <div>
                  <Link className="brand" href={`/${locale}`}>
                    {company.name}
                    <span className="brand-period">.</span>
                  </Link>
                  <p>{t.footerLine}</p>
                  <span className="eyebrow">{company.country}</span>
                </div>
                <div>
                  <h2>{t.company}</h2>
                  {["about", "industries", "resources"].map((slug) => (
                    <Link key={slug} href={`/${locale}/${slug}`}>
                      {
                        company.pages.find((page) => page.slug === slug)
                          ?.eyebrow
                      }
                    </Link>
                  ))}
                </div>
                <div>
                  <h2>{t.connect}</h2>
                  <Link href={`/${locale}/contact`}>{t.contact}</Link>
                  <Link href={`/${locale}/partners`}>
                    {
                      company.pages.find((page) => page.slug === "partners")
                        ?.eyebrow
                    }
                  </Link>
                  <Link href="/en/careers">Careers</Link>
                </div>
                <div>
                  <h2>{t.ecosystem}</h2>
                  {ecosystem.map((item) => (
                    <a key={item.id} href={item.domain}>
                      {item.name}
                      <span className="footer-country">
                        {item.country.split(" · ")[0]}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
              <div className="footer-bottom">
                <span>
                  © {new Date().getFullYear()} {company.name}. {t.rights}
                </span>
                <Link href={`/${locale}/privacy`}>{t.privacy}</Link>
                <span>{company.country}</span>
              </div>
            </div>
          </footer>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
            }}
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
