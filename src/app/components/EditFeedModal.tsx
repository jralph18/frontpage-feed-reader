import { FEED_CATEGORIES, FeedCategory } from "@/src/lib/definitions";
import { FeedSubscription } from "@/src/db/schema";
import React from "react";

const EditFeedModal = ({
  feed,
  closeModal,
  submitHandler,
}: {
  feed: FeedSubscription;
  submitHandler: (e: React.SubmitEvent<HTMLFormElement>) => void;
  closeModal: () => void;
}) => {
  return (
    <div className="fixed inset-0 z-20 bg-black/50 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6">
        <h2>Edit Feed</h2>
        <form onSubmit={submitHandler} className="flex flex-col gap-4">
          <label htmlFor="feed-title">Feed Title:</label>
          <input
            type="text"
            id="feed-title"
            name="title"
            defaultValue={feed.title}
          />

          <label htmlFor="feed-category">Feed Category:</label>
          <select
            id="feed-category"
            name="category"
            defaultValue={feed.category as FeedCategory}
          >
            {FEED_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <div className="flex justify-end gap-2 mt-4">
            <button type="submit">Save</button>
            <button type="button" onClick={closeModal}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditFeedModal;
