export type Brand = "cloudnausor";
export type Locale = "en";
export interface PageContent {
  slug: string;
  title: string;
  eyebrow: string;
  intro: string;
  sections: {
    title: string;
    body: string;
    items?: string[];
    after?: string;
    contact?: boolean;
  }[];
}
export interface Company {
  id: Brand;
  name: string;
  domain: string;
  region: string;
  country: string;
  headline: string;
  emphasis: string;
  description: string;
  primary: string;
  secondary: string;
  capabilities: { title: string; description: string; href: string }[];
  nav: { label: string; slug: string }[];
  pages: PageContent[];
}
