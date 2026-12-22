import { searchIndex } from "@/lib/searchIndex";

// Built once with the site. The header search panel downloads it when someone opens search.
export const dynamic = "force-static";

export function GET() {
  return Response.json(searchIndex, { headers: { "X-Robots-Tag": "noindex" } });
}
