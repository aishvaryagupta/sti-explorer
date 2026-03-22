import { NextRequest, NextResponse } from "next/server";
import { getAllPitches, getPitchBySlug } from "@/lib/queries";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;

  // If `ids` param is present, return specific pitches by slug (for compare page)
  const ids = params.get("ids");
  if (ids) {
    const slugs = ids.split(",").filter(Boolean);
    const pitches = await Promise.all(
      slugs.map((slug) => getPitchBySlug(slug))
    );
    return NextResponse.json(pitches.filter(Boolean));
  }

  // Otherwise, return filtered list
  const filters = {
    season: params.get("season") ? Number(params.get("season")) : undefined,
    sector: params.get("sector") ?? undefined,
    status: params.get("status") ?? undefined,
  };

  const pitches = await getAllPitches(filters);
  return NextResponse.json(pitches);
}
