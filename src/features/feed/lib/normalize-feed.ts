import he from "he";

import { getFavIcon } from "@/lib/utils/getFavIcon";
import { normalizeFeedDate } from "@/features/feed/lib/normalize-feed-date";
import { extractSiteUrl } from "@/features/feed/lib/extract-site-url";
import { normalizeArticle } from "@/features/feed/lib/normalize-article";
import type { ParsedFeed } from "@/features/feed/lib/fetch-feed";
import {
  type NormalizedFeed,
  type NormalizedArticle,
} from "@/features/feed/types/feed";

export function normalizeFeed(
  feed: ParsedFeed,
  feedUrl: string,
): NormalizedFeed {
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
