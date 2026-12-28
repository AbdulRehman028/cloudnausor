import type { Locale } from "./types";
export const contactInterests = [
  "solutions",
  "technology",
  "products",
  "partners",
  "staffing",
  "careers",
] as const;
export const messages = {
  en: {
    skip: "Skip to content",
    contact: "Let’s talk",
    menu: "Menu",
    close: "Close menu",
    expertise: "What we bring",
    capabilities: "Practical expertise.\nConnected thinking.",
    portfolio: "The product ecosystem",
    portfolioTitle: "Independent products.\nShared ambition.",
    portfolioIntro:
      "Explore a portfolio of AI tools and business software. Each product has its own focus, brand and customer journey.",
    allProducts: "Explore the portfolio",
    explore: "Explore",
    approach: "How we work",
    approachTitle: "Progress starts with\nthe right conversation.",
    approachSteps: [
      {
        title: "Understand the opportunity",
        body: "Your goals, your systems and the people doing the work. We start with context.",
      },
      {
        title: "Define a focused next step",
        body: "Align on a product, a pilot or an implementation with clear responsibilities.",
      },
      {
        title: "Build for the way you work",
        body: "Connect the technology, plan the handover and agree how success is reviewed.",
      },
    ],
    ctaTitle: "What’s your next move?",
    ctaBody:
      "Bring us a challenge, an idea or a question. Let’s find a useful place to start.",
    footerLine: "Connected companies. Independent perspectives.",
    company: "Company",
    connect: "Connect",
    ecosystem: "Our ecosystem",
    privacy: "Privacy information",
    rights: "All rights reserved.",
    back: "Back to home",
    read: "Explore our approach",
    nav: {
      solutions: "Solutions",
      products: "Products",
      about: "Company",
      resources: "Insights",
      technology: "Technology",
    },
    contactTitle: "Let’s make the next step count.",
    contactIntro:
      "Tell us what you have in mind. Your enquiry will be directed to this regional team.",
    name: "Your name",
    email: "Work email",
    organisation: "Company",
    interest: "I’m interested in",
    message: "What would you like to explore?",
    select: "Select an area",
    send: "Send enquiry",
    sending: "Sending…",
    required:
      "All fields are required. Do not include sensitive personal information.",
    consent:
      "I have read the privacy information and agree to be contacted about this enquiry.",
    options: [
      "AI solutions",
      "Software & integration",
      "Product enquiry",
      "Partnerships",
      "Offshore staffing",
      "Careers",
    ],
    success: "Your enquiry has been delivered. Thank you for getting in touch.",
    unavailable:
      "Enquiry delivery is not available yet. Please try again after the operator configures the contact service.",
    failure:
      "We could not send your enquiry. Please check your entries and try again.",
    productRequest: "Discuss this product",
    development: "In development",
    filterAll: "All products",
    filterAI: "AI products",
    filterBusiness: "Business software",
    filterMarketplace: "Marketplace",
    contactNote:
      "Commercial terms, availability and delivery arrangements are confirmed for each enquiry.",
    networkLabel: "Connected regional expertise",
    networkCaption: "France · United States · India",
  },
};
export const getMessages = (_locale: Locale) => messages.en;
export type Messages = typeof messages.en;
