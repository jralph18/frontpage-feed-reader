"use client";

import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";

interface FeedCardProps {
  id: string;
  title: string;
  description?: string;
  icon?: string;
  isEditing: boolean;
  setIsEditing: (id: string | null) => void;
  editFeed: (id: string, newTitle: string) => void;
  deleteFeed: (id: string) => void;
}

const FeedCard = ({
  id,
  title,
  description,
  icon,
  isEditing,
  setIsEditing,
  editFeed,
  deleteFeed,
}: FeedCardProps) => {
  const [editedTitle, setEditedTitle] = useState(title);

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
            className="ml-auto text-sm cursor-pointer border border-gray-400 rounded-full py-1 px-2 hover:bg-gray-200"
            onClick={setIsEditing.bind(null, id)}
          >
            <Pencil size={12} />
          </button>
          <button
            className="ml-auto text-sm cursor-pointer border border-gray-400 rounded-full px-2 py-1 hover:bg-gray-200"
            onClick={deleteFeed.bind(null, id)}
          >
            <Trash2 size={12} />
          </button>
        </div>
      </div>
      <p className="text-text-secondary text-sm">
        {description || "No feed description"}
      </p>
    </div>
  );
};

export default FeedCard;
