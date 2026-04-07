import { db } from "@/db";
import { feedsTable, FeedSubscription } from "@/db/schema";

export async function getAllFeeds(): Promise<FeedSubscription[]> {
  const feeds = await db.select().from(feedsTable);
  return feeds;
}
