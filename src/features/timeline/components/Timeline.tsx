"use client";

import { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";

import { getTimelineArticles } from "@/features/timeline/services/get-timeline-articles";
import type { TimelineArticle } from "@/features/timeline/services/get-timeline-articles";
import TimelineItem from "@/features/timeline/components/TimelineItem";

interface TimelineProps {
  initialArticles: TimelineArticle[];
  initialCursor?: string;
}

const NUMBER_OF_ARTICLES_TO_FETCH = 10;

const Timeline = ({ initialArticles = [], initialCursor }: TimelineProps) => {
  const [articles, setArticles] = useState<TimelineArticle[]>(initialArticles);
  const [cursor, setCursor] = useState<string | undefined>(initialCursor);
  const { ref, inView } = useInView({
    rootMargin: "200px",
  });

  const loadMoreArticles = async () => {
    const newData = await getTimelineArticles({
      limit: NUMBER_OF_ARTICLES_TO_FETCH,
      cursor,
    });

    setArticles([...articles, ...newData.articles]);
    setCursor(newData.cursor);
  };

  useEffect(() => {
    if (inView && cursor) loadMoreArticles();
  }, [inView]);

  return (
    <div className="flex-1 flex flex-col gap-4">
      <ul className="flex flex-col overflow-auto">
        {articles?.map((article) => (
          <li key={article.id} className="flex flex-col gap-4">
            <TimelineItem article={article} />
          </li>
        ))}
        <div ref={ref} />
      </ul>
    </div>
  );
};

export default Timeline;
