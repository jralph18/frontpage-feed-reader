"use client";

import { useState } from "react";

interface FeedProps {
  id: string;
  title: string;
  description?: string;
  icon?: string;
  isEditing: boolean;
  setIsEditing: (id: string | null) => void;
  editFeed: (id: string, newTitle: string) => void;
  deleteFeed: (id: string) => void;
}

const Feed = ({
  id,
  title,
  description,
  icon,
  isEditing,
  setIsEditing,
  editFeed,
  deleteFeed,
}: FeedProps) => {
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
    <>
      <div className="flex items-center gap-2">
        {icon && (
          <img src={icon} alt={`${title} icon`} className="w-6 h-6 rounded" />
        )}
        <h2>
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
        <div className="flex gap-2">
          <button
            className="ml-auto text-sm cursor-pointer border border-gray-400 rounded px-2 py-1 hover:bg-gray-200"
            onClick={setIsEditing.bind(null, id)}
          >
            Edit Title
          </button>
          <button
            className="ml-auto text-sm cursor-pointer border border-gray-400 rounded px-2 py-1 hover:bg-gray-200"
            onClick={deleteFeed.bind(null, id)}
          >
            Delete
          </button>
        </div>
      </div>
      <p>{description || "No feed description"}</p>
    </>
  );
};

export default Feed;
