import { contactDetails, type PageContent } from "@/content";

/** The text under one policy heading, shared by the page and the popup. */
export function PolicyText({
  section,
}: {
  section: PageContent["sections"][number];
}) {
  return (
    <div className="policy-text">
      <p>{section.body}</p>
      {section.items && (
        <ul>
          {section.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {section.after && <p>{section.after}</p>}
      {section.contact && (
        <p>
          <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
        </p>
      )}
    </div>
  );
}
