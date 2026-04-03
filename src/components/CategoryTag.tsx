import { FeedCategory } from "@/src/lib/definitions";

const colorVariants: Record<FeedCategory, string> = {
  Frontend: "bg-blue-200 text-blue-800",
  "AI & ML": "bg-green-200 text-green-800",
  "Backend & DevOps": "bg-gray-200 text-gray-800",
  "General Tech": "bg-indigo-200 text-indigo-800",
  News: "bg-orange-200 text-orange-800",
  Health: "bg-red-200 text-red-800",
  Business: "bg-yellow-200 text-yellow-800",
  Entertainment: "bg-purple-200 text-purple-800",
  Sports: "bg-pink-200 text-pink-800",
  Uncategorized: "bg-gray-200 text-gray-800",
};

const CategoryTag = ({ category }: { category: FeedCategory }) => {
  return (
    <span
      className={`inline-block w-fit text-xs font-semibold p-1 rounded ${colorVariants[category]}`}
    >
      {category}
    </span>
  );
};

export default CategoryTag;
