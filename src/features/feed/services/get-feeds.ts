import { db } from "@/db";
import { feedsTable, FeedSubscription } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function getAllFeeds(): Promise<FeedSubscription[]> {
  const feeds = await db
    .select()
    .from(feedsTable)
    .orderBy(desc(feedsTable.lastFetchedAt));
  return feeds;
}
