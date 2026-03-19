"use client";

import { useState } from "react";
import { FeedValidationResult, validateFeed } from "../utils/validateFeed";

const Articles = () => {
  const [feeds, setFeeds] = useState<FeedValidationResult[]>([]);
  const [urlInput, setUrlInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    const res = await fetch("/api/feed", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: urlInput }),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed to validate feed");
    } else {
      setError(null);
      setFeeds((prev) => [...prev, data]);
    }
  };

  return (
    <div className="articles">
      <input
        value={urlInput}
        onChange={(e) => setUrlInput(e.target.value)}
        type="text"
        placeholder="Enter feed URL"
        className="border p-2 w-full mb-4"
      />
      <button
        className="bg-blue-500 text-white px-4 py-2 cursor-pointer border border-white rounded"
        onClick={handleSubmit}
      >
        Validate Feed
      </button>
      {error && <p className="text-red-500 mt-2">{error}</p>}
      <h1 className="mt-4">My Feeds</h1>
      {feeds.length === 0 && <p>No feeds added yet.</p>}
      <ul className="m-4 flex flex-col gap-4">
        {feeds?.map((feed, index) => (
          <li key={index} className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              {feed.icon && (
                <img
                  src={feed.icon}
                  alt={`${feed.title} icon`}
                  className="w-6 h-6 rounded"
                />
              )}
              <h2>{feed.title}</h2>
            </div>
            <p>{feed.description || "No feed description"}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Articles;
