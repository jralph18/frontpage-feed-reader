import Image from "next/image";
import Feed from "./components/Feed";
import Articles from "./components/Articles";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-1">
      <main className="flex min-h-screen flex-1">
        <div className="flex-1 h-full bg-bg-primary text-text-primary">
          <h1>Feed</h1>
          <Articles />
        </div>
      </main>
    </div>
  );
}
