import Image from "next/image";
import { cloudHome, company } from "@/content";
import { Bust } from "./Bust";
import { Icon, type IconName } from "./Icon";

/** Decorative scenes. They illustrate ideas, not real customers, people or results. */
function Wave({ bars }: { bars: number[] }) {
  return (
    <span className="wave">
      {bars.map((height, index) => (
        <i
          key={index}
          style={{ height: `${height}%`, animationDelay: `${index * -0.17}s` }}
        />
      ))}
    </span>
  );
}

export function EngineeringArt() {
  return (
    <div className="art art-build" aria-hidden="true">
      <div className="win win-code">
        <span className="win-dots">
          <i />
          <i />
          <i />
        </span>
        <code>
          <b>export</b> async function <u>routeEnquiry</u>(call) {"{\n"}
          {"  "}
          <b>const</b> intent = <b>await</b> understand(call);{"\n"}
          {"  "}
          <b>if</b> (intent.needsPerson){"\n"}
          {"    "}
          <b>return</b> handOver(call);{"\n"}
          {"  "}
          <b>return</b> book(intent.slot);{"\n}"}
        </code>
      </div>
      <div className="win win-app">
        <strong>Enquiries</strong>
        <div className="win-chart">
          {[38, 56, 46, 72, 60, 88, 78].map((height, index) => (
            <i key={index} style={{ height: `${height}%` }} />
          ))}
        </div>
        <span className="win-line" />
        <span className="win-line is-short" />
      </div>
      <span className="float-chip chip-review">
        <Icon name="check" /> Milestone accepted
      </span>
    </div>
  );
}
export function TalentArt() {
  return (
    <div className="art art-team" aria-hidden="true">
      <svg className="art-lines" viewBox="0 0 520 320">
        <path d="M130 86C190 86 200 160 260 160M390 86C330 86 320 160 260 160M130 236C190 236 200 160 260 160M390 236C330 236 320 160 260 160" />
      </svg>
      <span className="team-core">
        <Icon name="people" />
        Your team
      </span>
      {(
        [
          ["sky", "AI engineer"],
          ["lilac", "Java developer"],
          ["mint", "Salesforce developer"],
          ["peach", "Azure developer"],
        ] as const
      ).map(([tone, label], index) => (
        <span className={`person person-${index + 1}`} key={label}>
          <Bust tone={tone} />
          {label}
        </span>
      ))}
    </div>
  );
}

export function ProductArt({ name }: { name: string }) {
  if (name === "Easy Interviewer")
    return (
      <div className="art art-interview" aria-hidden="true">
        <div className="interview-seat">
          <Bust tone="lilac" />
          <span>Candidate</span>
        </div>
        <div className="orb">
          <Wave bars={[30, 55, 85, 50, 95, 60, 80, 40, 28]} />
        </div>
        <div className="note note-question">
          <Icon name="spark" />
          <span>Tell me about a decision you made with your team.</span>
        </div>
        <span className="float-chip chip-human">
          <Icon name="check" /> You decide
        </span>
      </div>
    );
  if (name === "Checkmaily")
    return (
      <div className="art art-mail" aria-hidden="true">
        <div className="mail-coin">
          <Icon name="mail" />
        </div>
        <div className="note note-mail">
          <span>hello@example.com</span>
          <em>
            <Icon name="check" /> Format
          </em>
          <em>
            <Icon name="check" /> Mail server
          </em>
        </div>
      </div>
    );
  if (name === "AI Receptionist")
    return (
      <div className="art art-voice" aria-hidden="true">
        <div className="rings">
          <Wave bars={[35, 70, 100, 60, 85, 40]} />
        </div>
        <span className="note say say-in">Can I book for Tuesday?</span>
        <span className="note say say-out">Yes, 11:00 is open.</span>
      </div>
    );
  return (
    <div className="art art-sales" aria-hidden="true">
      {(
        [
          ["voice", "Conversation", "Needs a simpler tool"],
          ["spark", "Qualified", "Decision next quarter"],
          ["people", "Follow-up", "Pricing call with your team"],
        ] as [IconName, string, string][]
      ).map(([icon, title, text]) => (
        <div className="note step" key={title}>
          <span>
            <Icon name={icon} />
          </span>
          <strong>{title}</strong>
          <small>{text}</small>
        </div>
      ))}
    </div>
  );
}

