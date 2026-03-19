import Parser from "rss-parser";

export type FeedValidationResult =
  | {
      valid: true;
      title: string;
      link: string;
      items: number;
      image: string | null;
    }
  | {
      valid: false;
      error: string;
    };

export async function validateFeed(url: string): Promise<FeedValidationResult> {
  const parser = new Parser();
  try {
    const feed = await parser.parseURL(url);

    return {
      valid: true,
      title: feed.title,
      link: feed.link,
      items: feed.items?.length ?? 0,
      image: feed.image?.url ?? null,
    };
  } catch (err) {
    return {
      valid: false,
      error: "Invalid RSS or Atom feed",
    };
  }
}
