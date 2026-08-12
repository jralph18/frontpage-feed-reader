import type { ParsedFeed } from "@/features/feed/lib/fetch-feed";

export const extractSiteUrl = (
  feed: ParsedFeed,
  feedUrl: string,
): string | undefined => {
  // Standard RSS case
  if (typeof feed.link === "string" && feed.link.trim()) {
    return feed.link.trim();
  }

  // Atom/custom links array
  if (Array.isArray(feed.links)) {
    const alternate = feed.links.find(
      (link: any) => link.rel === "alternate" && typeof link.url === "string",
    );

    if (alternate?.url) {
      return alternate.url;
    }
  }

  // Fallback: derive from feed URL origin
  try {
    const parsed = new URL(feedUrl);
    return parsed.origin;
  } catch {
    return undefined;
  }
};
