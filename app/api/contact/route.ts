import { handleContact } from "@/lib";
export const runtime = "nodejs";
export async function POST(request: Request) {
  return handleContact(request, "cloudnausor");
}
