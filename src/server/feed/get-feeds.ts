import { db } from "@/src/db";
import { feedsTable } from "@/src/db/schema";

export async function getAllFeeds() {
  const feeds = await db.select().from(feedsTable);
  return feeds;
}
