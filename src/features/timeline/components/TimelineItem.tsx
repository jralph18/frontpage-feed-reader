import type { TimelineArticle } from "@/features/timeline/services/get-timeline-articles";
import CategoryTag from "@/features/feed/components/CategoryTag";
import { getTimestamp } from "@/lib/utils/get-timestamp";

const TimelineItem = ({ article }: { article: TimelineArticle }) => {
  return (
    <div className="flex flex-col gap-1 border-b border-border px-10 py-5">
      <div className="flex items-center gap-1">
        {article.feed.icon && (
          <img
            src={article.feed.icon}
            alt={`${article.feed.title} icon`}
            className="w-4 h-4 rounded"
          />
        )}
        <h4 className="text-xs text-text-tertiary font-semibold">
          <a
            href={article.feed.siteUrl ?? undefined}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {article.feed.title}
          </a>
        </h4>
        {article.publishedAt && (
          <span className="text-xs text-text-tertiary">
            &middot; {getTimestamp(article.publishedAt)}
          </span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <h2 className="text-base font-semibold">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {article.title}
          </a>
        </h2>
        {/* <div className="flex gap-1">
          <button
            className="text-text-secondary cursor-pointer hover:bg-bg-tertiary p-1 rounded-full"
            onClick={handleMenuClick}
            ref={refs.setReference}
          >
            <EllipsisVertical size={16} />
          </button>
        </div> */}
      </div>
      <p className="text-text-secondary text-sm">
        {article.description || "No description"}
      </p>
      <CategoryTag category={article.feed.category} />
    </div>
  );
};

export default TimelineItem;
