import { createFeed } from "@/features/feed/services/create-feed";
import { getAllFeeds } from "@/features/feed/services/get-feeds";
import { deleteFeed } from "@/features/feed/services/delete-feed";
import { NextResponse } from "next/server";
import { updateFeed } from "@/features/feed/services/update-feed";

export async function POST(req: any) {
  try {
    const { feedUrl } = await req.json();
    const normalizedUrl = feedUrl?.trim();
    console.log(normalizedUrl);
    // Basic validation
    // TODO: More robust validation (e.g., check if it's a valid RSS/Atom feed URL)
    if (!normalizedUrl || !normalizedUrl.startsWith("http")) {
      return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
    }

    const result = await createFeed(normalizedUrl);

    if (result.type === "conflict") {
      return NextResponse.json(
        { error: "Feed already exists" },
        { status: 409 }
      );
    }
    return NextResponse.json(result.feed, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Failed to add feed" }, { status: 500 });
  }
}

export async function GET(req: any) {
  try {
    const feeds = await getAllFeeds();
    return NextResponse.json(feeds, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch feeds" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: any) {
  try {
    const { feedId } = await req.json();
    console.log("Deleting feed with ID:", feedId);
    await deleteFeed(feedId);
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to delete feed" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: any) {
  try {
    const { feedId, updatedFields } = await req.json();
    console.log("Editing feed with ID:", feedId, "updates:", updatedFields);
    const updatedFeed = await updateFeed(feedId, updatedFields);
    return NextResponse.json(updatedFeed, { status: 200 });
  } catch (err) {
    console.log("Error updating feed:", err);
    return NextResponse.json({ error: "Failed to edit feed" }, { status: 500 });
  }
}
