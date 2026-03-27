import { db } from "@/src/db";
import { feedsTable } from "@/src/db/schema";
import { eq } from "drizzle-orm";

export async function deleteFeed(feedId: string) {
  await db.delete(feedsTable).where(eq(feedsTable.id, feedId));
}
