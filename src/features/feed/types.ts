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
export type Feed = FeedSubscription;

// Errors
export class ApiError extends Error {
  statusCode: number;
  stack?: string | undefined;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}
