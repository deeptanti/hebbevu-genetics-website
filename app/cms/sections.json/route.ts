import { PAGE_LAYOUTS } from "@/content/page-layouts";

/** For the admin panel's Page layouts screen: every page, its sections and their default order. */
export const dynamic = "force-static";

export function GET() {
  return Response.json(PAGE_LAYOUTS, { headers: { "Access-Control-Allow-Origin": "*" } });
}
