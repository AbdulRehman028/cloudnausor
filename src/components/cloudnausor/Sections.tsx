import Image from "next/image";
import Link from "next/link";
import {
  cloudHome,
  ecosystem,
  productFeatures,
  productLinks,
  products,
} from "@/content";
import { Icon } from "./Icon";
import { LogoCloud } from "@/animations";
import { OrbitArt, EngineeringArt, ProductArt, TalentArt } from "./Art";

export function SectionHeading({
  label,
  title,
  accent,
  intro,
  children,
  id,
}: {
  label?: string;
  title: string;
  accent?: string;
  intro?: string;
  children?: React.ReactNode;
  id?: string;
}) {
  return (
    <div className="cn-section-heading">
      {label && <p className="eyebrow">{label}</p>}
      <h2 id={id}>
        {title} {accent && <em>{accent}</em>}
      </h2>
      {intro && <p>{intro}</p>}
      {children}
    </div>
  );
}
export function DivisionsSection() {
  return (
    <section className="cn-divisions cn-section">
      <div className="container">
        <SectionHeading {...cloudHome.sections.divisions} />
        <div className="cn-division-grid">
          {cloudHome.divisions.map((division) => (
            <article
              key={division.id}
              className={`cn-division cn-division-${division.id}`}
            >
              {division.id === "engineering" ? (
                <EngineeringArt />
              ) : (
                <TalentArt />
              )}
              <div className="cn-card-copy">
                <h3>
                  {division.title} <em>{division.accent}</em>
                </h3>
                <p>{division.body}</p>
                <Link className="text-link" href={division.href}>
                  {division.cta}
                  <Icon name="arrow" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function PlatformsSection() {
  return (
    <section className="cn-platforms cn-section">
      <div className="container cn-split">
        <SectionHeading {...cloudHome.sections.platforms}>
          <Link className="text-link" href="/en/technology">
            Discuss your systems
            <Icon name="arrow" />
          </Link>
        </SectionHeading>
        <ul className="cn-platform-grid">
          {cloudHome.platforms.map((platform) => (
            <li key={platform.id} className={`is-${platform.id}`}>
              <Image
                src={`/images/platforms/${platform.id}.png`}
                alt={platform.name}
                width={120}
                height={60}
              />
              <span>{platform.caption}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
export function EngagementModels() {
  return (
    <div className="cn-models">
      {cloudHome.models.map((model) => (
        <article className={`cn-model cn-model-${model.id}`} key={model.id}>
          <span className="cn-tile">
            <Icon name={model.icon} />
          </span>
          <p className="cn-model-lead">{model.lead}</p>
          <h3>{model.title}</h3>
          <p>{model.body}</p>
          <ul className="cn-checklist" aria-label="Agreed before work starts">
            {model.agree.map((item) => (
              <li key={item}>
                <Icon name="check" />
                {item}
              </li>
            ))}
          </ul>
          <Link
            className="text-link"
            href={`/en/contact?interest=${model.interest}&role=${encodeURIComponent(model.title.toLowerCase())}`}
          >
            {model.cta}
            <Icon name="arrow" />
          </Link>
        </article>
      ))}
    </div>
  );
}
export function ProductsSection() {
  return (
    <section className="cn-products cn-section">
      <div className="container">
        <SectionHeading {...cloudHome.sections.products} />
        <div className="cn-product-grid">
          {productFeatures.map((feature) => {
            const product = products.find(
              (item) => item.name === feature.name,
            )!;
            const website = productLinks[feature.name];
            return (
              <article
                className={`cn-product cn-product-${feature.id}`}
                key={feature.name}
              >
                <ProductArt name={feature.name} />
                <div className="cn-card-copy">
                  <p className="eyebrow">{product.category}</p>
                  <h3>{feature.name}</h3>
                  <p>{feature.label}</p>
                  {website ? (
                    <a
                      className="text-link"
                      href={website}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit {feature.name}
                      <span className="sr-only"> (opens in a new tab)</span>
                      <Icon name="arrow" />
                    </a>
                  ) : (
                    <Link
                      className="text-link"
                      href={`/en/contact?interest=products&product=${encodeURIComponent(feature.name)}`}
                    >
                      Discuss {feature.name}
                      <Icon name="arrow" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        <div className="cn-section-foot">
          <p>
            Also in the ecosystem: BestKaam, an independent job marketplace for
            India. CRM and ERP software are in development.
          </p>
          <Link className="text-link" href="/en/products">
            View all products
            <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
export function PrinciplesSection() {
  return (
    <section className="cn-principles cn-section">
      <div className="container">
        <SectionHeading {...cloudHome.sections.principles} />
        <div className="cn-principle-list">
          {cloudHome.principles.map((item) => (
            <div key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function IndustriesSection() {
  return (
    <section
      className="cn-industries cn-section"
      aria-labelledby="industries-heading"
    >
      <div className="container">
        <SectionHeading
          id="industries-heading"
          {...cloudHome.sections.industries}
        />
        <ul className="cn-industry-list">
          {cloudHome.industries.map((item, index) => (
            <li key={item.title}>
              <Link
                href={`/en/industries#section-${index}`}
                aria-labelledby={`industry-title-${index}`}
              >
                <span className="cn-tile">
                  <Icon name={item.icon} />
                </span>
                <h3 id={`industry-title-${index}`}>{item.title}</h3>
                <p>{item.body}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
export function ProcessSection() {
  return (
    <section className="cn-process cn-section">
      <div className="container">
        <SectionHeading {...cloudHome.sections.process} />
        <ol className="cn-process-grid">
          {cloudHome.process.map((step) => (
            <li key={step.title}>
              <span className="cn-tile">
                <Icon name={step.icon} />
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
export function AboutSection() {
  const data = cloudHome.about;
  return (
    <section className="cn-about cn-section">
      <div className="container cn-split">
        <div className="cn-section-heading">
          <h2>{data.title}</h2>
          <p>{data.body}</p>
          <Link className="text-link" href="/en/about">
            About CloudNausor
          </Link>
        </div>
        <CompanyList />
      </div>
    </section>
  );
}
export function CompanyList() {
  return (
    <ul className="cn-company-list">
      {[...ecosystem].reverse().map((item) => (
        <li key={item.id}>
          <span>{item.country.split(" · ")[0]}</span>
          {item.id === "cloudnausor" ? (
            <strong>{item.name}</strong>
          ) : (
            <a href={item.domain}>{item.name}</a>
          )}
        </li>
      ))}
    </ul>
  );
}
export function FaqSection() {
  return (
    <section className="cn-faq cn-section">
      <div className="container cn-split">
        <SectionHeading {...cloudHome.sections.faq}>
          <Link className="text-link" href="/en/contact">
            Ask something else
            <Icon name="arrow" />
          </Link>
        </SectionHeading>
        <div className="cn-faq-list">
          {cloudHome.faq.map((item) => (
            <details key={item.question}>
              <summary>
                {item.question}
                <span aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function CallToAction() {
  const data = cloudHome.cta;
  return (
    <section className="cn-cta">
      <div className="container cn-cta-grid">
        <div>
          <h2>
            {data.title} <em>{data.accent}</em>
          </h2>
          <p>{data.body}</p>
          <div className="cn-actions">
            <Link
              className="button button-sky"
              href="/en/contact?interest=technology"
            >
              Discuss a project
            </Link>
            <Link
              className="button button-ghost"
              href="/en/contact?interest=staffing"
            >
              Hire remote talent
            </Link>
          </div>
        </div>
        <OrbitArt>
          <LogoCloud />
        </OrbitArt>
      </div>
    </section>
  );
}
