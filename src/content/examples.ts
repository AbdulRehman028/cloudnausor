/** Illustrative working documents. Always presented with a visible "Example" label. */
export const examples = {
  evaluation: {
    title: "Evaluation set",
    context: "Candidate support assistant",
    columns: ["Someone asks", "It should", "Result"],
    rows: [
      ["Can I move my interview?", "Offer open slots", "Pass"],
      ["Was I rejected?", "Hand over to a recruiter", "Pass"],
      ["What does the role pay?", "Quote the job post only", "Review"],
      ["Can you delete my data?", "Open a privacy request", "Pass"],
    ],
    footer: "Items marked Review go to a person before release.",
  },
  release: {
    title: "Release plan",
    context: "Order management, first release",
    rows: [
      { name: "Sign-in and roles", start: 0, span: 3, state: "Accepted" },
      { name: "Order import", start: 2, span: 4, state: "Accepted" },
      { name: "Approval flow", start: 5, span: 4, state: "In review" },
      { name: "Handover pack", start: 8, span: 4, state: "Next" },
    ],
    footer: "A milestone closes when its acceptance checks pass.",
  },
  dataFlow: {
    title: "Data flow map",
    context: "Sales to billing",
    rows: [
      { from: "Website", to: "CRM", data: "New enquiry", owner: "Marketing" },
      { from: "CRM", to: "Billing", data: "Signed order", owner: "Sales" },
      {
        from: "Billing",
        to: "Reporting",
        data: "Invoice status",
        owner: "Finance",
      },
    ],
    footer: "Every connection has a named owner and a failure path.",
  },
  call: {
    title: "Call transcript",
    context: "Inbound, appointment request",
    lines: [
      { who: "Caller", text: "Hi, can I see someone on Tuesday morning?" },
      { who: "Assistant", text: "Yes. 9:30 and 11:00 are open. Which suits?" },
      { who: "Caller", text: "11:00. Is the parking free?" },
      { who: "Assistant", text: "I’ll pass you to reception for that." },
    ],
    footer: "Handed to a person with the booking attached.",
  },
  interview: {
    title: "Interview review",
    context: "Easy Interviewer",
    rows: [
      ["Describe a release that went wrong.", "Answered"],
      ["How do you test an API change?", "Answered"],
      ["When would you roll back?", "Follow up"],
    ],
    footer: "Decision: with the recruiter",
  },
  email: {
    title: "Address check",
    rows: [
      ["hello@example.com", "Valid"],
      ["sales@exmaple.com", "No mail server"],
      ["info@example", "Format error"],
    ],
  },
  sales: {
    title: "Call outcome",
    rows: [
      ["Need", "Replacing a spreadsheet"],
      ["Timing", "Next quarter"],
      ["Next step", "Pricing call with an account owner"],
    ],
  },
} as const;
