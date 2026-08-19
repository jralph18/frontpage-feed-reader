"use client";

import { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { Loader } from "lucide-react";

import type { TimelineArticle } from "@/features/timeline/services/get-timeline-articles";
import TimelineItem from "@/features/timeline/components/TimelineItem";
import { ApiError } from "@/lib/errors";
import { Button } from "@/components/ui/button";

interface TimelineProps {
  initialArticles: TimelineArticle[];
  initialCursor: string | null;
}

const NUMBER_OF_ARTICLES_TO_FETCH = 20;
type LoadingState = "none" | "loading" | "error";

const Timeline = ({ initialArticles = [], initialCursor }: TimelineProps) => {
  const [articles, setArticles] = useState<TimelineArticle[]>(initialArticles);
  const [cursor, setCursor] = useState<string | null>(initialCursor);
  const { ref, inView } = useInView({
    rootMargin: "200px",
  });
  const [loadingState, setLoadingState] = useState<LoadingState>("none");

  const loadMoreArticles = async () => {
    if (!cursor || loadingState !== "none") return;

    setLoadingState("loading");

    try {
      const params = new URLSearchParams({
        limit: `${NUMBER_OF_ARTICLES_TO_FETCH}`,
        cursor,
      });
      const res = await fetch(`/api/timeline?${params.toString()}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        throw new ApiError(res.status, `HTTP error! Status: ${res.status}`);
      }

      const data = await res.json();

      setArticles((current) => [...current, ...data.articles]);
      setCursor(data.cursor);
      setLoadingState("none");
    } catch (err) {
      console.error("Error fetching articles: ", err);
      setLoadingState("error");
    }
  };

  useEffect(() => {
    if (inView && cursor && loadingState === "none") loadMoreArticles();
  }, [inView, cursor, loadingState]);

  return (
    <div className="flex-1 flex flex-col gap-4">
      <ul className="flex flex-col overflow-auto">
        {articles?.map((article) => (
          <li key={article.id} className="flex flex-col gap-4">
            <TimelineItem article={article} />
          </li>
        ))}
        {loadingState !== "none" && (
          <div className="my-3 flex-1 flex gap-3 justify-center items-center">
            {loadingState === "loading" ? (
              <Loader size={24} className="animate-spin" />
            ) : (
              <>
                <span>Error loading articles</span>
                <Button
                  onClick={() => {
                    setLoadingState("none");
                    loadMoreArticles();
                  }}
                >
                  Try again
                </Button>
              </>
            )}
          </div>
        )}
        <div ref={ref} />
      </ul>
    </div>
  );
};

export default Timeline;
