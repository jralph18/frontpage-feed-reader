"use client";

import { useState, useEffect } from "react";
import FeedCard from "@/features/feed/components/FeedCard";
import { FeedSubscription } from "@/db/schema";
import Portal from "@/components/Portal";
import EditFeedDialog from "@/features/feed/components/EditFeedDialog";
import DeleteFeedDialog from "@/features/feed/components/DeleteFeedDialog";
import { toast } from "sonner";
import { getDefaultErrorMessage } from "@/features/feed/lib/errors";
import { ApiError } from "@/features/feed/lib/errors";

const Feed = ({ initialFeeds }: { initialFeeds: FeedSubscription[] }) => {
  const [feeds, setFeeds] = useState<FeedSubscription[]>(() => initialFeeds);
  const [urlInput, setUrlInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [targetFeed, setTargetFeed] = useState<FeedSubscription | null>(null);
  const [activeDialog, setActiveDialog] = useState<"edit" | "delete" | null>(
    null,
  );

  // useEffect(() => {
  //   const fetchFeeds = async () => {
  //     try {
  //       const res = await fetch("/api/feed", {
  //         method: "GET",
  //       });
  //       const data = await res.json();
  //       if (!res.ok) {
  //         throw new Error(data.message || "Failed to fetch feeds");
  //       }
  //       setFeeds(data);
  //     } catch (err) {
  //       console.error("Error fetching feeds:", err);
  //       setError({
  //         title: "Error Loading Feeds",
  //         description:
  //           "An error occurred while fetching feeds. Check your connection and try again.",
  //       });
  //     }
  //   };
  //   fetchFeeds();
  // }, []);

  const handleAddFeed = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/feed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feedUrl: urlInput }),
      });
      console.log(res);
      if (!res.ok) {
        throw new ApiError(res.status, `HTTP error! Status: ${res.status}`);
      }

      const data = await res.json();
      data.lastFetchedAt = data.lastFetchedAt && new Date(data.lastFetchedAt);
      data.createdAt = data.createdAt && new Date(data.createdAt);
      data.updatedAt = data.updatedAt && new Date(data.updatedAt);

      setFeeds((prev) => [data, ...prev]);
      setUrlInput("");
      toast.success("Feed added successfully");
    } catch (err) {
      console.error("Error adding feed:", err);
      let statusCode = 500;
      if (err instanceof ApiError) {
        statusCode = err.statusCode;
      }
      toast.error(`Failed to add feed. ${getDefaultErrorMessage(statusCode)}`);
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
        toast.error(getDefaultErrorMessage(res.status));
        throw new ApiError(res.status, `HTTP error! Status: ${res.status}`);
      }
      const filteredFeeds = feeds.filter((feed) => feed.id !== id);
      setFeeds(filteredFeeds);
      toast.success("Feed deleted successfully");
    } catch (err) {
      console.error("Error deleting feed:", err);
      let statusCode = 500;
      if (err instanceof ApiError) {
        statusCode = err.statusCode;
      }
      toast.error(
        `Failed to delete feed. ${getDefaultErrorMessage(statusCode)}`,
      );
    } finally {
      setActiveDialog(null);
      setTargetFeed(null);
    }
  };

  const handleEditModalSubmit = async (
    e: React.SubmitEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const formJson = {
      feedId: targetFeed!.id,
      updatedFields: Object.fromEntries(formData),
    };

    try {
      const res = await fetch("/api/feed", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formJson),
      });

      if (!res.ok) {
        throw new ApiError(res.status, `HTTP error! Status: ${res.status}`);
      }

      const updatedFeed = await res.json();
      updatedFeed.lastFetchedAt =
        updatedFeed.lastFetchedAt && new Date(updatedFeed.lastFetchedAt);
      updatedFeed.createdAt =
        updatedFeed.createdAt && new Date(updatedFeed.createdAt);
      updatedFeed.updatedAt =
        updatedFeed.updatedAt && new Date(updatedFeed.updatedAt);

      const editedFeeds = feeds.map((feed) => {
        if (updatedFeed.id === feed.id) {
          return { ...updatedFeed };
        }
        return feed;
      });
      setFeeds(editedFeeds);
      toast.success("Feed updated successfully");
    } catch (err) {
      console.error("Error editing feed:", err);
      let statusCode = 500;
      if (err instanceof ApiError) {
        statusCode = err.statusCode;
      }
      toast.error(`Failed to edit feed. ${getDefaultErrorMessage(statusCode)}`);
    } finally {
      setActiveDialog(null);
      setTargetFeed(null);
    }
  };

  return (
    <div className="w-full flex flex-col overflow-hidden relative">
      <div className="fixed w-full h-[90px] bg-white border-border border-b p-6 flex items-center gap-4">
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
      </div>
      <section className="pt-[90px] overflow-auto">
        <h1 className="mt-4 ml-4 uppercase text-sm font-semibold text-text-secondary">
          All Feeds
        </h1>
        {feeds.length === 0 && <p>No feeds added yet.</p>}
        <ul className="flex flex-col overflow-auto">
          {feeds?.map((feed) => (
            <li key={feed.id} className="flex flex-col gap-4">
              <FeedCard
                feed={feed}
                setActiveDialog={setActiveDialog}
                setTargetFeed={setTargetFeed}
              />
            </li>
          ))}
        </ul>
      </section>
      {activeDialog && (
        <Portal>
          {activeDialog === "edit" ? (
            <EditFeedDialog
              feed={targetFeed!}
              cancelHandler={() => {
                setActiveDialog(null);
                setTargetFeed(null);
              }}
              editHandler={handleEditModalSubmit}
            />
          ) : (
            <DeleteFeedDialog
              feedTitle={targetFeed!.title}
              deleteHandler={() => handleDeleteFeed(targetFeed!.id)}
              cancelHandler={() => {
                setActiveDialog(null);
                setTargetFeed(null);
              }}
            />
          )}
        </Portal>
      )}
    </div>
  );
};

export default Feed;
