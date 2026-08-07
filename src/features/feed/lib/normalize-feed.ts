import he from "he";

import { getFavIcon } from "@/lib/utils/getFavIcon";
import { normalizeFeedDate } from "@/features/feed/lib/normalize-feed-date";
import { extractSiteUrl } from "@/features/feed/lib/extract-site-url";
import {
  normalizeArticle,
  type NormalizedArticle,
} from "@/features/feed/lib/normalize-article";

export type NormalizedFeed = {
  title: string;
  description: string;
  feedUrl: string;
  siteUrl?: string;
  icon?: string;
  lastUpdatedAt?: Date | null;
  articles: NormalizedArticle[];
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
    articles: (feed.items ?? [])
      .map(normalizeArticle)
      .filter(
        (article: NormalizedArticle | null): article is NormalizedArticle =>
          article !== null,
      ),
  };
}
