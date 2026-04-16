import { FeedHealthStatus } from "@/features/feed/types";

const THIRTY_DAYS_IN_MS = 30 * 24 * 60 * 60 * 1000;

export function getFeedHealthStatus(lastChecked: Date): FeedHealthStatus {
  const now = new Date();
  const timeSinceLastChecked = now.getTime() - lastChecked.getTime();

  if (timeSinceLastChecked <= THIRTY_DAYS_IN_MS) {
    return "active";
  } else {
    return "stale";
  }
}
