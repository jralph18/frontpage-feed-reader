import { eq, sql } from "drizzle-orm";
import { db } from "../../../db";
import { feedsTable, FeedSubscription } from "../../../db/schema";

export async function updateFeed(
  feedId: string,
  updatedFields: Partial<FeedSubscription>
) {
  const [updatedFeed] = await db
    .update(feedsTable)
    .set({
      ...updatedFields,
      updatedAt: sql`NOW()`,
    })
    .where(eq(feedsTable.id, feedId))
    .returning();

  return updatedFeed;
}
