"use client";

import { useState } from "react";
import {
  useFloating,
  autoUpdate,
  offset,
  flip,
  shift,
} from "@floating-ui/react";
import {
  Pencil,
  Trash2,
  EllipsisVertical,
  CircleCheck,
  CircleAlert,
  CircleX,
} from "lucide-react";
import CategoryTag from "@/features/feed/components/CategoryTag";
import { FeedSubscription } from "@/db/schema";
import Portal from "@/components/Portal";
import { getTimestamp } from "@/lib/utils/get-timestamp";
import { getFeedHealthStatus } from "@/features/feed/lib/get-feed-health-status";

interface FeedCardProps {
  feed: FeedSubscription;
  setActiveDialog: (dialog: "edit" | "delete" | null) => void;
  setTargetFeed: (feed: FeedSubscription | null) => void;
}

const FeedCard = ({ feed, setActiveDialog, setTargetFeed }: FeedCardProps) => {
  const { id, title, description, icon, category } = feed;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { refs, floatingStyles } = useFloating({
    middleware: [offset({ crossAxis: 40 }), flip(), shift()],
    whileElementsMounted: autoUpdate,
  });

  const handleMenuClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMenuOpen((prev) => !prev);
  };

  const getHealthStatusBar = () => {
    const healthStatus = getFeedHealthStatus(
      feed.lastFetchSuccessful,
      feed.lastFetchedAt,
    );
    // TODO: Extract status colors and icons to a separate config for better maintainability
    const statusColors = {
      active: "text-green-500",
      stale: "text-yellow-500",
      error: "text-red-500",
    };
    const statusIcons = {
      active: <CircleCheck size={16} />,
      stale: <CircleAlert size={16} />,
      error: <CircleX size={16} />,
    };
    return (
      <div className={`flex items-center mt-2 ${statusColors[healthStatus]}`}>
        {statusIcons[healthStatus]}
        <span className="text-sm ml-1">Feed is {healthStatus}</span>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-1 border-b border-border px-10 py-5">
      <div className="flex items-center gap-1">
        {icon && (
          <img src={icon} alt={`${title} icon`} className="w-4 h-4 rounded" />
        )}
        <h4 className="text-xs text-text-tertiary font-semibold">{title}</h4>
        {feed.lastFetchSuccessful && (
          <span className="text-xs text-text-tertiary">
            &middot; {getTimestamp(feed.lastFetchedAt)}
          </span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <h2 className="text-base font-semibold">{title}</h2>
        <div className="flex gap-1">
          <button
            className="text-text-secondary cursor-pointer hover:bg-bg-tertiary p-1 rounded-full"
            onClick={handleMenuClick}
            ref={refs.setReference}
          >
            <EllipsisVertical size={16} />
          </button>
        </div>
      </div>
      <p className="text-text-secondary text-sm">
        {description || "No feed description"}
      </p>
      <CategoryTag category={category} />
      {getHealthStatusBar()}
      {isMenuOpen && (
        <Portal>
          <div
            className="fixed inset-0 z-20"
            onClick={() => setIsMenuOpen(false)}
          >
            <div
              className="bg-bg-primary border border-border rounded shadow-lg p-2 flex flex-col gap-2"
              onClick={(e) => e.stopPropagation()}
              ref={refs.setFloating}
              style={floatingStyles}
            >
              <button
                className="flex items-center gap-1 text-sm text-text-secondary hover:bg-bg-secondary p-1 rounded"
                onClick={() => {
                  setIsMenuOpen(false);
                  setTargetFeed(feed);
                  setActiveDialog("edit");
                }}
              >
                <Pencil size={14} />
                Edit
              </button>
              <button
                className="flex items-center gap-1 text-sm text-red-500 hover:bg-red-100 p-1 rounded"
                onClick={() => {
                  setIsMenuOpen(false);
                  setTargetFeed(feed);
                  setActiveDialog("delete");
                }}
              >
                <Trash2 size={14} />
                Delete
              </button>
            </div>
          </div>
        </Portal>
      )}
    </div>
  );
};

export default FeedCard;
