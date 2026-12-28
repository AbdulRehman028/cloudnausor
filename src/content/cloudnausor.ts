export const contactDetails = {
  address: [
    "First Floor, No: 16, 1st Cross St",
    "opp. to J.K Tower, Mohan Nagar",
    "Aruthra Nagar, Puducherry, 605005",
  ],
  email: "contact@cloudnausor.com",
  phones: ["+91 8310895706", "+91 9600434245"],
} as const;

export const cloudHome = {
  eyebrow: "Engineering & offshore talent from India",
  intro:
    "AI, software and enterprise platforms, delivered by engineers in India. Give us the project, or add our people to your team.",
  strip: [
    { icon: "spark", label: "AI engineering", href: "/en/ai-development" },
    {
      icon: "code",
      label: "Software development",
      href: "/en/software-development",
    },
    { icon: "layers", label: "Enterprise platforms", href: "/en/technology" },
    { icon: "people", label: "Offshore teams", href: "/en/staffing" },
  ],
  divisions: [
    {
      id: "engineering",
      title: "You bring the idea.",
      accent: "We build it.",
      body: "AI applications, business platforms and integrations, planned in milestones you can review.",
      href: "/en/technology",
      cta: "Explore engineering",
    },
    {
      id: "talent",
      title: "You lead the team.",
      accent: "We add the people.",
      body: "Specialists and dedicated remote teams in India, matched to your stack and your working hours.",
      href: "/en/staffing",
      cta: "Explore offshore staffing",
    },
  ],
  platforms: [
    {
      id: "salesforce",
      name: "Salesforce",
      caption: "CRM and customer experience",
    },
    { id: "microsoft", name: "Microsoft", caption: "Dynamics, Azure and 365" },
    { id: "sap", name: "SAP", caption: "Enterprise operations" },
    { id: "aws", name: "AWS", caption: "Cloud infrastructure" },
    { id: "zoho", name: "Zoho", caption: "Connected business apps" },
    { id: "adobe", name: "Adobe Acrobat", caption: "Document workflows" },
  ],
  planner: {
    label: "Working hours",
    title: "Different time zones.",
    accent: "Real time together.",
    teamLabel: "When does the India team start?",
    cityLabel: "Where is your team?",
    note: "The dial shows India time. Based on 9-hour days, with yours starting at 9:00. Actual hours are agreed for each engagement.",
    none: "These two working days do not meet. Start the India team later, or plan the work around a daily handover.",
    // Offsets are standard time for the first render; the browser applies daylight saving.
    cities: [
      { id: "london", name: "London", zone: "Europe/London", offset: 0 },
      { id: "paris", name: "Paris", zone: "Europe/Paris", offset: 1 },
      {
        id: "new-york",
        name: "New York",
        zone: "America/New_York",
        offset: -5,
      },
      { id: "dubai", name: "Dubai", zone: "Asia/Dubai", offset: 4 },
      { id: "singapore", name: "Singapore", zone: "Asia/Singapore", offset: 8 },
      { id: "sydney", name: "Sydney", zone: "Australia/Sydney", offset: 10 },
    ],
  },
  sections: {
    divisions: {
      label: "Two ways to work with us",
      title: "Hand over the project.",
      accent: "Or grow the team.",
    },
    platforms: {
      label: "Enterprise platforms",
      title: "Already on a platform?",
      accent: "We work where you work.",
      intro:
        "Connect, extend and support the business systems your teams use every day.",
    },
    services: {
      label: "What we build",
      title: "Practical engineering.",
      accent: "Built around your business.",
      intro: "From a first AI pilot to a complete business platform.",
    },
    talent: {
      label: "Who you can hire",
      title: "The skills you need.",
      accent: "Matched to your team.",
      intro:
        "Six specialisms from India, as individual hires or a complete team.",
    },
    products: {
      label: "AI products",
      title: "One ecosystem.",
      accent: "Focused AI products.",
      intro:
        "Tools for hiring, email and calls, each with its own name and purpose.",
    },
    principles: {
      label: "How we work",
      title: "What to expect.",
      accent: "However we work together.",
    },
    industries: {
      label: "Industries",
      title: "Made for real work.",
      accent: "In your industry.",
    },
    models: {
      label: "Engagement models",
      title: "Your project.",
      accent: "Your way of working.",
      intro: "Start with the level of involvement that suits you.",
    },
    process: {
      label: "How it runs",
      title: "From first brief",
      accent: "to finished work.",
    },
    faq: {
      label: "Before you get in touch",
      title: "Good questions.",
      accent: "Useful answers.",
    },
  },
  about: {
    title:
      "Based in India, with sister companies in France and the United States",
    body: "CloudNausor works alongside Aryvart in France and ViryCloud in the United States. Each company brings its own regional perspective, and engineering and offshore talent sit here.",
  },
  services: [
    {
      id: "ai",
      icon: "spark",
      label: "AI engineering",
      title: "AI with a defined job and a way to check it",
      body: "Bring AI into a product or workflow with a clear purpose, useful evaluation and human oversight.",
      features: [
        "AI application & workflow development",
        "Conversational and recruitment experiences",
        "Evaluation, integration & human handoff",
      ],
      href: "ai-development",
      cta: "Explore AI engineering",
    },
    {
      id: "software",
      icon: "code",
      label: "Software development",
      title: "Software delivered in milestones you can accept or reject",
      body: "Shape a web application, business platform or API around real requirements and a delivery plan you can follow.",
      features: [
        "Web applications & business platforms",
        "API development & system integration",
        "Reviewable milestones & handover",
      ],
      href: "software-development",
      cta: "Explore software development",
    },
    {
      id: "enterprise",
      icon: "layers",
      label: "Enterprise technology",
      title: "Systems that pass the right data to each other",
      body: "Connect enterprise applications and cloud environments with clear data flows, ownership and operating responsibilities.",
      features: [
        "CRM & enterprise application planning",
        "Cloud architecture & operational workflows",
        "Salesforce, Microsoft & API requirements",
      ],
      href: "technology",
      cta: "Explore technology services",
    },
  ],
  roles: [
    {
      id: "hire-salesforce-developers",
      name: "Salesforce developers",
      short: "Salesforce",
      icon: "cloud",
      title: "Extend and maintain your Salesforce environment",
      body: "Discuss configuration, application development and integration requirements across your Salesforce environment.",
      skills: ["Apex & Lightning", "CRM integration", "Release governance"],
      collaboration:
        "Define the platform scope, team responsibilities and technical evaluation together.",
    },
    {
      id: "hire-microsoft-developers",
      name: "Microsoft developers",
      short: "Microsoft",
      icon: "layers",
      title: "Add .NET and Azure experience to your team",
      body: "Extend your application team with the .NET, Azure and Microsoft ecosystem experience your brief calls for.",
      skills: [".NET applications", "Azure environments", "System integration"],
      collaboration:
        "Agree the architecture, access requirements and review process before onboarding.",
    },
    {
      id: "hire-java-developers",
      name: "Java developers",
      short: "Java",
      icon: "code",
      title: "Build and support Java backend services",
      body: "Plan support for backend services and enterprise applications around your existing stack and release practices.",
      skills: ["Backend services", "APIs & databases", "Testing & releases"],
      collaboration:
        "Align on technical scope, collaboration hours and ownership of delivery.",
    },
    {
      id: "hire-ai-engineers",
      name: "AI engineers",
      short: "AI engineering",
      icon: "spark",
      title: "Take an AI use case through to production",
      body: "Discuss AI application development, data readiness, model evaluation and implementation around a defined use case.",
      skills: ["AI applications", "Evaluation", "Data & integration"],
      collaboration:
        "Keep model limitations, acceptance criteria and human review part of the brief.",
    },
    {
      id: "hire-oracle-consultants",
      name: "Oracle consultants",
      short: "Oracle",
      icon: "database",
      title: "Bring in Oracle application and database expertise",
      body: "Share your Oracle application, database and integration requirements to define the right consulting brief.",
      skills: [
        "Oracle applications",
        "Database requirements",
        "Enterprise integration",
      ],
      collaboration:
        "Confirm the required product experience and responsibilities during evaluation.",
    },
    {
      id: "hire-remote-teams",
      name: "Dedicated remote teams",
      short: "Remote teams",
      icon: "people",
      title: "Put a complete team behind your roadmap",
      body: "Shape a dedicated team around your roadmap, with a considered mix of skills and a shared way of working.",
      skills: ["Team composition", "Delivery rituals", "Shared ownership"],
      collaboration:
        "Agree team structure, management responsibilities and communication before work begins.",
    },
  ],
  principles: [
    {
      icon: "compass",
      title: "Clarity before commitment",
      body: "Define the brief, responsibilities and acceptance criteria before choosing a delivery model.",
    },
    {
      icon: "people",
      title: "People in the process",
      body: "Keep technical evaluation, collaboration and human oversight at the centre of the work.",
    },
    {
      icon: "link",
      title: "Built around your environment",
      body: "Work from your tools, existing systems and operational requirements.",
    },
    {
      icon: "layers",
      title: "A model that fits",
      body: "Discuss a specialist, a dedicated team or a scoped project as your needs evolve.",
    },
  ],
  industries: [
    {
      icon: "people",
      title: "Recruitment & HR",
      body: "Candidate journeys, interview workflows and recruiter oversight.",
      tags: ["Screening", "Interviews"],
    },
    {
      icon: "briefcase",
      title: "Professional services",
      body: "Connected client experiences and less fragmented operations.",
      tags: ["Appointments", "Workflows"],
    },
    {
      icon: "voice",
      title: "Sales & customer operations",
      body: "Lead qualification, conversation routing and customer context.",
      tags: ["Voice AI", "CRM"],
    },
    {
      icon: "database",
      title: "Business & finance",
      body: "Enterprise applications, data flows and operational integration.",
      tags: ["Enterprise", "Integration"],
    },
  ],
  models: [
    {
      id: "resource",
      icon: "person",
      title: "Dedicated specialist",
      lead: "Led by your team",
      body: "Fill one defined skill gap. Your team sets the day-to-day priorities.",
      agree: ["Role requirements", "Technical evaluation", "Working hours"],
      interest: "staffing",
      cta: "Discuss a specialist",
    },
    {
      id: "team",
      icon: "people",
      title: "Team extension",
      lead: "Led together",
      body: "Add a mix of skills around your roadmap, with responsibilities defined up front.",
      agree: ["Team composition", "Management roles", "Review cadence"],
      interest: "staffing",
      cta: "Plan a team",
    },
    {
      id: "project",
      icon: "code",
      title: "Project delivery",
      lead: "Led by CloudNausor",
      body: "Hand over a defined brief. We deliver against acceptance criteria you agree.",
      agree: [
        "Scoped deliverables",
        "Reviewable milestones",
        "Release and handover",
      ],
      interest: "technology",
      cta: "Discuss a project",
    },
  ],
  process: [
    {
      icon: "compass",
      title: "Understand",
      body: "Start with your business goal, current systems and team requirements.",
    },
    {
      icon: "layers",
      title: "Shape",
      body: "Agree the scope, skills and engagement model that fit the brief.",
    },
    {
      icon: "code",
      title: "Build",
      body: "Work with clear ownership, regular reviews and a shared delivery rhythm.",
    },
    {
      icon: "check",
      title: "Review",
      body: "Check the agreed outcomes, prepare handover and plan the next step.",
    },
  ],
  faq: [
    {
      question: "Should we start with a project or a dedicated team?",
      answer:
        "A scoped project suits a defined outcome. Dedicated resources or a remote team can suit an evolving roadmap managed with your team. We can discuss the responsibilities and practical fit before you choose.",
    },
    {
      question: "Can we begin with a smaller AI pilot?",
      answer:
        "Yes. A focused use case, an agreed evaluation method and a clear human handoff can make a useful starting point. Scope and commercial terms are agreed before work begins.",
    },
    {
      question: "How do you approach matching remote talent?",
      answer:
        "Start with the role, stack, experience and collaboration requirements. Technical evaluation, candidate review, availability and engagement terms are confirmed during the process.",
    },
    {
      question: "Can you work with our existing systems?",
      answer:
        "We can discuss your existing applications, cloud environment, APIs and access constraints. The implementation scope, data flows and operating responsibilities are agreed for the engagement.",
    },
  ],
  fieldNote: [
    "Map the current process",
    "Choose a narrow pilot",
    "Decide when a human takes over",
  ],
  cta: {
    idea: "Your idea",
    title: "A bold idea.",
    accent: "The right people to build it.",
    body: "A goal, the systems involved and a rough scope are enough to start the conversation.",
  },
} as const;

export const productLinks: Record<string, string> = {
  "Easy Interviewer": "https://easyinterviewer.com/",
  Checkmaily: "https://checkmaily.vercel.app/",
  BestKaam: "https://www.bestkaam.com/",
};
export const productFeatures = [
  {
    id: "interview",
    name: "Easy Interviewer",
    icon: "people",
    label:
      "Prepare role-specific questions, run AI-led interviews and leave the decision to a recruiter.",
  },
  {
    id: "mail",
    name: "Checkmaily",
    icon: "mail",
    label: "Checks addresses one at a time, in bulk or through an API.",
  },
  {
    id: "voice",
    name: "AI Receptionist",
    icon: "voice",
    label:
      "Answers calls, handles common questions and books appointments, with a handoff to a person.",
  },
  {
    id: "sales",
    name: "AI Sales Calling",
    icon: "voice",
    label:
      "Runs outbound conversations, qualifies leads and records the follow-up.",
  },
] as const;
