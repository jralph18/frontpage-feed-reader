import { NextRequest, NextResponse } from "next/server";

import { getTimelineArticles } from "@/features/timeline/services/get-timeline-articles";

export async function GET(req: NextRequest) {
  try {
    const limit = req.nextUrl.searchParams.get("limit");
    const cursor = req.nextUrl.searchParams.get("cursor") ?? undefined;
    const { articles = [], cursor: nextCursor } = await getTimelineArticles({
      limit: limit ? parseInt(limit) : undefined,
      cursor,
    });

    return NextResponse.json({ articles, cursor: nextCursor }, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch timeline articles" },
      { status: 500 },
    );
  }
}
