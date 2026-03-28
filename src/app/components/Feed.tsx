"use client";

import { useState, useEffect } from "react";
import { FeedValidationResult } from "../api/feed/types";
import FeedCard from "./FeedCard";

const Feed = () => {
  const [feeds, setFeeds] = useState<FeedValidationResult[]>([]);
  const [urlInput, setUrlInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [editingFeed, setEditingFeed] = useState<string | null>(null);

  useEffect(() => {
    const fetchFeeds = async () => {
      try {
        const res = await fetch("/api/feed", {
          method: "GET",
        });
        const data = await res.json();
        if (res.ok) {
          setFeeds(data);
        } else {
          setError("Failed to load feeds");
        }
      } catch (err) {
        setError("Failed to load feeds");
      }
    };
    fetchFeeds();
  }, []);

  const handleAddFeed = async () => {
    setLoading(true);
    const res = await fetch("/api/feed", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ feedUrl: urlInput }),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed to validate feed");
    } else {
      setError(null);
      setFeeds((prev) => [...prev, data]);
      setUrlInput("");
    }
    setLoading(false);
  };

  const handleEditFeed = (id: string, newTitle: string) => {
    const editedFeeds = feeds.map((feed) => {
      if (id === feed.id) {
        return { ...feed, title: newTitle };
      }
      return feed;
    });
    setFeeds(editedFeeds);
  };

  const handleDeleteFeed = async (id: string) => {
    try {
      const res = await fetch("/api/feed", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feedId: id }),
      });

      if (res.ok) {
        setError(null);
        const filteredFeeds = feeds.filter((feed) => feed.id !== id);
        setFeeds(filteredFeeds);
      }
    } catch (err) {
      setError("Failed to delete feed");
      return;
    }
  };

  return (
    <div className="flex flex-col overflow-hidden">
      <div className="border-border border-b p-6 flex items-center gap-4">
        <input
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          type="text"
          placeholder="Enter feed URL"
          className="border border-border p-2 w-1/2 rounded-lg bg-bg-secondary"
        />
        <button
          className="text-text-secondary px-4 py-2 cursor-pointer border border-border rounded-lg hover:bg-gray-200"
          onClick={handleAddFeed}
          disabled={loading}
        >
          {loading ? "Validating..." : "Add Feed"}
        </button>
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </div>
      <section className="overflow-auto">
        <h1 className="mt-4 ml-4 uppercase text-sm font-semibold text-text-secondary">
          All Feeds
        </h1>
        {feeds.length === 0 && <p>No feeds added yet.</p>}
        <ul className="flex flex-col overflow-auto">
          {feeds?.map((feed) => (
            <li key={feed.id} className="flex flex-col gap-4">
              <FeedCard
                id={feed.id}
                title={feed.title}
                description={feed.description}
                icon={feed.icon}
                isEditing={editingFeed === feed.id}
                setIsEditing={setEditingFeed}
                editFeed={handleEditFeed}
                deleteFeed={handleDeleteFeed}
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default Feed;
