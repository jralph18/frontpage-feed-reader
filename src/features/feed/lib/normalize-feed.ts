import he from "he";

import { resolveFavIconUrl } from "@/features/feed/lib/resolve-fav-icon-url";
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
  const siteUrl = extractSiteUrl(feed, feedUrl);
  return {
    title: he.decode(feed.title?.trim() || "Untitled Feed"),
    description: he.decode(feed.description?.trim() || "No feed description"),
    feedUrl,
    siteUrl,
    // Use the site URL for the favicon if available, otherwise fallback to the feed URL
    icon: resolveFavIconUrl(siteUrl ?? feedUrl, feed.image?.url),
    lastUpdatedAt: normalizeFeedDate(
      feed.lastBuildDate || feed.pubDate || null,
    ),
    articles: (feed.items ?? [])
      .map((item) => normalizeArticle(item))
      .filter(
        (article: NormalizedArticle | null): article is NormalizedArticle =>
          article !== null,
      ),
  };
}
