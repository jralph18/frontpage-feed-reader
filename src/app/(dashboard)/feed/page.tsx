import Feed from "@/components/Feed";
import Sidebar from "@/components/Sidebar";
import { getAllFeeds } from "@/server/feed/get-feeds";

export default async function Home() {
  let feeds = await getAllFeeds();
  return (
    <div className="flex h-screen">
      <Sidebar feeds={feeds} />
      <main className="flex h-full flex-1 ml-(--sidebar-width)">
        <div className="flex-1 h-full bg-bg-primary text-text-primary">
          <Feed initialFeeds={feeds} />
        </div>
      </main>
    </div>
  );
}
