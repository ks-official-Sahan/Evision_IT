import { NextResponse } from "next/server";
import { getGitHub } from "@/lib/github";

// next.config's /api header (s-maxage=60) wins over these, so a failure is kept a minute at most.
export async function GET() {
  const data = await getGitHub();
  return NextResponse.json(data, {
    headers: data.error
      ? {}
      : { "cache-control": "public, s-maxage=60, stale-while-revalidate=600" },
  });
}
