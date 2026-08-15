"use server";

import { desc, eq, or, sql, lt, and } from "drizzle-orm";

import { db } from "@/db";
import { articlesTable, feedsTable } from "@/db/schema";
import { encodeCursor, decodeCursor } from "@/features/timeline/lib/cursor";

const DEFAULT_ARTICLE_LIMIT = 50;
const MAX_ARTICLE_LIMIT = 100;

type GetTimelineArticlesOptions = {
  limit?: number; // Optional limit for the number of articles to fetch (default: 50, max: 100)
  cursor?: string; // Optional cursor for pagination
  // TODO: feedId?: string; // Optional filter to get articles from a specific feed
};

// Fetches articles for the timeline, ordered by published date (or created date if published date is not available)
export async function getTimelineArticles({
  limit = DEFAULT_ARTICLE_LIMIT,
  cursor,
}: GetTimelineArticlesOptions) {
  const safeArticleLimit = Math.min(Math.max(limit, 1), MAX_ARTICLE_LIMIT);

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

  const rows = await db
    .select({
      id: articlesTable.id,
      title: articlesTable.title,
      url: articlesTable.url,
      description: articlesTable.description,
      content: articlesTable.content,
      guid: articlesTable.guid,
      author: articlesTable.author,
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

  const hasMore = rows.length > safeArticleLimit;
  const articles = hasMore ? rows.slice(0, safeArticleLimit) : rows; // Only return the requested number of articles

  const lastArticle = articles[articles.length - 1];
  const nextCursor =
    hasMore && lastArticle
      ? encodeCursor({
          date: lastArticle.effectiveDate.toString(),
          id: lastArticle.id,
        })
      : undefined;

  return {
    articles,
    cursor: nextCursor,
  };
}

export type TimelineArticle = Awaited<
  ReturnType<typeof getTimelineArticles>
>["articles"][number];
