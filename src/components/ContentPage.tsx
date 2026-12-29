import Link from "next/link";
import { notFound } from "next/navigation";
import {
  cloudHome,
  getMessages,
  isPolicy,
  policyUpdated,
  type Company,
} from "@/content";
import { metadata } from "@/lib";
import { ProductDirectory } from "./ProductDirectory";
import { resolveLocale } from "./SiteLayout";
import { ContactSection } from "./ContactSection";
import { PolicyLink } from "./policy/PolicyLink";
import { PolicyText } from "./policy/PolicyText";
import {
  CallToAction,
  CompanyList,
  EngagementModels,
  PrinciplesSection,
} from "./cloudnausor/Sections";
import { OverlapPlanner } from "./cloudnausor/OverlapPlanner";
import { TalentGrid } from "./cloudnausor/Explorers";
import { PageVisual, pagesWithVisual } from "./cloudnausor/Visuals";
import { Icon } from "./cloudnausor/Icon";
import { HeroArt, pagesWithArt } from "./cloudnausor/Art";
import { ContactDetails } from "./cloudnausor/ContactDetails";
import { MotionStage } from "@/animations";

export function pageMetadata(company: Company, value: string, slug: string) {
  const locale = resolveLocale(company, value),
    t = getMessages(locale),
    page = company.pages.find((item) => item.slug === slug);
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
  const locale = resolveLocale(company, value),
    t = getMessages(locale),
    page = company.pages.find((item) => item.slug === slug);
  if (!page && !["products", "contact"].includes(slug)) notFound();
  const role = cloudHome.roles.find((item) => item.id === slug),
    talent = slug === "staffing" || !!role,
    legal = isPolicy(slug),
    contact = slug === "contact";
  const title =
      page?.title ??
      (slug === "products" ? "AI tools and business software" : t.contactTitle),
    intro =
      page?.intro ?? (slug === "products" ? t.portfolioIntro : t.contactIntro);
  const interest = talent
    ? "staffing"
    : slug === "careers"
      ? "careers"
      : slug === "partners"
        ? "partners"
        : slug === "products"
          ? "products"
          : "technology";
  const primary = talent
    ? "Discuss your team"
    : slug === "careers"
      ? "Introduce yourself"
      : slug === "partners"
        ? "Explore a partnership"
        : slug === "products"
          ? "Find your starting point"
          : "Discuss your project";
  const Stage = legal ? "div" : MotionStage;
  const visual = pagesWithVisual.includes(slug);
  return (
    <Stage className={`cn-page cn-page-${slug}`}>
      <section className={`cn-page-hero ${legal ? "cn-page-hero-legal" : ""}`}>
        <div className="container">
          <nav className="cn-breadcrumb" aria-label="Breadcrumb">
            <Link href="/en">CloudNausor</Link>
            <span aria-hidden="true">/</span>
            <span>{page?.eyebrow ?? (contact ? "Contact" : "Products")}</span>
          </nav>
          <div
            className={`cn-page-hero-grid ${visual || slug === "about" || pagesWithArt.includes(slug) ? "" : "is-plain"}`}
          >
            <div>
              <h1>{title}</h1>
              <p className="page-intro">{intro}</p>
              {isPolicy(slug) && (
                <p className="policy-updated">
                  {t.updated} {policyUpdated}
                </p>
              )}
              {!contact && !legal && (
                <div className="cn-actions">
                  <Link
                    className="button"
                    href={`/en/contact?interest=${interest}${role ? `&role=${encodeURIComponent(role.name)}` : ""}`}
                  >
                    {primary}
                  </Link>
                  <Link
                    className="text-link"
                    href={
                      talent
                        ? "/en/engagement-models"
                        : slug === "about"
                          ? "/en/technology"
                          : "/en/about"
                    }
                  >
                    {talent
                      ? "Explore engagement models"
                      : slug === "about"
                        ? "See what we build"
                        : "About CloudNausor"}
                  </Link>
                </div>
              )}
            </div>
            {visual && <PageVisual slug={slug} />}
            {slug === "about" && <CompanyList />}
            <HeroArt slug={slug} />
          </div>
        </div>
      </section>
      {["staffing", "hire-remote-teams"].includes(slug) && <OverlapPlanner />}
      {slug === "products" ? (
        <section className="container cn-section">
          <ProductDirectory locale={locale} />
          <div className="cn-product-note">
            <p>{t.contactNote}</p>
          </div>
        </section>
      ) : contact ? (
        <section className="container cn-section cn-contact-grid">
          <aside>
            <h2>What helps us answer well</h2>
            <p>
              Tell us about your project, the expertise you need, or a product
              you want to explore.
            </p>
            <ul className="cn-contact-guidance">
              <li>
                <div>
                  <strong>For a project</strong>
                  <span>Share the goal, systems and scope.</span>
                </div>
              </li>
              <li>
                <div>
                  <strong>For a team</strong>
                  <span>Share the role, stack and collaboration needs.</span>
                </div>
              </li>
            </ul>
            <h2>Reach us directly</h2>
            <ContactDetails />
            <PolicyLink className="text-link" policy="privacy" locale={locale}>
              {t.privacy}
            </PolicyLink>
          </aside>
          <div className="cn-contact-form-panel">
            <ContactSection brand={company.id} locale={locale} />
          </div>
        </section>
      ) : (
        <>
          {slug === "staffing" && (
            <section className="cn-talent cn-section">
              <div className="container">
                <div className="cn-section-heading">
                  <h2>Who you can hire</h2>
                </div>
                <TalentGrid />
                <p className="cn-talent-more">
                  Need remote support roles instead?{" "}
                  <Link className="text-link" href="/en/bpo-customer-support">
                    Explore BPO and customer support
                  </Link>
                </p>
              </div>
            </section>
          )}
          {slug === "engagement-models" && (
            <section className="container cn-section cn-page-feature">
              <h2 className="cn-feature-title">Three ways to work together</h2>
              <EngagementModels />
            </section>
          )}
          <section
            className={`container cn-section cn-editorial ${legal ? "cn-editorial-legal" : ""}`}
          >
            <aside>
              <h2>On this page</h2>
              <nav aria-label="On this page">
                {page!.sections.map((section, index) => (
                  <a key={section.title} href={`#section-${index}`}>
                    {section.title}
                  </a>
                ))}
              </nav>
              {!legal && (
                <div className="cn-page-aside-note">
                  <p>
                    {talent
                      ? "Have a role in mind? Send the stack, the seniority and the hours you need."
                      : "Have something specific in mind? A short brief is enough to begin."}
                  </p>
                  <Link href={`/en/contact?interest=${interest}`}>
                    Start a conversation
                  </Link>
                </div>
              )}
            </aside>
            <div className="cn-editorial-articles">
              {page!.sections.map((section, index) => (
                <article
                  key={section.title}
                  id={`section-${index}`}
                  className="cn-content-section"
                >
                  <div>
                    {legal ? (
                      <>
                        <h2>
                          {index + 1}. {section.title}
                        </h2>
                        <PolicyText section={section} />
                      </>
                    ) : (
                      <>
                        <h2>{section.title}</h2>
                        <p>{section.body}</p>
                        {section.items && (
                          <ul className="cn-checklist">
                            {section.items.map((item) => (
                              <li key={item}>
                                <Icon name="check" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
          {[
            "technology",
            "solutions",
            "ai-development",
            "software-development",
          ].includes(slug) && (
            <section className="cn-related cn-section">
              <div className="container">
                <h2>Related services</h2>
                <div className="cn-related-grid">
                  {[
                    {
                      title: "AI engineering",
                      href: "ai-development",
                    },
                    {
                      title: "Software development",
                      href: "software-development",
                    },
                    {
                      title: "Enterprise technology",
                      href: "technology",
                    },
                    {
                      title: "Dedicated remote teams",
                      href: "hire-remote-teams",
                    },
                    {
                      title: "Engagement models",
                      href: "engagement-models",
                    },
                    {
                      title: "AI product portfolio",
                      href: "products",
                    },
                  ]
                    .filter((item) => item.href !== slug)
                    .map((item) => (
                      <Link key={item.href} href={`/en/${item.href}`}>
                        <span>{item.title}</span>
                      </Link>
                    ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}
      {slug === "about" && <PrinciplesSection />}
      {!contact && !legal && <CallToAction />}
    </Stage>
  );
}
