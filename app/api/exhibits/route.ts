import { NextRequest, NextResponse } from "next/server";
import { getExhibits } from "@/lib/data";

export function GET(request: NextRequest) {
  const type = request.nextUrl.searchParams.get("type")?.toLowerCase();
  const items = getExhibits().filter((e) => !type || e.type.toLowerCase() === type);
  return NextResponse.json({ count: items.length, exhibits: items });
}
