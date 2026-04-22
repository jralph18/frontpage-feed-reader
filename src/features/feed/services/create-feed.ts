import { db } from "@/db";
import { feedsTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { fetchFeed } from "@/features/feed/utils/fetch-feed";
import { normalizeFeed } from "@/features/feed/utils/normalize-feed";

export async function createFeed(feedUrl: string) {
  const existing = await db
    .select()
    .from(feedsTable)
    .where(eq(feedsTable.feedUrl, feedUrl))
    .limit(1);
  if (existing.length > 0) {
    return {
      type: "conflict" as const,
      feed: existing[0],
    };
  }

  const feed = await fetchFeed(feedUrl);
  const normalizedFeed = normalizeFeed(feed, feedUrl);

  const [createdFeed] = await db
    .insert(feedsTable)
    .values(normalizedFeed)
    .returning();

  return {
    type: "created" as const,
    feed: createdFeed,
  };
}
