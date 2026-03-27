import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { eq } from "drizzle-orm";
import { feedsTable } from "./db/schema";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL!,
});
const db = drizzle({ client: pool });

async function main() {
  const feed: typeof feedsTable.$inferInsert = {
    title: "The Cloudflare Blog",
    description:
      "Get the latest news on how products at Cloudflare are built, technologies used, and join the teams helping to build a better Internet.",
    icon: "https://blog.cloudflare.com/favicon.png",
  };

  await db.insert(feedsTable).values(feed);
  console.log("New feed created!");
  const feeds = await db.select().from(feedsTable);
  console.log("Getting all feeds from the database: ", feeds);

  await db
    .update(feedsTable)
    .set({
      description:
        "Get the latest news on how products at Cloudflare are built, technologies used, and join the teams helping to build a better Internet. Updated description.",
    })
    .where(eq(feedsTable.title, feed.title));
  console.log("Feed info updated!");
  await db.delete(feedsTable).where(eq(feedsTable.title, feed.title));
  console.log("Feed deleted!");
}
main();
