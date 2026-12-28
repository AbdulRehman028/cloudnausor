import { useId } from "react";

export type SculptureKind =
  "cloud" | "network" | "engineering" | "talent" | "ai";

/** One deterministic illustration from first paint; no canvas, loading swap or animation. */
export function CloudSculpture({
  kind = "cloud",
  className = "",
}: {
  kind?: SculptureKind;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const paint = (name: string) => `url(#${id}-${name})`;
  const cloud =
    "M145 215c-57 0-70-78-19-99 4-79 111-109 151-40 58-26 114 30 91 77 40 37 15 82-31 82H145Z";
  return (
    <div
      className={`cn-sculpture cn-static-sculpture ${className}`}
      data-scene={kind}
      aria-hidden="true"
    >
      <svg
        className="cn-sculpture-art"
        viewBox="0 0 500 380"
        fill="none"
        focusable="false"
      >
        <defs>
          <linearGradient
            id={`${id}-pearl`}
            x1="130"
            y1="70"
            x2="365"
            y2="310"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#fff" />
            <stop offset="1" stopColor="#cce2f0" />
          </linearGradient>
          <linearGradient
            id={`${id}-blue`}
            x1="140"
            y1="80"
            x2="330"
            y2="265"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#73caed" />
            <stop offset=".55" stopColor="#3ea9d7" />
            <stop offset="1" stopColor="#1476a8" />
          </linearGradient>
          <linearGradient
            id={`${id}-edge`}
            x1="110"
            y1="170"
            x2="390"
            y2="330"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#c2dfef" />
            <stop offset="1" stopColor="#6d9dbe" />
          </linearGradient>
          <linearGradient
            id={`${id}-navy`}
            x1="185"
            y1="80"
            x2="295"
            y2="280"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#40658b" />
            <stop offset="1" stopColor="#192643" />
          </linearGradient>
          <radialGradient id={`${id}-shadow`}>
            <stop stopColor="#102542" stopOpacity=".2" />
            <stop offset="1" stopColor="#102542" stopOpacity="0" />
          </radialGradient>
          <filter
            id={`${id}-soft`}
            x="-30%"
            y="-30%"
            width="170%"
            height="180%"
          >
            <feDropShadow
              dx="0"
              dy="10"
              stdDeviation="9"
              floodColor="#112c49"
              floodOpacity=".14"
            />
          </filter>
        </defs>
        <ellipse cx="250" cy="326" rx="212" ry="42" fill={paint("shadow")} />
        {kind === "network" ? (
          <g filter={paint("soft")}>
            <circle
              cx="250"
              cy="183"
              r="112"
              fill={paint("pearl")}
              stroke="#a4cfe5"
            />
            <ellipse
              cx="250"
              cy="183"
              rx="52"
              ry="112"
              stroke="#82b9d7"
              strokeWidth="1.5"
            />
            <ellipse cx="250" cy="183" rx="89" ry="112" stroke="#bad9e9" />
            <ellipse
              cx="250"
              cy="183"
              rx="112"
              ry="38"
              stroke="#82b9d7"
              strokeWidth="1.5"
            />
            <path d="M148 137h204M142 213h216M172 266h156" stroke="#bad9e9" />
            <path
              d="M157 211Q186 8 330 123M157 211Q262 76 346 231"
              stroke="#268fbe"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle
              cx="157"
              cy="211"
              r="9"
              fill={paint("blue")}
              stroke="#fff"
              strokeWidth="4"
            />
            <circle
              cx="330"
              cy="123"
              r="10"
              fill={paint("navy")}
              stroke="#fff"
              strokeWidth="4"
            />
            <circle
              cx="346"
              cy="231"
              r="8"
              fill={paint("blue")}
              stroke="#fff"
              strokeWidth="4"
            />
          </g>
        ) : (
          <>
            <path
              d="m102 261 148-62 148 62v24l-148 64-148-64Z"
              fill={paint("edge")}
            />
            <path
              d="m102 261 148-62 148 62-148 64Z"
              fill={paint("pearl")}
              stroke="#edf8ff"
              strokeWidth="2"
            />
            <path
              d="m123 263 127-52 127 52-127 54Z"
              stroke="#aacfe4"
              strokeOpacity=".5"
            />
            {kind === "cloud" ? (
              <>
                <g transform="translate(13 10)" fill={paint("edge")}>
                  <path d={cloud} />
                </g>
                <g filter={paint("soft")}>
                  <path
                    d={cloud}
                    fill={paint("pearl")}
                    stroke="#fff"
                    strokeWidth="2"
                  />
                  <path
                    d={cloud}
                    transform="translate(38 34) scale(.82 .78)"
                    fill={paint("blue")}
                    stroke="#b1e5fb"
                    strokeWidth="2"
                  />
                </g>
                <path
                  d="m178 278-88 20M314 274l93 21"
                  stroke="#6eb4d6"
                  strokeWidth="2"
                />
                <g transform="translate(34 261)">
                  <path
                    d="m0 39 50-20 50 20v9l-50 21L0 48Z"
                    fill={paint("edge")}
                  />
                  <path d="m0 39 50-20 50 20-50 21Z" fill={paint("pearl")} />
                  <rect
                    x="27"
                    y="-11"
                    width="43"
                    height="49"
                    rx="7"
                    fill={paint("navy")}
                    transform="rotate(-9 48 14)"
                  />
                  <path
                    d="m37 4 20-3M38 12l15-2M40 20l19-3"
                    stroke="#c8e9fa"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </g>
                <g transform="translate(365 263)">
                  <path
                    d="m0 32 44-18 44 18v9L44 60 0 41Z"
                    fill={paint("edge")}
                  />
                  <path d="m0 32 44-18 44 18-44 18Z" fill={paint("pearl")} />
                  <rect
                    x="19"
                    y="3"
                    width="48"
                    height="14"
                    rx="6"
                    fill={paint("edge")}
                  />
                  <rect
                    x="19"
                    y="-6"
                    width="48"
                    height="14"
                    rx="6"
                    fill={paint("blue")}
                  />
                  <rect
                    x="19"
                    y="-15"
                    width="48"
                    height="14"
                    rx="6"
                    fill={paint("pearl")}
                  />
                </g>
              </>
            ) : kind === "talent" ? (
              <g filter={paint("soft")}>
                <path
                  d="m165 251 85-62 85 62"
                  stroke="#62a6cf"
                  strokeWidth="3"
                />
                {[
                  { x: 165, y: 208, primary: false },
                  { x: 250, y: 145, primary: true },
                  { x: 335, y: 208, primary: false },
                ].map(({ x, y, primary }) => (
                  <g key={x}>
                    <ellipse
                      cx={x}
                      cy={y + 57}
                      rx="41"
                      ry="15"
                      fill={paint("edge")}
                    />
                    <ellipse
                      cx={x}
                      cy={y + 51}
                      rx="41"
                      ry="15"
                      fill={paint("pearl")}
                    />
                    <rect
                      x={x - 23}
                      y={y - 6}
                      width="46"
                      height="56"
                      rx="22"
                      fill={paint(primary ? "navy" : "blue")}
                    />
                    <circle
                      cx={x}
                      cy={y - 30}
                      r="20"
                      fill={paint(primary ? "navy" : "blue")}
                    />
                    <path
                      d={`M${x - 10} ${y - 36}q4-7 11-6`}
                      stroke="#fff"
                      strokeOpacity=".45"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </g>
                ))}
              </g>
            ) : (
              <g filter={paint("soft")}>
                {[228, 175, 122].map((y, index) => (
                  <g key={y}>
                    <path
                      d={`M154 ${y}v20l96 42 96-42v-20l-96 42Z`}
                      fill={paint(index === 1 ? "blue" : "edge")}
                    />
                    <path
                      d={`m154 ${y} 96-40 96 40-96 42Z`}
                      fill={paint(index === 1 ? "blue" : "pearl")}
                      stroke="#e4f5ff"
                      strokeWidth="2"
                    />
                    {index !== 1 && (
                      <path
                        d={`m180 ${y} 70-29 70 29-70 30Z`}
                        stroke="#a8cfe5"
                        strokeWidth="1.5"
                      />
                    )}
                  </g>
                ))}
                {kind === "ai" ? (
                  <>
                    <path
                      d="m250 48 30 30-30 31-30-31Z"
                      fill={paint("blue")}
                      stroke="#a9def6"
                      strokeWidth="2"
                    />
                    <path d="m250 48 1 60 29-30Z" fill="#0876a7" />
                    <circle
                      cx="250"
                      cy="78"
                      r="51"
                      stroke="#9ccae2"
                      strokeDasharray="3 7"
                    />
                  </>
                ) : (
                  <>
                    <rect
                      x="216"
                      y="57"
                      width="68"
                      height="49"
                      rx="11"
                      fill={paint("navy")}
                    />
                    <path
                      d="m239 70-9 11 9 11m22-22 9 11-9 11m-8-25-7 32"
                      stroke="#c5ebfa"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </>
                )}
              </g>
            )}
          </>
        )}
      </svg>
    </div>
  );
}
