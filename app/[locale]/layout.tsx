import "@/styles/globals.css";
import { SiteLayout } from "@/components";
import { companies } from "@/content";
import { siteOrigin } from "@/lib";
export const metadata = {
  metadataBase: new URL(siteOrigin(companies.cloudnausor)),
};
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  return (
    <SiteLayout company={companies.cloudnausor} locale={(await params).locale}>
      {children}
    </SiteLayout>
  );
}

export function generateStaticParams() {
  return ["en"].map((locale) => ({ locale }));
}
