import { HomePage, homeMetadata } from "@/components";
import { companies } from "@/content";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return homeMetadata(companies.cloudnausor, (await params).locale);
}
export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <HomePage company={companies.cloudnausor} locale={(await params).locale} />
  );
}
