import { db } from "@/db";
import { feedsTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { fetchFeed } from "@/features/feed/lib/fetch-feed";
import { normalizeFeed } from "@/features/feed/lib/normalize-feed";
import { normalizeFeedUrl } from "@/features/feed/lib/normalize-feed-url";

const findFeedByUrl = async (feedUrl: string) => {
  const existing = await db
    .select()
    .from(feedsTable)
    .where(eq(feedsTable.feedUrl, feedUrl))
    .limit(1);
  return existing.length > 0 ? existing[0] : null;
};

export async function createFeed(feedUrl: string) {
  const normalizedUrl = normalizeFeedUrl(feedUrl);
  const existingFeed = await findFeedByUrl(normalizedUrl);
  if (existingFeed) {
    return {
      type: "conflict" as const,
      feed: existingFeed,
    };
  }

  const { feed, finalUrl } = await fetchFeed(feedUrl);
  const normalizedFinalUrl = normalizeFeedUrl(finalUrl);

  // Check if the final URL after redirects already exists in the database
  if (normalizedFinalUrl !== normalizedUrl) {
    const existingFinalFeed = await findFeedByUrl(normalizedFinalUrl);
    if (existingFinalFeed) {
      return {
        type: "conflict" as const,
        feed: existingFinalFeed,
      };
    }
  }

  const normalizedFeed = normalizeFeed(feed, normalizedFinalUrl);

  const [createdFeed] = await db
    .insert(feedsTable)
    .values(normalizedFeed)
    .returning();

  return {
    type: "created" as const,
    feed: createdFeed,
  };
}
