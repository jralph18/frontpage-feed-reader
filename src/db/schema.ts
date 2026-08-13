import {
  pgTable,
  uuid,
  boolean,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { InferSelectModel } from "drizzle-orm";
import { FeedCategory } from "@/features/feed/types/feed";

export const feedsTable = pgTable(
  "feeds",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    title: text("title").notNull(),
    feedUrl: text("feedUrl").notNull(),
    siteUrl: text("siteUrl"),
    description: text("description"),
    icon: text("icon"),
    category: text("category")
      .notNull()
      .default("Uncategorized")
      .$type<FeedCategory>(),

    lastFetchedAt: timestamp("lastFetchedAt", {
      withTimezone: true,
      mode: "date",
    })
      .notNull()
      .defaultNow(),
    lastFetchSuccessful: boolean("lastFetchSuccessful").notNull().default(true),
    lastFetchError: text("lastFetchError"),
    // This is the timestamp of the most recent article in the feed, used to determine if there are new articles when fetching
    lastUpdatedAt: timestamp("lastUpdatedAt", { withTimezone: true }),

    createdAt: timestamp("createdAt", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updatedAt", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [uniqueIndex("feeds_feed_url_unique_idx").on(t.feedUrl)],
);

// Type for SELECT results (contains all columns)
export type FeedSubscription = InferSelectModel<typeof feedsTable>;

export const articlesTable = pgTable(
  "articles",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    feedId: uuid("feedId")
      .notNull()
      .references(() => feedsTable.id, { onDelete: "cascade" }),

    title: text("title").notNull(),
    url: text("url").notNull(),
    description: text("description"),
    content: text("content"),
    guid: text("guid"),
    author: text("author"),
    publishedAt: timestamp("publishedAt", { withTimezone: true }),

    createdAt: timestamp("createdAt", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updatedAt", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    // Same feed cannot have multiple articles with the same guid or url
    uniqueIndex("articles_feed_guid_unique_idx").on(t.feedId, t.guid),
    uniqueIndex("articles_feed_url_unique_idx").on(t.feedId, t.url),
  ],
);

export type Article = InferSelectModel<typeof articlesTable>;
