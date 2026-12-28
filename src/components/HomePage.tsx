import Image from "next/image";
import Link from "next/link";
import { cloudHome, type Company } from "@/content";
import { metadata } from "@/lib";
import { resolveLocale } from "./SiteLayout";
import { LogoCloud, MotionStage } from "@/animations";
import { Icon } from "./cloudnausor/Icon";
import { ServiceExplorer, TalentGrid } from "./cloudnausor/Explorers";
import {
  DivisionsSection,
  PlatformsSection,
  ProductsSection,
  IndustriesSection,
  EngagementModels,
  ProcessSection,
  FaqSection,
  CallToAction,
  SectionHeading,
} from "./cloudnausor/Sections";
export { CallToAction } from "./cloudnausor/Sections";
export function homeMetadata(company: Company, value: string) {
  const locale = resolveLocale(company, value);
  return metadata(
    company,
    locale,
    `${company.headline} ${company.emphasis}`,
    company.description,
  );
}
export function HomePage({
  company,
  locale,
}: {
  company: Company;
  locale: string;
}) {
  resolveLocale(company, locale);
  return (
    <MotionStage>
      <section className="cn-hero">
        <div className="container cn-hero-grid">
          <div className="cn-hero-copy">
            <p className="eyebrow">{cloudHome.eyebrow}</p>
            <h1>
              {company.headline} <em>{company.emphasis}</em>
            </h1>
            <p className="cn-hero-intro">{cloudHome.intro}</p>
            <div className="cn-actions">
              <Link
                className="button button-sky"
                href="/en/contact?interest=technology"
              >
                Discuss a project
              </Link>
              <Link className="button button-ghost" href="/en/staffing">
                Hire a team
              </Link>
            </div>
          </div>
          <div className="cn-hero-stage" aria-hidden="true">
            <svg className="cn-hero-lines" viewBox="0 0 640 560">
              {[
                "M104 122C200 122 214 220 300 260",
                "M536 122C452 122 430 210 340 260",
                "M84 330C160 330 200 300 300 290",
                "M560 330C480 330 440 300 340 290",
                "M320 490V330",
              ].map((d) => (
                <g key={d}>
                  <path d={d} />
                  <path d={d} className="is-signal" pathLength="100" />
                </g>
              ))}
            </svg>
            <LogoCloud priority />
            {cloudHome.platforms.slice(0, 5).map((platform) => (
              <span
                key={platform.id}
                className={`hero-tile hero-tile-${platform.id}`}
              >
                <Image
                  src={`/images/platforms/${platform.id}.png`}
                  alt=""
                  width={110}
                  height={56}
                  priority
                />
              </span>
            ))}
          </div>
        </div>
        <nav className="container cn-strip" aria-label="What we do">
          {cloudHome.strip.map((item) => (
            <Link key={item.href} href={item.href}>
              <Icon name={item.icon} />
              {item.label}
            </Link>
          ))}
        </nav>
      </section>
      <DivisionsSection />
      <PlatformsSection />
      <section className="cn-services cn-section" id="engineering">
        <div className="container">
          <SectionHeading {...cloudHome.sections.services} />
          <ServiceExplorer />
        </div>
      </section>
      <section className="cn-talent cn-section" id="remote-talent">
        <div className="container">
          <SectionHeading {...cloudHome.sections.talent} />
          <TalentGrid />
          <div className="cn-actions cn-talent-foot">
            <Link className="button button-sky" href="/en/staffing">
              How offshore staffing works
            </Link>
          </div>
        </div>
      </section>
      <ProductsSection />
      <section className="cn-engagement cn-section">
        <div className="container">
          <SectionHeading {...cloudHome.sections.models} />
          <EngagementModels />
        </div>
      </section>
      <IndustriesSection />
      <ProcessSection />
      <FaqSection />
      <CallToAction />
    </MotionStage>
  );
}
