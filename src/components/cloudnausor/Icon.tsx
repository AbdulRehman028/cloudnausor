export type IconName =
  | "arrow"
  | "spark"
  | "code"
  | "cloud"
  | "people"
  | "person"
  | "layers"
  | "link"
  | "check"
  | "voice"
  | "mail"
  | "phone"
  | "pin"
  | "database"
  | "briefcase"
  | "compass"
  | "globe"
  | "pause"
  | "play"
  | "shield";
const paths: Record<IconName, string> = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  spark:
    "m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3L12 3Zm7 0v4m-2-2h4",
  code: "m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16",
  cloud: "M6.5 18a4.5 4.5 0 1 1 .4-9A6 6 0 0 1 18.6 8 5 5 0 0 1 18 18H6.5Z",
  people:
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.87M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm7-7.87a4 4 0 0 1 0 7.75",
  person: "M19 21v-2a7 7 0 0 0-14 0v2m7-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
  layers: "m12 3 10 6-10 6L2 9l10-6ZM2 13l10 6 10-6M2 17l10 6 10-6",
  link: "m9 15 6-6m-5-3 2-2a5 5 0 0 1 7 7l-2 2m-3 5-2 2a5 5 0 0 1-7-7l2-2",
  check: "m5 12 4 4L19 6",
  voice: "M3 10v4m4-7v10m5-14v18m5-14v10m4-7v4",
  phone:
    "M21 16.500v3a2 2 0 0 1-2.200 2A18 18 0 0 1 2.500 5.200 2 2 0 0 1 4.500 3h3a1.500 1.500 0 0 1 1.500 1.300l.6 3a1.500 1.500 0 0 1-.4 1.400L7.800 10a14 14 0 0 0 6.200 6.200l1.300-1.400a1.500 1.500 0 0 1 1.400-.4l3 .6a1.500 1.500 0 0 1 1.300 1.500Z",
  pin: "M12 22s7.500-6.500 7.500-12a7.500 7.500 0 0 0-15 0c0 5.500 7.500 12 7.500 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  mail: "M3 5h18v14H3V5Zm0 1 9 7 9-7",
  database:
    "M20 5c0 2-3.6 3-8 3S4 7 4 5s3.6-3 8-3 8 1 8 3Zm0 0v14c0 2-3.6 3-8 3s-8-1-8-3V5m0 7c0 2 3.6 3 8 3s8-1 8-3",
  briefcase: "M3 7h18v14H3V7Zm5 0V3h8v4M3 12c6 3 12 3 18 0m-9 1v3",
  compass: "m16 8-3 5-5 3 3-5 5-3Zm6 4a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z",
  globe:
    "M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0ZM2 12h20M12 2a18 18 0 0 1 0 20 18 18 0 0 1 0-20Z",
  pause: "M8 5v14m8-14v14",
  play: "m8 4 12 8-12 8V4Z",
  shield: "m12 2 9 4v6c0 6-9 10-9 10S3 18 3 12V6l9-4Zm-5 10 3 3 7-7",
};
export function Icon({
  name,
  className = "",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
