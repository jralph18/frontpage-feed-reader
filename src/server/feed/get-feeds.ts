import { db } from "@/src/db";
import { feedsTable, FeedSubscription } from "@/src/db/schema";

export async function getAllFeeds(): Promise<FeedSubscription[]> {
  const feeds = await db.select().from(feedsTable);
  return feeds;
}
