import { cloudHome, examples } from "@/content";

function Sheet({
  title,
  context,
  footer,
  children,
}: {
  title: string;
  context?: string;
  footer?: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="sheet">
      <figcaption>
        <span>
          <strong>{title}</strong>
          {context && <span>{context}</span>}
        </span>
        <span className="sheet-tag">Example</span>
      </figcaption>
      {children}
      {footer && <p className="sheet-foot">{footer}</p>}
    </figure>
  );
}
const tone = (state: string) =>
  ["Pass", "Accepted", "Answered", "Valid"].includes(state)
    ? "done"
    : state === "Next"
      ? "idle"
      : "open";
function State({ children }: { children: string }) {
  return <span className={`state state-${tone(children)}`}>{children}</span>;
}

export function EvaluationSheet() {
  const data = examples.evaluation;
  return (
    <Sheet {...data}>
      <table className="sheet-table">
        <thead>
          <tr>
            {data.columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map(([question, expected, result]) => (
            <tr key={question}>
              <td>{question}</td>
              <td>{expected}</td>
              <td>
                <State>{result}</State>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Sheet>
  );
}
export function ReleaseSheet() {
  const data = examples.release;
  return (
    <Sheet {...data}>
      <ul className="sheet-plan">
        {data.rows.map((row) => (
          <li key={row.name}>
            <span>{row.name}</span>
            <span className="sheet-track" aria-hidden="true">
              <i
                className={`is-${tone(row.state)}`}
                style={{
                  left: `${(row.start / 12) * 100}%`,
                  width: `${(row.span / 12) * 100}%`,
                }}
              />
            </span>
            <State>{row.state}</State>
          </li>
        ))}
      </ul>
    </Sheet>
  );
}
export function DataFlowSheet() {
  const data = examples.dataFlow;
  return (
    <Sheet {...data}>
      <ul className="sheet-flow">
        {data.rows.map((row) => (
          <li key={row.from}>
            <b>{row.from}</b>
            <span className="sheet-arrow">
              <span>{row.data}</span>
              <span className="sr-only"> goes to </span>
            </span>
            <b>{row.to}</b>
            <small>Owner: {row.owner}</small>
          </li>
        ))}
      </ul>
    </Sheet>
  );
}
export function CallSheet({ short = false }: { short?: boolean }) {
  const { lines, ...data } = examples.call;
  return (
    <Sheet
      {...data}
      context={short ? undefined : data.context}
      footer={short ? undefined : data.footer}
    >
      <dl className="sheet-call">
        {lines.slice(0, short ? 2 : undefined).map((line) => (
          <div key={line.text} className={line.who === "Caller" ? "" : "is-us"}>
            <dt>{line.who}</dt>
            <dd>{line.text}</dd>
          </div>
        ))}
      </dl>
    </Sheet>
  );
}
export function RoleSheet({
  role,
}: {
  role: (typeof cloudHome.roles)[number];
}) {
  return (
    <Sheet title="Role brief" context={role.name}>
      <dl className="sheet-brief">
        <div>
          <dt>Skills</dt>
          <dd>{role.skills.join(", ")}</dd>
        </div>
        <div>
          <dt>Working together</dt>
          <dd>{role.collaboration}</dd>
        </div>
        <div>
          <dt>Confirmed individually</dt>
          <dd>Availability, start date, working hours and commercial terms</dd>
        </div>
      </dl>
    </Sheet>
  );
}
function PairsSheet({
  data,
  states = false,
  context = false,
}: {
  data: {
    title: string;
    context?: string;
    rows: readonly (readonly [string, string])[];
    footer?: string;
  };
  states?: boolean;
  context?: boolean;
}) {
  return (
    <Sheet
      title={data.title}
      context={context ? data.context : undefined}
      footer={data.footer}
    >
      <dl className={`sheet-pairs ${states ? "has-states" : ""}`}>
        {data.rows.map(([key, value]) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{states ? <State>{value}</State> : value}</dd>
          </div>
        ))}
      </dl>
    </Sheet>
  );
}

export function ServiceVisual({ kind }: { kind: string }) {
  if (kind === "ai") return <EvaluationSheet />;
  if (kind === "software") return <ReleaseSheet />;
  return <DataFlowSheet />;
}
export function ProductVisual({ name }: { name: string }) {
  if (name === "Easy Interviewer")
    return <PairsSheet data={examples.interview} states />;
  if (name === "Checkmaily") return <PairsSheet data={examples.email} states />;
  if (name === "AI Sales Calling") return <PairsSheet data={examples.sales} />;
  return <CallSheet short />;
}

/** The document that best explains a page, or nothing when no example would help. */
export function PageVisual({ slug }: { slug: string }) {
  const role = cloudHome.roles.find((item) => item.id === slug);
  if (role) return <RoleSheet role={role} />;
  switch (slug) {
    case "ai-development":
    case "solutions":
      return <EvaluationSheet />;
    case "software-development":
      return <ReleaseSheet />;
    case "technology":
      return <DataFlowSheet />;
    case "bpo-customer-support":
      return <CallSheet />;
    case "products":
      return <PairsSheet data={examples.interview} context states />;
    default:
      return null;
  }
}
export const pagesWithVisual = [
  "ai-development",
  "solutions",
  "software-development",
  "technology",
  "bpo-customer-support",
  "products",
  ...cloudHome.roles.map((role) => role.id as string),
];
