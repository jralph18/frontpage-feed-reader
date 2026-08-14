import type { TimelineArticle } from "@/features/timeline/services/get-timeline-articles";
import TimelineItem from "@/features/timeline/components/TimelineItem";

const Timeline = ({ articles }: { articles: TimelineArticle[] }) => {
  return (
    <div className="timeline">
      <ul className="flex flex-col overflow-auto">
        {articles?.map((article) => (
          <li key={article.id} className="flex flex-col gap-4">
            <TimelineItem article={article} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Timeline;
