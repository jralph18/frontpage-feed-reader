import type { FeedSubscription, Article } from "@/db/schema";

export const FEED_CATEGORIES = [
  "Frontend",
  "Backend & DevOps",
  "AI & ML",
  "General Tech",
  "News",
  "Sports",
  "Health",
  "Business",
  "Entertainment",
  "Uncategorized",
] as const;
export type FeedCategory = (typeof FEED_CATEGORIES)[number];
export const feedColorVariants: Record<FeedCategory, string> = {
  Frontend: "bg-blue-200 text-blue-800",
  "AI & ML": "bg-green-200 text-green-800",
  "Backend & DevOps": "bg-gray-200 text-gray-800",
  "General Tech": "bg-indigo-200 text-indigo-800",
  News: "bg-orange-200 text-orange-800",
  Health: "bg-red-200 text-red-800",
  Business: "bg-yellow-200 text-yellow-800",
  Entertainment: "bg-purple-200 text-purple-800",
  Sports: "bg-pink-200 text-pink-800",
  Uncategorized: "bg-gray-200 text-gray-800",
};
export type FeedHealthStatus = "active" | "stale" | "error";

//
export type NormalizedArticle = {
  title: string;
  url: string;
  description?: string;
  content?: string;
  guid?: string;
  author?: string;
  publishedAt?: Date;
};

export type NormalizedFeed = {
  title: string;
  description: string;

  // URL of the feed itself (e.g., the RSS or Atom feed URL), used for fetching and updating the feed
  feedUrl: string;

  // human-facing website URL associated with the feed, if available (e.g., the website that hosts the articles)
  siteUrl?: string;

  icon?: string;
  lastUpdatedAt?: Date | null;
  articles: NormalizedArticle[];
};

export type FeedWithArticles = FeedSubscription & {
  articles: Article[];
};
