import Feed from "@/features/feed/components/Feed";
import Sidebar from "@/components/layout/Sidebar";
import { getAllFeeds } from "@/features/feed/services/get-feeds";

export default async function Home() {
  let feeds = await getAllFeeds();
  return (
    <div className="flex h-screen pt-(--navbar-height)">
      <Sidebar feeds={feeds} />
      <main className="flex h-full flex-1 ml-(--sidebar-width)">
        <div className="flex flex-1 bg-bg-primary text-text-primary">
          <Feed initialFeeds={feeds} />
        </div>
      </main>
    </div>
  );
}
