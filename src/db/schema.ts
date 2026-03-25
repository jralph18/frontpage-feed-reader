import {
  pgTable,
  uuid,
  boolean,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const feedsTable = pgTable(
  "feeds",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    title: text("title").notNull(),
    feedUrl: text("feedUrl").notNull(),
    siteUrl: text("siteUrl"),
    description: text("description"),
    icon: text("icon"),

    isActive: boolean("isActive").notNull().default(true),

    createdAt: timestamp("createdAt", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updatedAt", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [uniqueIndex("feeds_feed_url_unique_idx").on(t.feedUrl)]
);

// TODO: add articles table
// export const articlesTable = pgTable("articles", {
//     id: uuid("id").primaryKey().defaultRandom(),

// });