/* ---------- Inner-page heroes ---------- */
function NotesArt() {
  const notes = company.pages.find((page) => page.slug === "resources")!;
  return (
    <div className="art art-hero art-notes" aria-hidden="true">
      <span className="leaf leaf-3">
        <strong>{notes.sections[3].title}</strong>
      </span>
      <span className="leaf leaf-2">
        <strong>{notes.sections[2].title}</strong>
      </span>
      <span className="leaf leaf-1">
        <strong>{notes.sections[0].title}</strong>
        {cloudHome.fieldNote.map((item) => (
          <em key={item}>
            <Icon name="check" /> {item}
          </em>
        ))}
      </span>
      <span className="gem gem-sun">
        <Icon name="compass" />
      </span>
    </div>
  );
}
function EngagementArt() {
  const crew = [["sky"], ["lilac", "mint"], ["peach", "sky", "lilac"]] as const;
  return (
    <div className="art art-hero art-tiers" aria-hidden="true">
      {cloudHome.models.map((model, index) => (
        <span className={`tier tier-${index + 1}`} key={model.id}>
          <span className="tier-crew">
            {crew[index].map((tone) => (
              <Bust tone={tone} key={tone} />
            ))}
          </span>
          <span className="tier-block">
            <Icon name={model.icon} />
            {model.title}
          </span>
        </span>
      ))}
    </div>
  );
}
function ContactArt() {
  return (
    <div className="art art-hero art-contact" aria-hidden="true">
      <span className="gem gem-mail">
        <Icon name="mail" />
      </span>
      {(
        [
          ["code", "A project"],
          ["people", "A team"],
          ["spark", "A product"],
        ] as const
      ).map(([icon, label], index) => (
        <span className={`tag tag-${index + 1}`} key={label}>
          <Icon name={icon} /> {label}
        </span>
      ))}
    </div>
  );
}
function CareersArt() {
  return (
    <div className="art art-hero art-careers" aria-hidden="true">
      <span className="badge-card">
        <span className="badge-slot" />
        <Bust tone="mint" />
        <strong>You</strong>
        <span className="win-line" />
        <span className="win-line is-short" />
      </span>
      {(
        [
          ["code", "Engineering"],
          ["spark", "AI"],
          ["cloud", "Cloud"],
        ] as const
      ).map(([icon, label], index) => (
        <span className={`tag tag-${index + 1}`} key={label}>
          <Icon name={icon} /> {label}
        </span>
      ))}
    </div>
  );
}
function PartnersArt() {
  return (
    <div className="art art-hero art-partners" aria-hidden="true">
      <span className="gem gem-you">
        <Icon name="briefcase" />
        Your company
      </span>
      <span className="gem gem-us">
        <Image
          src="/images/cloudnausor-mark.svg"
          alt=""
          width={84}
          height={84}
          unoptimized
        />
        CloudNausor
      </span>
      <span className="partner-link">
        <Icon name="link" />
      </span>
    </div>
  );
}
function IndustriesArt() {
  return (
    <div className="art art-hero art-industries" aria-hidden="true">
      {cloudHome.industries.map((item, index) => (
        <span className={`sector sector-${index + 1}`} key={item.title}>
          <span className="gem">
            <Icon name={item.icon} />
          </span>
          {item.title}
        </span>
      ))}
    </div>
  );
}
const heroArt: Record<string, () => React.JSX.Element> = {
  staffing: TalentArt,
  resources: NotesArt,
  "engagement-models": EngagementArt,
  contact: ContactArt,
  careers: CareersArt,
  partners: PartnersArt,
  industries: IndustriesArt,
};
/** The scene beside an inner page's heading, or nothing when it has none. */
export function HeroArt({ slug }: { slug: string }) {
  const Scene = heroArt[slug];
  return Scene ? <Scene /> : null;
}
export const pagesWithArt = Object.keys(heroArt);

/** People circling the logo's cloud: in front of it, then behind. */
export function OrbitArt({ children }: { children: React.ReactNode }) {
  return (
    <div className="orbit" aria-hidden="true">
      <svg className="orbit-path is-back" viewBox="0 0 640 480">
        <path d="M30 262A290 104 0 0 1 610 262" />
      </svg>
      <div className="orbit-cloud">{children}</div>
      <svg className="orbit-path is-front" viewBox="0 0 640 480">
        <path d="M30 262A290 104 0 0 0 610 262" />
      </svg>
      {(["lilac", "mint", "peach", "sky"] as const).map((tone, index) => (
        <span className={`orbiter orbiter-${index + 1}`} key={tone}>
          <Bust tone={tone} />
        </span>
      ))}
      <span className="orbit-idea">
        <Icon name="spark" /> {cloudHome.cta.idea}
      </span>
    </div>
  );
}
