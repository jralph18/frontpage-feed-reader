import { getTimelineArticles } from "@/features/timeline/services/get-timeline-articles";
import Timeline from "@/features/timeline/components/Timeline";

export default async function Home() {
  const { articles, cursor } = await getTimelineArticles({ limit: 10 });
  return (
    <div className="flex h-screen w-full">
      <main className="flex h-full flex-1 ml-(--sidebar-width)">
        <div className="flex flex-1 bg-bg-primary text-text-primary">
          <Timeline initialArticles={articles} initialCursor={cursor} />
        </div>
      </main>
    </div>
  );
}
