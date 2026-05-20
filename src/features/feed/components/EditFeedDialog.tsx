// import { FEED_CATEGORIES, FeedCategory } from "@/features/feed/types";
// import { FeedSubscription } from "@/db/schema";
// import { Button } from "@/components/ui/button";

// const EditFeedDialog = ({
//   feed,
//   closeDialog,
//   submitHandler,
// }: {
//   feed: FeedSubscription;
//   submitHandler: (e: React.SubmitEvent<HTMLFormElement>) => void;
//   closeDialog: () => void;
// }) => {
//   return (
//     <div className="fixed inset-0 z-20 bg-black/50 flex items-center justify-center">
//       <div className="bg-white rounded-lg p-5 w-full max-w-md">
//         <h2 className="mb-4 text-lg text-base font-bold">Edit Feed</h2>
//         <form onSubmit={submitHandler} className="flex flex-col gap-4">
//           <div className="flex flex-col gap-1">
//             <label
//               htmlFor="feed-title"
//               className="text-sm text-text-secondary font-semibold"
//             >
//               Feed Title
//             </label>
//             <input
//               type="text"
//               id="feed-title"
//               name="title"
//               defaultValue={feed.title}
//               className="border border-border rounded-md p-2"
//             />
//           </div>
//           <div className="flex flex-col gap-1">
//             <label
//               htmlFor="feed-category"
//               className="text-sm text-text-secondary font-semibold"
//             >
//               Feed Category
//             </label>
//             <select
//               id="feed-category"
//               name="category"
//               defaultValue={feed.category as FeedCategory}
//               className="border border-border rounded-md p-2"
//             >
//               {FEED_CATEGORIES.map((category) => (
//                 <option key={category} value={category}>
//                   {category}
//                 </option>
//               ))}
//             </select>
//           </div>
//           <div className="flex justify-end gap-2 mt-4">
//             <Button variant="outline" type="submit">
//               Save
//             </Button>
//             <Button variant="destructive" type="button" onClick={closeDialog}>
//               Cancel
//             </Button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default EditFeedDialog;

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
import { FEED_CATEGORIES, FeedCategory } from "@/features/feed/types";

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
      <AlertDialogContent>
        <form onSubmit={editHandler} className="flex flex-col">
          <AlertDialogHeader>
            <AlertDialogTitle>Edit Feed</AlertDialogTitle>
            <div className="mt-2 flex flex-col gap-3">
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
