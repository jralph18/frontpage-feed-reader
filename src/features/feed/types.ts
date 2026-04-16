import { FeedSubscription } from "@/db/schema";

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
export type FeedHealthStatus = "active" | "stale" | "error";
export type Feed = FeedSubscription;
