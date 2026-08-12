import { FeedHealthStatus } from "@/features/feed/types/feed";

const THIRTY_DAYS_IN_MS = 30 * 24 * 60 * 60 * 1000;

export function getFeedHealthStatus(
  lastFetchSuccessful: boolean,
  lastFetchedAt: Date,
): FeedHealthStatus {
  if (!lastFetchSuccessful) {
    return "error";
  }
  const now = new Date();
  const timeSinceLastFetched = now.getTime() - lastFetchedAt.getTime();

  if (timeSinceLastFetched <= THIRTY_DAYS_IN_MS) {
    return "active";
  } else {
    return "stale";
  }
}
