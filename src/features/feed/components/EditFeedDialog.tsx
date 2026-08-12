import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { FeedSubscription } from "@/db/schema";
import { FEED_CATEGORIES, FeedCategory } from "@/features/feed/types/feed";

const EditFeedDialog = ({
  feed,
  editHandler,
  cancelHandler,
}: {
  feed: FeedSubscription;
  editHandler: (e: React.SubmitEvent<HTMLFormElement>) => void;
  cancelHandler: () => void;
}) => {
  return (
    <AlertDialog open={true}>
      <AlertDialogContent aria-describedby="edit-dialog-description">
        <form onSubmit={editHandler} className="flex flex-col">
          <AlertDialogHeader>
            <AlertDialogTitle>Edit Feed</AlertDialogTitle>
            <div
              id="edit-dialog-description"
              className="mt-2 flex flex-col gap-3"
            >
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="feed-title"
                  className="text-sm text-text-secondary font-semibold"
                >
                  Feed Title
                </label>
                <input
                  type="text"
                  id="feed-title"
                  name="title"
                  defaultValue={feed.title}
                  className="border border-border rounded-md px-2 py-1"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="feed-category"
                  className="text-sm text-text-secondary font-semibold"
                >
                  Feed Category
                </label>
                <select
                  id="feed-category"
                  name="category"
                  defaultValue={feed.category as FeedCategory}
                  className="border border-border rounded-md px-2 py-1"
                >
                  {FEED_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={cancelHandler}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction type="submit">Save</AlertDialogAction>
          </AlertDialogFooter>
        </form>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default EditFeedDialog;
