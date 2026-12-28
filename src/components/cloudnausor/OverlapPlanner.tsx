"use client";
import Link from "next/link";
import { useId, useState, useSyncExternalStore } from "react";
import { cloudHome } from "@/content";
import {
  DAY_LENGTH,
  clientDayInIndia,
  formatDuration,
  formatHour,
  sharedSpan,
  toLocal,
  zoneOffset,
  type Span,
} from "@/lib/working-day";
import { Bust } from "./Bust";

const { planner } = cloudHome;
const subscribe = () => () => {};
const useHydrated = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

const CENTRE = 280;
const ARC_WIDTH = 34;
/** A working day drawn on the 24-hour dial, noon in India at the top. */
function Arc({
  radius,
  span,
  className,
  width = ARC_WIDTH,
  round = true,
}: {
  radius: number;
  span: Span;
  className: string;
  width?: number;
  round?: boolean;
}) {
  // Round caps add half a stroke at each end, so the line itself is shorter.
  const cap = round ? (width / 2 / (2 * Math.PI * radius)) * 24 : 0;
  const length = Math.max(0.02, span.length - cap * 2);
  const from = span.start + (span.length - length) / 2;
  return (
    <circle
      className={`dial-arc ${className}`}
      cx={CENTRE}
      cy={CENTRE}
      r={radius}
      pathLength={24}
      strokeWidth={width}
      strokeLinecap={round ? "round" : "butt"}
      style={{
        strokeDasharray: `${length.toFixed(3)} 24`,
        transform: `rotate(${((from - 12) * 15 - 90).toFixed(2)}deg)`,
      }}
    />
  );
}
function Dial({
  team,
  client,
  shared,
}: {
  team: Span;
  client: Span;
  shared: Span | null;
}) {
  return (
    <svg className="dial-face" viewBox="0 0 560 560">
      <defs>
        <linearGradient id="dial-client" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#c9bbff" />
          <stop offset="1" stopColor="#7a5ce0" />
        </linearGradient>
        <linearGradient id="dial-team" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#a5e4ff" />
          <stop offset="1" stopColor="#2797dc" />
        </linearGradient>
        <linearGradient id="dial-shared" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffd98c" />
          <stop offset="1" stopColor="#ff9f1f" />
        </linearGradient>
      </defs>
      {Array.from({ length: 24 }, (_, hour) =>
        hour % 3 ? (
          <circle
            key={hour}
            className="dial-dot"
            cx={CENTRE}
            cy={CENTRE - 246}
            r="2"
            transform={`rotate(${(hour - 12) * 15} ${CENTRE} ${CENTRE})`}
          />
        ) : (
          <text
            key={hour}
            className="dial-hour"
            x={(CENTRE + 246 * Math.sin(((hour - 12) * Math.PI) / 12)).toFixed(
              1,
            )}
            y={(
              CENTRE -
              246 * Math.cos(((hour - 12) * Math.PI) / 12) +
              5
            ).toFixed(1)}
          >
            {hour}
          </text>
        ),
      )}
      <circle className="dial-track" cx={CENTRE} cy={CENTRE} r="206" />
      <circle className="dial-track" cx={CENTRE} cy={CENTRE} r="160" />
      {shared && (
        <Arc
          radius={172}
          width={104}
          round={false}
          span={shared}
          className="is-glow"
        />
      )}
      <Arc radius={206} span={client} className="is-client" />
      <Arc radius={160} span={team} className="is-team" />
      {shared && (
        <>
          <Arc radius={206} span={shared} className="is-shared" />
          <Arc radius={160} span={shared} className="is-shared" />
        </>
      )}
    </svg>
  );
}

export function OverlapPlanner() {
  const id = useId();
  const hydrated = useHydrated();
  const [cityId, setCityId] = useState<string>(planner.cities[0].id);
  const [start, setStart] = useState(11);
  const city = planner.cities.find((item) => item.id === cityId)!;
  const offset = hydrated ? zoneOffset(city.zone, new Date()) : city.offset;
  const team = { start, length: DAY_LENGTH };
  const client = clientDayInIndia(offset);
  const shared = sharedSpan(team, client);
  const range = (from: number, length: number) =>
    `${formatHour(from)} to ${formatHour(from + length)}`;
  const enquiry = `a dedicated team in India${shared ? ` sharing ${formatDuration(shared.length)} of the working day with ${city.name}` : ` for ${city.name}`}`;
  return (
    <section className="day" aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="day-card">
          <div className="day-head">
            <p className="eyebrow">{planner.label}</p>
            <h2 id={`${id}-title`}>
              {planner.title} <em>{planner.accent}</em>
            </h2>
            <fieldset className="day-cities">
              <legend>{planner.cityLabel}</legend>
              <div>
                {planner.cities.map((item) => (
                  <label key={item.id}>
                    <input
                      type="radio"
                      name={`${id}-city`}
                      value={item.id}
                      checked={item.id === cityId}
                      onChange={() => setCityId(item.id)}
                    />
                    <span>{item.name}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <div className="day-dial" aria-hidden="true">
            <Dial team={team} client={client} shared={shared} />
            <div className="dial-core">
              <strong>
                {shared ? formatDuration(shared.length) : "No overlap"}
              </strong>
              <span>
                {shared ? "together each working day" : "at this start time"}
              </span>
            </div>
            <span className="dial-tag is-client">
              <Bust tone="lilac" />
              <span>
                <strong>{city.name}</strong>
                {`${formatHour(9)} – ${formatHour(9 + DAY_LENGTH)}`}
              </span>
            </span>
            <span className="dial-tag is-team">
              <Bust tone="sky" />
              <span>
                <strong>India</strong>
                {`${formatHour(start)} – ${formatHour(start + DAY_LENGTH)}`}
              </span>
            </span>
          </div>
          <div className="day-foot">
            <div className="day-start">
              <label htmlFor={`${id}-start`}>{planner.teamLabel}</label>
              <output htmlFor={`${id}-start`}>{formatHour(start)}</output>
              <input
                id={`${id}-start`}
                type="range"
                min={8}
                max={14}
                step={0.5}
                value={start}
                style={
                  {
                    "--fill": `${((start - 8) / 6) * 100}%`,
                  } as React.CSSProperties
                }
                aria-valuetext={`${formatHour(start)} India time`}
                onChange={(event) => setStart(Number(event.target.value))}
              />
            </div>
            <p className="day-result" aria-live="polite">
              {shared
                ? `${city.name} and India share ${formatDuration(shared.length)}: ${range(toLocal(shared.start, offset), shared.length)} in ${city.name}, ${range(shared.start, shared.length)} in India.`
                : planner.none}
            </p>
            <Link
              className="button"
              href={`/en/contact?interest=staffing&role=${encodeURIComponent(enquiry)}`}
            >
              Discuss these hours
            </Link>
            <p className="day-note">{planner.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
