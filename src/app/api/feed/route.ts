// import Parser from "rss-parser";

// const parser = new Parser();

// export async function POST(req: any) {
//   const { url } = await req.json();
//   const normalizedUrl = url?.trim();

//   // Basic validation
//   // TODO: More robust validation (e.g., check if it's a valid RSS/Atom feed URL)
//   if (!normalizedUrl || !normalizedUrl.startsWith("http")) {
//     return new Response(JSON.stringify({ error: "Invalid URL" }), {
//       status: 400,
//     });
//   }

//   try {
//     const res = await fetch(normalizedUrl, {
//       headers: {
//         "User-Agent":
//           "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
//         Accept:
//           "application/rss+xml, application/atom+xml, application/xml;q=0.9, text/xml;q=0.8, */*;q=0.7",
//       },
//       redirect: "follow",
//       cache: "no-store",
//     });

//     console.log("status:", res.status);
//     console.log("final url:", res.url);

//     if (!res.ok) {
//       return Response.json(
//         { error: `Failed to fetch feed (${res.status})` },
//         { status: 500 }
//       );
//     }

//     const xml = await res.text();
//     const feed = await parser.parseString(xml);

//     let favicon = feed.image?.url;
//     if (!favicon) {
//       const domain = new URL(normalizedUrl).hostname;
//       favicon = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
//     }

//     return Response.json({
//       id: crypto.randomUUID(), // TODO: generate consistent ID based on feed URL or content
//       title: feed.title,
//       link: feed.link,
//       description: feed.description,
//       icon: favicon,
//       // TODO: extract feed items
//     });
//   } catch (err) {
//     return Response.json({ error: "Failed to parse feed" }, { status: 500 });
//   }
// }

// export async function PUT(req: any) {
//   return new Response("Success", { status: 200 });
// }

import { createFeed } from "@/src/server/feed/create-feed";
import { getAllFeeds } from "@/src/server/feed/get-feeds";
import { deleteFeed } from "@/src/server/feed/delete-feed";
import { NextResponse } from "next/server";

export async function POST(req: any) {
  try {
    const { feedUrl } = await req.json();
    const normalizedUrl = feedUrl?.trim();
    console.log(normalizedUrl);
    // Basic validation
    // TODO: More robust validation (e.g., check if it's a valid RSS/Atom feed URL)
    if (!normalizedUrl || !normalizedUrl.startsWith("http")) {
      return NextResponse.json(
        { error: "Invalid URL" },
        {
          status: 400,
        }
      );
    }

    const feed = await createFeed(normalizedUrl);
    return NextResponse.json(feed, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to add feed" },
      {
        status: 500,
      }
    );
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
