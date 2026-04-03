"use client";

import { useState, useEffect } from "react";
import FeedCard from "./FeedCard";
import { FeedSubscription } from "@/src/db/schema";
import Portal from "./Portal";
import EditFeedModal from "./EditFeedModal";

const Feed = () => {
  const [feeds, setFeeds] = useState<FeedSubscription[]>([]);
  const [urlInput, setUrlInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [editingFeed, setEditingFeed] = useState<FeedSubscription | null>(null);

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
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/feed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feedUrl: urlInput }),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }

      const data = await res.json();
      setFeeds((prev) => [...prev, data]);
      setUrlInput("");
    } catch (err) {
      console.error("Error adding feed:", err);
      setError("Failed to add feed");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteFeed = async (id: string) => {
    try {
      const res = await fetch("/api/feed", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feedId: id }),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }

      setError(null);
      const filteredFeeds = feeds.filter((feed) => feed.id !== id);
      setFeeds(filteredFeeds);
    } catch (err) {
      console.error("Error deleting feed:", err);
      setError("Failed to delete feed");
    }
  };

  const handleEditModalSubmit = async (
    e: React.SubmitEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const formJson = {
      feedId: editingFeed!.id,
      updatedFields: Object.fromEntries(formData),
    };

    try {
      const res = await fetch("/api/feed", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formJson),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }

      const updatedFeed = await res.json();
      const editedFeeds = feeds.map((feed) => {
        if (updatedFeed.id === feed.id) {
          return { ...updatedFeed };
        }
        return feed;
      });
      setFeeds(editedFeeds);
    } catch (err) {
      console.error("Error editing feed:", err);
      setError("Failed to edit feed");
    } finally {
      setEditingFeed(null);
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
                feed={feed}
                setIsEditing={setEditingFeed}
                deleteFeed={handleDeleteFeed}
              />
            </li>
          ))}
          ;
        </ul>
      </section>
      {editingFeed && (
        <Portal>
          <EditFeedModal
            feed={editingFeed}
            closeModal={() => setEditingFeed(null)}
            submitHandler={handleEditModalSubmit}
          />
        </Portal>
      )}
    </div>
  );
};

export default Feed;
