import { describe, expect, it } from "vitest";

import {
  TimelineQueryRow,
  DEFAULT_ARTICLE_LIMIT,
  MAX_ARTICLE_LIMIT,
  getSafeArticleLimit,
  createTimelinePage,
} from "./get-timeline-articles";
import { decodeCursor } from "@/features/timeline/lib/timeline-cursor";

function createTimelineRow(
  overrides: Partial<TimelineQueryRow> = {},
): TimelineQueryRow {
  return {
    id: "1",
    title: "Test Article",
    url: "https://example.com/article",
    description: null,
    content: null,
    guid: null,
    author: null,
    publishedAt: null,
    effectiveDate: new Date("2026-08-18T12:00:00Z"),
    feed: {
      id: "feed-1",
      title: "Test Feed",
      icon: null,
      siteUrl: null,
      category: "Frontend",
    },
    ...overrides,
  };
}

describe("getSafeArticleLimit", () => {
  it("returns the provided limit when 1 <= limit <= max limit", () => {
    expect(getSafeArticleLimit(1)).toEqual(1);
    expect(getSafeArticleLimit(MAX_ARTICLE_LIMIT - 1)).toEqual(
      MAX_ARTICLE_LIMIT - 1,
    );
    expect(getSafeArticleLimit(MAX_ARTICLE_LIMIT)).toEqual(MAX_ARTICLE_LIMIT);
  });

  it("returns the max limit when limit > max limit", () => {
    expect(getSafeArticleLimit(MAX_ARTICLE_LIMIT + 10)).toEqual(
      MAX_ARTICLE_LIMIT,
    );
  });

  it("returns the default limit when limit is not a valid value", () => {
    expect(getSafeArticleLimit(0)).toEqual(DEFAULT_ARTICLE_LIMIT);
    expect(getSafeArticleLimit(-10)).toEqual(DEFAULT_ARTICLE_LIMIT);
    expect(getSafeArticleLimit()).toEqual(DEFAULT_ARTICLE_LIMIT);
    expect(getSafeArticleLimit(NaN)).toEqual(DEFAULT_ARTICLE_LIMIT);
    expect(getSafeArticleLimit(10.5)).toEqual(DEFAULT_ARTICLE_LIMIT);
  });
});

describe("createTimelinePage", () => {
  it("returns the number of articles specified by the limit", () => {
    const rows = [
      createTimelineRow({ id: "1" }),
      createTimelineRow({ id: "2" }),
    ];
    const page = createTimelinePage(rows, 1);
    expect(page.articles).toHaveLength(1);
  });

  it("returns all articles when the number of rows does not exceed the limit", () => {
    const rows = [
      createTimelineRow({ id: "1" }),
      createTimelineRow({ id: "2" }),
    ];
    const page = createTimelinePage(rows, 2);
    expect(page.articles).toHaveLength(2);
  });

  it("returns a next cursor when more articles exist", () => {
    const rows = [
      createTimelineRow({ id: "1" }),
      createTimelineRow({ id: "2" }),
    ];
    const page = createTimelinePage(rows, 1);

    expect(page.cursor).not.toBeNull();
  });

  it("creates the cursor from the last returned article", () => {
    const rows = [
      createTimelineRow({
        id: "1",
        effectiveDate: new Date("2026-08-18T12:00:00Z"),
      }),
      createTimelineRow({
        id: "2",
        effectiveDate: new Date("2026-08-18T11:00:00Z"),
      }),
    ];

    const page = createTimelinePage(rows, 1);
    const cursor = decodeCursor(page.cursor!);

    expect(cursor).toEqual({
      date: "2026-08-18T12:00:00.000Z",
      id: "1",
    });
  });

  it("returns a null cursor when there are no more articles", () => {
    const rows = [
      createTimelineRow({ id: "1" }),
      createTimelineRow({ id: "2" }),
    ];
    const page = createTimelinePage(rows, 2);

    expect(page.cursor).toBeNull();
  });
});
