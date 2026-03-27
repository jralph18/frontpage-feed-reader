import { db } from "@/src/db";
import { feedsTable } from "@/src/db/schema";
import { eq } from "drizzle-orm";
import { fetchFeed } from "@/src/lib/feed/fetch-feed";
import { normalizeFeed } from "@/src/lib/feed/normalize-feed";

export async function createFeed(feedUrl: string) {
  const existing = await db
    .select()
    .from(feedsTable)
    .where(eq(feedsTable.feedUrl, feedUrl))
    .limit(1);
  if (existing.length > 0) {
    return existing[0];
  }

  const feed = await fetchFeed(feedUrl);
  const normalizedFeed = normalizeFeed(feed, feedUrl);

  const [createdFeed] = await db
    .insert(feedsTable)
    .values(normalizedFeed)
    .returning();

  return createdFeed;
}
