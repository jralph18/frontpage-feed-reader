import { desc, eq, sql } from "drizzle-orm";

import { db } from "@/db";
import { articlesTable, feedsTable } from "@/db/schema";

const DEFAULT_ARTICLE_LIMIT = 50;
const MAX_ARTICLE_LIMIT = 100;

type GetTimelineArticlesOptions = {
  limit?: number; // Optional limit for the number of articles to fetch (default: 50, max: 100)
  cursor?: string; // Optional cursor for pagination
  feedId?: string; // Optional filter to get articles from a specific feed
};

// Fetches articles for the timeline, ordered by published date (or created date if published date is not available)
export async function getTimelineArticles({
  limit = DEFAULT_ARTICLE_LIMIT,
}: GetTimelineArticlesOptions) {
  const safeArticleLimit = Math.min(Math.max(limit, 1), MAX_ARTICLE_LIMIT);

  const articles = await db
    .select({
      id: articlesTable.id,
      title: articlesTable.title,
      url: articlesTable.url,
      description: articlesTable.description,
      content: articlesTable.content,
      guid: articlesTable.guid,
      author: articlesTable.author,
      publishedAt: articlesTable.publishedAt,

      feed: {
        id: feedsTable.id,
        title: feedsTable.title,
        icon: feedsTable.icon,
        siteUrl: feedsTable.siteUrl,
        category: feedsTable.category,
      },
    })
    .from(articlesTable)
    .innerJoin(feedsTable, eq(articlesTable.feedId, feedsTable.id))
    .orderBy(
      desc(
        sql`COALESCE(
        ${articlesTable.publishedAt},
        ${articlesTable.createdAt}
      )`,
      ),
    )
    .limit(safeArticleLimit);

  return articles;
}

export type TimelineArticle = Awaited<
  ReturnType<typeof getTimelineArticles>
>[number];
