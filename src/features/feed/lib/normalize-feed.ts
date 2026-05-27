import he from "he";

import { getFavIcon } from "@/lib/utils/getFavIcon";
import { normalizeFeedDate } from "@/features/feed/lib/normalize-feed-date";
import { extractSiteUrl } from "@/features/feed/lib/extract-site-url";

export type NormalizedFeed = {
  title: string;
  description: string;
  feedUrl: string;
  siteUrl?: string;
  icon?: string;
  lastUpdatedAt?: Date | null;
  // items: any[]; // You can replace 'any' with a more specific type for feed items if needed
};

export function normalizeFeed(feed: any, feedUrl: string): NormalizedFeed {
  return {
    title: he.decode(feed.title?.trim() || "Untitled Feed"),
    description: he.decode(feed.description?.trim() || "No feed description"),
    feedUrl,
    siteUrl: extractSiteUrl(feed, feedUrl),
    icon: getFavIcon(feedUrl, feed),
    lastUpdatedAt: normalizeFeedDate(
      feed.lastBuildDate || feed.pubDate || null,
    ),
    // items: feed.items?.sort((a: any, b: any) => b.date - a.date) || [],
  };
}
