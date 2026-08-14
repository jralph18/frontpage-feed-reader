import { NextRequest, NextResponse } from "next/server";

import { getTimelineArticles } from "@/features/timeline/services/get-timeline-articles";

export async function GET(req: NextRequest) {
  try {
    const { limit } = Object.fromEntries(req.nextUrl.searchParams.entries());
    const articles = await getTimelineArticles({
      limit: limit ? parseInt(limit) : undefined,
    });
    return NextResponse.json(articles, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch timeline articles" },
      { status: 500 },
    );
  }
}
