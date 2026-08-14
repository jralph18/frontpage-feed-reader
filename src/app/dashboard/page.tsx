import { getTimelineArticles } from "@/features/timeline/services/get-timeline-articles";
import Timeline from "@/features/timeline/components/Timeline";

export default async function Home() {
  let articles = await getTimelineArticles({ limit: 50 });
  return (
    <div className="flex h-screen">
      <main className="flex h-full flex-1 ml-(--sidebar-width)">
        <div className="flex flex-1 bg-bg-primary text-text-primary">
          <Timeline articles={articles} />
        </div>
      </main>
    </div>
  );
}
