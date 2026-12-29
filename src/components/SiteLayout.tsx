import Link from "next/link";
import Image from "next/image";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import {
  contactDetails,
  ecosystem,
  getMessages,
  type Company,
  type Locale,
} from "@/content";
import { siteOrigin } from "@/lib";
import { manrope } from "@/lib/fonts";
import { Brand } from "./cloudnausor/Brand";
import { ContactDetails } from "./cloudnausor/ContactDetails";
import { MobileNavigation } from "./MobileNavigation";
import { PrimaryNavigation } from "./PrimaryNavigation";
import { NavigationReset } from "./NavigationReset";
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
  const locale = resolveLocale(company, value),
    t = getMessages(locale);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: siteOrigin(company),
    description: company.description,
    areaServed: "Worldwide",
    email: contactDetails.email,
    telephone: contactDetails.phones,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "First Floor, No: 16, 1st Cross St, opp. to J.K Tower, Mohan Nagar, Aruthra Nagar",
      addressLocality: "Puducherry",
      postalCode: "605005",
      addressCountry: "IN",
    },
  };
  return (
    <html lang={locale} className={manrope.variable}>
      <body data-brand="cloudnausor">
        <NextIntlClientProvider locale={locale} messages={t}>
          <div className="cn-site" data-motion="static">
            <NavigationReset />
            <a className="skip-link" href="#main">
              {t.skip}
            </a>
            <header className="site-header">
              <div className="container header-inner">
                <Link
                  className="brand"
                  href="/en"
                  aria-label="CloudNausor home"
                >
                  <Brand />
                </Link>
                <PrimaryNavigation company={company} locale={locale} />
                <div className="header-actions">
                  <Link className="button button-small" href="/en/contact">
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
                  <div className="cn-footer-brand">
                    <Link className="brand" href="/en">
                      <Brand />
                    </Link>
                    <p>
                      AI engineering, software development and dedicated remote
                      teams from India.
                    </p>
                  </div>
                  <div>
                    <h2>Technology</h2>
                    <Link href="/en/ai-development">AI engineering</Link>
                    <Link href="/en/software-development">
                      Software development
                    </Link>
                    <Link href="/en/technology">Enterprise technology</Link>
                    <Link href="/en/products">AI product portfolio</Link>
                  </div>
                  <div>
                    <h2>Talent</h2>
                    <Link href="/en/staffing">Offshore staffing</Link>
                    <Link href="/en/hire-remote-teams">
                      Dedicated remote teams
                    </Link>
                    <Link href="/en/engagement-models">Engagement models</Link>
                    <Link href="/en/careers">Careers</Link>
                  </div>
                  <div>
                    <h2>Company</h2>
                    <Link href="/en/about">About CloudNausor</Link>
                    <Link href="/en/industries">Industries</Link>
                    <Link href="/en/resources">Insights & resources</Link>
                    <Link href="/en/partners">Partnerships</Link>
                    <Link href="/en/contact">{t.contact}</Link>
                  </div>
                </div>
                <div className="cn-footer-lower">
                  <div className="cn-ecosystem">
                    <h2>Our ecosystem</h2>
                    <div>
                      {ecosystem.map((item) => (
                        <a key={item.id} href={item.domain}>
                          {item.name}
                          <span>{item.country.split(" · ")[0]}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                  <div className="cn-footer-reach">
                    <h2>Reach us</h2>
                    <ContactDetails />
                  </div>
                  <Image
                    className="cn-original-logo"
                    src="/images/cloudnausor-logo.png"
                    width={140}
                    height={140}
                    alt="CloudNausor Technologies original logo"
                  />
                </div>
                <div className="footer-bottom">
                  <span>
                    © {new Date().getFullYear()} CloudNausor. {t.rights}
                  </span>
                  <span className="footer-policies">
                    <Link href="/en/privacy">{t.privacy}</Link>
                    <Link href="/en/terms">{t.terms}</Link>
                  </span>
                </div>
              </div>
            </footer>
          </div>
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
