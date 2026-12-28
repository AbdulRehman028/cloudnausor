"use client";
import { useState } from "react";
import Link from "next/link";
import { cloudHome } from "@/content";
import { Icon } from "./Icon";
import { ServiceVisual } from "./Visuals";

function moveTab(
  event: React.KeyboardEvent<HTMLButtonElement>,
  index: number,
  count: number,
  select: (index: number) => void,
) {
  const next =
    event.key === "ArrowRight" || event.key === "ArrowDown"
      ? (index + 1) % count
      : event.key === "ArrowLeft" || event.key === "ArrowUp"
        ? (index + count - 1) % count
        : event.key === "Home"
          ? 0
          : event.key === "End"
            ? count - 1
            : -1;
  if (next < 0) return;
  event.preventDefault();
  select(next);
  event.currentTarget.parentElement
    ?.querySelectorAll<HTMLButtonElement>("button")
    [next]?.focus();
}
export function ServiceExplorer({ initialId = "ai" }: { initialId?: string }) {
  const [active, setActive] = useState(
    Math.max(
      0,
      cloudHome.services.findIndex((item) => item.id === initialId),
    ),
  );
  const service = cloudHome.services[active];
  return (
    <div className="cn-service-explorer">
      <div
        className="cn-service-tabs"
        role="tablist"
        aria-label="Technology services"
      >
        {cloudHome.services.map((item, index) => (
          <button
            key={item.id}
            id={`service-tab-${item.id}`}
            role="tab"
            aria-selected={index === active}
            aria-controls="service-panel"
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) =>
              moveTab(event, index, cloudHome.services.length, setActive)
            }
          >
            <Icon name={item.icon} />
            {item.label}
          </button>
        ))}
      </div>
      <div
        className="cn-service-panel"
        id="service-panel"
        role="tabpanel"
        aria-labelledby={`service-tab-${service.id}`}
        tabIndex={0}
      >
        <div className="cn-service-stage">
          <ServiceVisual kind={service.id} />
        </div>
        <div className="cn-service-copy">
          <h3>{service.title}</h3>
          <p>{service.body}</p>
          <ul className="cn-checklist">
            {service.features.map((feature) => (
              <li key={feature}>
                <Icon name="check" />
                {feature}
              </li>
            ))}
          </ul>
          <Link className="text-link" href={`/en/${service.href}`}>
            {service.cta} <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </div>
  );
}
export function TalentGrid() {
  return (
    <ul className="cn-roles">
      {cloudHome.roles.map((role) => (
        <li key={role.id}>
          <span className="cn-tile">
            <Icon name={role.icon} />
          </span>
          <h3>
            <Link href={`/en/${role.id}`}>{role.name}</Link>
          </h3>
          <p>{role.skills.join(" · ")}</p>
          <Icon name="arrow" className="cn-roles-arrow" />
        </li>
      ))}
    </ul>
  );
}
