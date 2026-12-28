import Link from "next/link";
import { notFound } from "next/navigation";
import { getMessages, type Company } from "@/content";
import { metadata } from "@/lib";
import { ProductDirectory } from "./ProductDirectory";
import { resolveLocale } from "./SiteLayout";
import { CallToAction } from "./HomePage";
import { ContactSection } from "./ContactSection";

export function pageMetadata(company: Company, value: string, slug: string) {
  const locale = resolveLocale(company, value);
  const t = getMessages(locale);
  const page = company.pages.find((item) => item.slug === slug);
  if (!page && !["products", "contact"].includes(slug)) notFound();
  return metadata(
    company,
    locale,
    page?.title ?? (slug === "products" ? t.portfolio : t.contactTitle),
    page?.intro ?? (slug === "products" ? t.portfolioIntro : t.contactIntro),
    slug,
  );
}

export function ContentPage({
  company,
  locale: value,
  slug,
}: {
  company: Company;
  locale: string;
  slug: string;
}) {
  const locale = resolveLocale(company, value);
  const t = getMessages(locale);
  const page = company.pages.find((item) => item.slug === slug);
  if (!page && !["products", "contact"].includes(slug)) notFound();
  const title =
    page?.title ?? (slug === "products" ? t.portfolioTitle : t.contactTitle);
  const intro =
    page?.intro ?? (slug === "products" ? t.portfolioIntro : t.contactIntro);
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Link className="breadcrumb" href={`/${locale}`}>
            {company.name} / {t.back}
          </Link>
          <p className="eyebrow">
            {page?.eyebrow ?? (slug === "products" ? t.portfolio : t.contact)}
          </p>
          <h1>{title}</h1>
          <p className="page-intro">{intro}</p>
        </div>
        <div className="page-decoration" aria-hidden="true">
          ✳
        </div>
      </section>
      {slug === "products" ? (
        <section className="container section-space">
          <ProductDirectory locale={locale} brand={company.id} />
          <p className="directory-note">{t.contactNote}</p>
        </section>
      ) : slug === "contact" ? (
        <section className="container section-space contact-grid">
          <aside>
            <p className="eyebrow">{company.country}</p>
            <h2>{company.name}</h2>
            <p>{company.description}</p>
            <p className="contact-note">{t.contactNote}</p>
            <Link className="text-link" href={`/${locale}/privacy`}>
              {t.privacy}
            </Link>
          </aside>
          <ContactSection brand={company.id} locale={locale} />
        </section>
      ) : (
        <section className="container section-space editorial-content">
          <aside>
            <span className="eyebrow">{page!.eyebrow}</span>
            <nav aria-label="On this page">
              {page!.sections.map((item, index) => (
                <a href={`#section-${index}`} key={item.title}>
                  {item.title}
                </a>
              ))}
            </nav>
          </aside>
          <div>
            {page!.sections.map((item, index) => (
              <article
                id={`section-${index}`}
                className="content-section"
                key={item.title}
              >
                <h2>{item.title}</h2>
                <p>{item.body}</p>
                {item.items && (
                  <ul>
                    {item.items.map((text) => (
                      <li key={text}>{text}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
            {slug === "staffing" && (
              <div className="specialism-links">
                {company.pages
                  .filter((item) => item.slug.startsWith("hire-"))
                  .map((item) => (
                    <Link href={`/en/${item.slug}`} key={item.slug}>
                      {item.sections[0].items?.[0] ?? item.title}
                      <span>{item.title}</span>
                    </Link>
                  ))}
                <Link href="/en/engagement-models">
                  Explore engagement models
                </Link>
                <Link href="/en/bpo-customer-support">
                  BPO & customer support
                </Link>
              </div>
            )}
            {slug === "technology" && (
              <div className="specialism-links">
                <Link href="/en/ai-development">AI development</Link>
                <Link href="/en/software-development">
                  Software development
                </Link>
                <Link href="/en/engagement-models">Engagement models</Link>
              </div>
            )}
          </div>
        </section>
      )}
      {slug !== "contact" && slug !== "privacy" && (
        <CallToAction locale={locale} />
      )}
    </>
  );
}
