import { eq } from "drizzle-orm";

import { db } from "@/db";
import { feedsTable } from "@/db/schema";
import { fetchFeed } from "@/features/feed/lib/fetch-feed";
import { normalizeFeed } from "@/features/feed/lib/normalize-feed";
import { normalizeFeedUrl } from "@/features/feed/lib/normalize-feed-url";
import type { NormalizedFeed } from "@/features/feed/types/feed";

const findFeedByUrl = async (feedUrl: string) => {
  const existing = await db
    .select()
    .from(feedsTable)
    .where(eq(feedsTable.feedUrl, feedUrl))
    .limit(1);
  return existing.length > 0 ? existing[0] : null;
};

export async function createFeed(url: string) {
  const normalizedUrl = normalizeFeedUrl(url);
  const existingFeed = await findFeedByUrl(normalizedUrl);
  if (existingFeed) {
    return {
      type: "conflict" as const,
      feed: existingFeed,
    };
  }

  const { feed, resolvedUrl } = await fetchFeed(url);
  const normalizedResolvedUrl = normalizeFeedUrl(resolvedUrl);

  // Check if the resolved URL after redirects already exists in the database
  if (normalizedResolvedUrl !== normalizedUrl) {
    const existingFeed = await findFeedByUrl(normalizedResolvedUrl);
    if (existingFeed) {
      return {
        type: "conflict" as const,
        feed: existingFeed,
      };
    }
  }

  const normalizedFeed = normalizeFeed(feed, normalizedResolvedUrl);

  const [createdFeed] = await db
    .insert(feedsTable)
    .values(normalizedFeed)
    .returning();

  return {
    type: "created" as const,
    feed: createdFeed,
  };
}
