// components/Sidebar.tsx
import Image from "next/image";

import { FeedSubscription } from "@/db/schema";
import { FEED_CATEGORIES, FeedCategory } from "@/features/feed/types";

const groupFeedsByCategory = (feeds: FeedSubscription[]) => {
  const grouped: Partial<Record<FeedCategory, FeedSubscription[]>> = {};
  feeds.forEach((feed) => {
    const category = feed.category || "Uncategorized";
    if (!grouped[category]) {
      grouped[category] = [];
    }
    grouped[category].push(feed);
  });
  return grouped;
};

const Sidebar = ({ feeds }: { feeds: FeedSubscription[] }) => {
  const feedsByCategory = groupFeedsByCategory(feeds);
  return (
    <aside className="fixed w-(--sidebar-width) h-full bg-bg-secondary p-6 border-border border-r">
      <div className="flex flex-col gap-2 mb-6">
        <span className="text-sm text-text-secondary font-semibold">
          All Items
        </span>
        <span className="text-sm text-text-secondary font-semibold">Saved</span>
      </div>
      <div className="flex flex-col gap-2">
        <h4 className="uppercase text-text-tertiary text-xs font-semibold">
          Categories
        </h4>
        <ul className="flex flex-col gap-2">
          {FEED_CATEGORIES.filter(
            (category) => feedsByCategory[category]?.length
          ).map((category) => {
            const categoryFeeds = feedsByCategory[category];
            return (
              <li key={category} className="text-sm">
                <h5 className="text-text-secondary">{category}</h5>
                <ul className="flex flex-col gap-2 mt-2">
                  {categoryFeeds?.map((feed) => (
                    <li
                      key={feed.id}
                      className="text-text-tertiary pl-2 flex gap-2 items-center"
                    >
                      {feed.icon && (
                        <img
                          src={feed.icon}
                          alt={`${feed.title} icon`}
                          width={16}
                          height={16}
                          className="w-4 h-4 inline-block rounded"
                        />
                      )}
                      {feed.title}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
