"use server";

import { desc, eq, or, sql, lt, and } from "drizzle-orm";

import { db } from "@/db";
import { articlesTable, feedsTable } from "@/db/schema";
import {
  encodeCursor,
  decodeCursor,
} from "@/features/timeline/lib/timeline-cursor";
import type { FeedCategory } from "@/features/feed/types/feed";

export const DEFAULT_ARTICLE_LIMIT = 50;
export const MAX_ARTICLE_LIMIT = 100;

type GetTimelineArticlesOptions = {
  limit?: number; // Optional limit for the number of articles to fetch (default: 50, max: 100)
  cursor?: string; // Optional cursor for pagination
  // TODO: feedId?: string; // Optional filter to get articles from a specific feed
};

export type TimelineQueryRow = {
  id: string;
  title: string;
  url: string;
  description: string | null;
  content: string | null;
  guid: string | null;
  author: string | null;
  publishedAt: Date | null;
  effectiveDate: Date;
  feed: {
    id: string;
    title: string;
    icon: string | null;
    siteUrl: string | null;
    category: FeedCategory;
  };
};

export const getSafeArticleLimit = (limit?: number) => {
  if (
    limit === undefined ||
    !Number.isFinite(limit) ||
    !Number.isInteger(limit) ||
    limit < 1
  ) {
    return DEFAULT_ARTICLE_LIMIT;
  }
  return Math.min(limit, MAX_ARTICLE_LIMIT);
};

export const createTimelinePage = (rows: TimelineQueryRow[], limit: number) => {
  const hasMore = rows.length > limit;
  const articles = hasMore ? rows.slice(0, limit) : rows; // Only return the requested number of articles

  const lastArticle = articles[articles.length - 1];
  const cursor =
    hasMore && lastArticle
      ? encodeCursor({
          date: lastArticle.effectiveDate.toISOString(),
          id: lastArticle.id,
        })
      : null;

  return {
    articles,
    cursor,
  };
};

// Fetches articles for the timeline, ordered by published date (or created date if published date is not available)
export async function getTimelineArticles({
  limit,
  cursor,
}: GetTimelineArticlesOptions) {
  const safeArticleLimit = getSafeArticleLimit(limit);

  const effectiveDate = sql<Date>`
  COALESCE(
    ${articlesTable.publishedAt},
    ${articlesTable.createdAt}
  )`;

  const decodedCursor = cursor ? decodeCursor(cursor) : undefined;
  const cursorCondition = decodedCursor
    ? or(
        lt(effectiveDate, new Date(decodedCursor.date)),
        and(
          eq(effectiveDate, new Date(decodedCursor.date)),
          lt(articlesTable.id, decodedCursor.id),
        ),
      )
    : undefined;

  const rows: TimelineQueryRow[] = await db
    .select({
      id: articlesTable.id,
      title: articlesTable.title,
      url: articlesTable.url,
      description: articlesTable.description,
      content: articlesTable.content,
      guid: articlesTable.guid,
      author: articlesTable.author,
      publishedAt: articlesTable.publishedAt,
      effectiveDate,

      feed: {
        id: feedsTable.id,
        title: feedsTable.title,
        icon: feedsTable.icon,
        siteUrl: feedsTable.siteUrl,
        category: feedsTable.category,
      },
    })
    .from(articlesTable)
    .where(cursorCondition)
    .innerJoin(feedsTable, eq(articlesTable.feedId, feedsTable.id))
    .orderBy(desc(effectiveDate), desc(articlesTable.id))
    .limit(safeArticleLimit + 1); // Fetch one extra article to determine if there is a next page

  return createTimelinePage(rows, safeArticleLimit);
}

export type TimelineArticle = Awaited<
  ReturnType<typeof getTimelineArticles>
>["articles"][number];
