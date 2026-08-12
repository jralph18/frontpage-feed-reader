import { FeedCategory, feedColorVariants } from "@/features/feed/types/feed";

const CategoryTag = ({ category }: { category: FeedCategory }) => {
  return (
    <span
      className={`inline-block w-fit text-xs font-semibold p-1 rounded ${feedColorVariants[category]}`}
    >
      {category}
    </span>
  );
};

export default CategoryTag;
