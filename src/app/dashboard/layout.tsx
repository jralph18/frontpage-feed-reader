import { getAllFeeds } from "@/features/feed/services/get-feeds";
import Sidebar from "@/components/layout/Sidebar";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let feeds = await getAllFeeds();
  return (
    <div className="flex h-screen pt-(--navbar-height)">
      <Sidebar feeds={feeds} />
      {children}
    </div>
  );
}
