// components/Sidebar.tsx
import { getAllFeeds } from "@/src/server/feed/get-feeds";

const Sidebar = async () => {
  const feeds = await getAllFeeds();
  return (
    <aside className="fixed w-(--sidebar-width) h-full bg-bg-secondary p-6 border-border border-r">
      <div className="flex flex-col gap-2 mb-6">
        <span className="text-sm text-text-secondary font-semibold">
          All Items
        </span>
        <span className="text-sm text-text-secondary font-semibold">Saved</span>
      </div>
      <div className="flex flex-col gap-2">
        <h6 className="uppercase text-text-tertiary text-xs font-semibold">
          Categories
        </h6>
        <ul className="flex flex-col gap-2">
          {feeds.map((feed) => (
            <li key={feed.id} className="text-sm text-text-secondary">
              {feed.title}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
