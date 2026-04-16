import Parser from "rss-parser";

const parser = new Parser();

export async function fetchFeed(feedUrl: string) {
  return parser.parseURL(feedUrl);
}
