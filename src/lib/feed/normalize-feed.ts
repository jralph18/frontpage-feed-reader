import { getFavIcon } from "@/src/lib/utils/getFavIcon";

export type NormalizedFeed = {
  title: string;
  description?: string;
  feedUrl: string;
  siteUrl?: string;
  icon?: string;
};

export function normalizeFeed(feed: any, feedUrl: string): NormalizedFeed {
  return {
    title: feed.title?.trim() || "Untitled Feed",
    description: feed.description?.trim() || undefined,
    feedUrl,
    siteUrl: feed.link || undefined,
    icon: getFavIcon(feedUrl, feed),
  };
}
