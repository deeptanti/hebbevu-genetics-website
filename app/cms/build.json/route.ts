/** When this deployment was built: the admin panel waits for a newer build before notifying search engines. */
export const dynamic = "force-static";

const builtAt = new Date().toISOString();

export function GET() {
  return Response.json({ builtAt }, { headers: { "Access-Control-Allow-Origin": "*" } });
}
