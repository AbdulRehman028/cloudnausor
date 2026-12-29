import type { Locale, PageContent } from "./types";

/** Change this date whenever a policy changes. */
export const policyUpdated = "December 2026";

export type Policy = "privacy" | "terms";

/** Describes only what this website does. Update it if the form, cookies or providers change. */
export const policies: PageContent[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    eyebrow: "Privacy Policy",
    intro:
      "What we collect when you visit this website or contact us, why we use it, and the choices you have.",
    sections: [
      {
        title: "Who we are",
        body: "This policy covers cloudnausor.com, the website of CloudNausor, First Floor, No: 16, 1st Cross St, opp. to J.K Tower, Mohan Nagar, Aruthra Nagar, Puducherry, 605005, India (“we”, “us”). We decide how the information collected through this website is used.",
        after:
          "The products we present have their own websites. This policy does not cover them, so please read the policy of the product you use.",
      },
      {
        title: "Information we collect",
        body: "We collect what you choose to send us and the basic technical data needed to run the website.",
        items: [
          "Enquiry details: your name, work email, company, area of interest and message, when you send the contact form.",
          "Emails and calls: what you tell us when you contact us directly.",
          "Careers enquiries: the experience and background you choose to share when you ask about working with us.",
          "Technical data: your IP address, browser type and time of visit, which our hosting provider may record to deliver and protect the website.",
        ],
        after:
          "Please do not send sensitive personal information, such as health or financial details, through the form.",
      },
      {
        title: "How we use it",
        body: "We use this information to:",
        items: [
          "Answer your enquiry and stay in touch with you about it.",
          "Prepare a proposal or a next step that you ask for.",
          "Run, protect and fix the website.",
          "Meet our legal obligations.",
        ],
        after:
          "We use it because you agreed to be contacted when you sent the form, because we need to answer you and protect the website, or because the law requires it.",
      },
      {
        title: "Cookies",
        body: "This website does not use advertising or analytics cookies. It may set one small cookie, called NEXT_LOCALE, that remembers the language of the page. It is removed when you close your browser.",
      },
      {
        title: "Who we share it with",
        body: "We do not sell or rent your personal information. We share it only when needed, with:",
        items: [
          "Service providers that host the website or deliver and store enquiries for us.",
          "The company behind a product, when you ask us about that product.",
          "Authorities, when the law requires it.",
        ],
        after:
          "Some of them may work in another country. When they do, we take the steps the law requires to protect your information.",
      },
      {
        title: "How long we keep it",
        body: "We keep enquiry details for as long as we need them to answer you and to manage any work that follows. We keep them longer only when the law requires it, and then delete them.",
      },
      {
        title: "How we protect it",
        body: "The website uses an encrypted connection (HTTPS), and we limit access to the people who need your information to do their work. No website can promise complete security, so please share only what we need to answer you.",
      },
      {
        title: "Your rights",
        body: "Depending on where you live, you can ask us to:",
        items: [
          "Show you the personal information we hold about you.",
          "Correct information that is wrong or incomplete.",
          "Delete your information.",
          "Limit or stop the way we use it.",
          "Stop contacting you, if you change your mind after sending the form.",
        ],
        after:
          "We may need to confirm who you are first. You can also complain to the data protection authority where you live.",
      },
      {
        title: "Changes to this policy",
        body: "We may update this policy. The date at the top shows when it last changed.",
      },
      {
        title: "Contact us",
        body: "For any question about this policy or your information, write to us:",
        contact: true,
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Service",
    eyebrow: "Terms of Service",
    intro:
      "The rules for using this website. Please read them before you use it or send us an enquiry.",
    sections: [
      {
        title: "About these terms",
        body: "These terms apply to cloudnausor.com, the website of CloudNausor, First Floor, No: 16, 1st Cross St, opp. to J.K Tower, Mohan Nagar, Aruthra Nagar, Puducherry, 605005, India (“we”, “us”). By using the website, you agree to them. If you do not agree, please do not use it.",
        after:
          "If you use the website for a company, you confirm that you may accept these terms on its behalf.",
      },
      {
        title: "What this website offers",
        body: "This website presents our services and a portfolio of software products. The information is general and is not professional advice. Illustrations and examples show what is possible, not a promised result. Services, products and availability may change.",
      },
      {
        title: "Using the website",
        body: "When you use this website, you must not:",
        items: [
          "Break the law or the rights of others.",
          "Send false, harmful or unwanted content through the form.",
          "Try to enter, test or disturb our systems without permission.",
          "Collect content automatically in a way that slows or harms the website.",
        ],
      },
      {
        title: "Enquiries and projects",
        body: "Sending an enquiry does not create a contract. Any project, remote team, price, timetable or support is set out in a separate written agreement. If that agreement and these terms differ, the agreement applies. A reply to a careers enquiry is not an offer of employment.",
      },
      {
        title: "Products and other websites",
        body: "We link to product websites and other websites. Each one has its own terms and privacy policy, which apply when you use it. We are not responsible for the content of websites that we do not run.",
      },
      {
        title: "Content and ownership",
        body: "The CloudNausor name, logo, text, design and code on this website belong to us or to those who license them to us. You may view and share its pages, but please ask us before you copy or resell them. Other names and logos belong to their owners.",
        after:
          "What you send us remains yours. You allow us to use it to answer you and prepare the work you ask for.",
      },
      {
        title: "Our responsibility",
        body: "We work to keep this website accurate and available, but we provide it as it is and cannot promise that it will always be complete, online or free of errors. As far as the law allows, we are not liable for indirect loss, or for lost profit, business or data, that comes from using this website.",
        after:
          "Nothing in these terms limits a liability that the law does not allow us to limit.",
      },
      {
        title: "Your information",
        body: "Our Privacy Policy explains what we collect through this website and how we use it.",
      },
      {
        title: "Changes to these terms",
        body: "We may update these terms. The date at the top shows when they last changed. The version on this page applies when you use the website.",
      },
      {
        title: "Contact us",
        body: "For any question about these terms, write to us:",
        contact: true,
      },
    ],
  },
];

export const isPolicy = (slug: string): slug is Policy =>
  slug === "privacy" || slug === "terms";

export const getPolicy = (_locale: Locale, policy: Policy) =>
  policies.find((page) => page.slug === policy)!;
