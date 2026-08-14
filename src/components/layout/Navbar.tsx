"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

const Navbar = () => {
  const pathname = usePathname();
  const selectedClasses = "text-text-primary bg-bg-tertiary cursor-auto";
  const unselectedClasses = "text-text-tertiary";
  return (
    <nav className="bg-bg-primary px-4 border-b border-border fixed top-0 z-10 h-(--navbar-height) w-full">
      <div className="h-full flex justify-between items-center px-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center">
            <Image
              src="/images/icon.svg"
              alt="FrontPage Logo"
              width={24}
              height={24}
              className="w-6 h-6 inline-block mr-2"
            />
            <span className="text-lg font-bold">FrontPage</span>
          </div>
          <div>
            <a
              href="/dashboard"
              className={`px-3 py-2 rounded-lg ${
                pathname === "/dashboard" ? selectedClasses : unselectedClasses
              }`}
            >
              Home
            </a>
            <a
              href="/dashboard/feed"
              className={`px-3 py-2 rounded-lg ${
                pathname.startsWith("/dashboard/feed")
                  ? selectedClasses
                  : unselectedClasses
              }`}
            >
              Feeds
            </a>
            <a
              href="/digest"
              className={`px-3 py-2 rounded-lg ${
                pathname.startsWith("/digest")
                  ? selectedClasses
                  : unselectedClasses
              }`}
            >
              Digest
            </a>
            <a
              href="/discover"
              className={`px-3 py-2 rounded-lg ${
                pathname.startsWith("/discover")
                  ? selectedClasses
                  : unselectedClasses
              }`}
            >
              Discover
            </a>
          </div>
        </div>
        <div className="flex justify-center items-center gap-2">
          <input
            className="bg-bg-secondary border border-border rounded-md px-3 py-1"
            placeholder="Search articles..."
          ></input>
          <Button variant="outline" size="icon">
            <Plus className="text-text-secondary" />
          </Button>
          <Button size="icon" className="rounded-full">
            G
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
