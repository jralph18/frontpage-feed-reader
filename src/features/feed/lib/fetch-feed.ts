import Parser from "rss-parser";
import iconv from "iconv-lite";

import { InvalidFeedError } from "@/features/feed/lib/errors";

const parser = new Parser();

// Helper function to extract charset from Content-Type header
const getCharset = (contentType: string | null) => {
  const match = contentType?.match(/charset=([^;]+)/i);
  return match?.[1]?.toLowerCase().trim() ?? "utf-8";
};

export async function fetchFeed(feedUrl: string) {
  try {
    const res = await fetch(feedUrl, {
      redirect: "follow",
      signal: AbortSignal.timeout(5000), // 5 second timeout
      headers: {
        "User-Agent": "FrontPageFeedReader/1.0",
      },
    });

    if (!res.ok) {
      throw new InvalidFeedError("Failed to fetch feed");
    }

    // Read response as ArrayBuffer for proper encoding handling in case of non-UTF-8 feeds
    const buffer = Buffer.from(await res.arrayBuffer());
    const charset = getCharset(res.headers.get("Content-Type"));

    const xml = iconv.decode(buffer, charset);

    const feed = await parser.parseString(xml);

    return {
      feed,
      resolvedUrl: res.url,
    };
  } catch (err) {
    if (err instanceof InvalidFeedError) throw err;
    throw new InvalidFeedError();
  }
}

export type ParsedFeed = Awaited<ReturnType<typeof fetchFeed>>["feed"];
