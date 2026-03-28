import Feed from "@/src/app/components/Feed";

export default async function Home() {
  return (
    <main className="flex h-full flex-1 ml-(--sidebar-width)">
      <div className="flex-1 h-full bg-bg-primary text-text-primary">
        <Feed />
      </div>
    </main>
  );
}
