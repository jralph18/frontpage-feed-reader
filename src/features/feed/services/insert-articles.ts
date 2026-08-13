import { db } from "@/db";
import type { NormalizedArticle } from "@/features/feed/types/feed";
import { articlesTable } from "@/db/schema";

type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];

export async function insertArticles(
  tx: Transaction,
  feedId: string,
  articles: NormalizedArticle[],
) {
  if (articles.length === 0) return []; // No articles to insert

  const insertedArticles = await tx
    .insert(articlesTable)
    .values(
      articles.map((article) => ({
        feedId,
        title: article.title,
        url: article.url,
        description: article.description,
        content: article.content,
        guid: article.guid,
        author: article.author,
        publishedAt: article.publishedAt,
      })),
    )
    .onConflictDoNothing()
    .returning();

  return insertedArticles.sort((a, b) => {
    const dateA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
    const dateB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
    return dateB - dateA; // Sort in descending order
  });
}
