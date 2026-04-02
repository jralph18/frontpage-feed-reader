"use client";

import { useState } from "react";
import ReactDOM from "react-dom";
import { Pencil, Trash2, EllipsisVertical } from "lucide-react";
import CategoryTag from "@/src/app/components/CategoryTag";
import { FeedSubscription } from "@/src/db/schema";
import Portal from "./Portal";

interface FeedCardProps {
  feed: FeedSubscription;
  isEditing: boolean;
  setIsEditing: (id: string | null) => void;
  editFeed: (id: string, newTitle: string) => void;
  deleteFeed: (id: string) => void;
}

const FeedCard = ({
  feed,
  isEditing,
  setIsEditing,
  editFeed,
  deleteFeed,
}: FeedCardProps) => {
  const { id, title, description, icon, category } = feed;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [editedTitle, setEditedTitle] = useState(title);
  const [menuLocation, setMenuLocation] = useState({ x: 0, y: 0 });

  // const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   setEditedTitle(e.target.value);
  // };

  const handleKeyDown = async (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const trimmedTitle = editedTitle.trim();
      if (trimmedTitle === "" || trimmedTitle === title) {
        setEditedTitle(title);
      } else if (trimmedTitle !== title) {
        editFeed(id, trimmedTitle);
      }
      setIsEditing(null);
    } else if (e.key === "Escape") {
      setEditedTitle(title);
      setIsEditing(null);
    }
  };

  const handleMenuClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Calculate menu position based on click coordinates
    setMenuLocation({ x: e.clientX, y: e.clientY });
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <div className="flex flex-col gap-1 border-b border-border px-10 py-5">
      <div className="flex items-center gap-1">
        {icon && (
          <img src={icon} alt={`${title} icon`} className="w-4 h-4 rounded" />
        )}
        <h4 className="text-xs text-text-tertiary font-semibold">{title}</h4>
      </div>
      <div className="flex items-center gap-4">
        <h2 className="text-base font-semibold">
          {isEditing ? (
            <input
              type="text"
              autoFocus
              placeholder={title}
              onKeyDown={handleKeyDown}
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              className="border"
            ></input>
          ) : (
            title
          )}
        </h2>
        <div className="flex gap-1">
          <button
            className="text-text-secondary cursor-pointer hover:bg-bg-tertiary p-1 rounded-full"
            onClick={handleMenuClick}
          >
            <EllipsisVertical size={16} />
          </button>
        </div>
      </div>
      <p className="text-text-secondary text-sm">
        {description || "No feed description"}
      </p>
      <CategoryTag category={category} />
      {isMenuOpen && (
        <Portal>
          <div
            className="fixed inset-0 z-20"
            onClick={() => setIsMenuOpen(false)}
          >
            <div
              className="absolute bg-bg-primary border border-border rounded shadow-lg p-2 flex flex-col gap-2"
              style={{
                top: menuLocation.y + "px",
                left: menuLocation.x + "px",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="flex items-center gap-1 text-sm text-text-secondary hover:bg-bg-secondary p-1 rounded"
                onClick={() => {
                  setIsEditing(id);
                  setIsMenuOpen(false);
                }}
              >
                <Pencil size={14} />
                Edit
              </button>
              <button
                className="flex items-center gap-1 text-sm text-red-500 hover:bg-red-100 p-1 rounded"
                onClick={() => {
                  deleteFeed(id);
                  setIsMenuOpen(false);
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
