import Parser from "rss-parser";

export type NormalizedArticle = {
  title: string;
  url: string;
  description?: string;
  content?: string;
  guid?: string;
  author?: string;
  publishedAt?: Date;
};

const parseArticleUrl = (value?: string): string | undefined => {
  if (!value) return undefined;

  const trimmedValue = value.trim();
  try {
    const url = new URL(trimmedValue);
    return url.protocol === "http:" || url.protocol === "https:"
      ? trimmedValue
      : undefined;
  } catch {
    return undefined;
  }
};

const parseArticleDate = (value?: string): Date | undefined => {
  if (!value) return undefined;

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? undefined : date;
};

export const normalizeArticle = (
  item: Parser.Item,
): NormalizedArticle | null => {
  const title = item.title?.trim();
  if (!title) return null; // Discard articles without a title

  const url = parseArticleUrl(item.link) ?? parseArticleUrl(item.guid);
  if (!url) return null; // Discard articles without a valid URL

  const description =
    item.contentSnippet?.trim() || item.summary?.trim() || undefined;
  const pubDate = item.isoDate ?? item.pubDate; // Prefer isoDate if available, otherwise fallback to pubDate

  return {
    title,
    url,
    description,
    content: item.content?.trim(),
    guid: item.guid?.trim(),
    author: item.creator?.trim(),
    publishedAt: parseArticleDate(pubDate),
  };
};
