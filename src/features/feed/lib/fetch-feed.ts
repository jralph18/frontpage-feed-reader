import Parser from "rss-parser";
import { InvalidFeedError } from "@/features/feed/lib/errors";

const parser = new Parser();

export async function fetchFeed(feedUrl: string) {
  try {
    const response = await fetch(feedUrl, {
      redirect: "follow",
      signal: AbortSignal.timeout(5000), // 5 second timeout
      headers: {
        "User-Agent": "FrontPageFeedReader/1.0",
      },
    });

    if (!response.ok) {
      throw new InvalidFeedError();
    }

    const finalUrl = response.url;
    const feed = await parser.parseURL(finalUrl);

    return {
      feed,
      finalUrl,
    };
  } catch {
    throw new InvalidFeedError();
  }
}
