import { beforeEach, describe, expect, it, vi } from "vitest";

import { normalizeFeed } from "./normalize-feed";
import { normalizeArticle } from "./normalize-article";

vi.mock("./normalize-article", () => ({
  normalizeArticle: vi.fn(),
}));

const mockedNormalizeArticle = vi.mocked(normalizeArticle);

describe("normalizeFeed", () => {
  beforeEach(() => {
    mockedNormalizeArticle.mockReset();
  });

  it("normalizes all valid feed items into articles", () => {
    const item1 = {
      title: "Raw Item 1",
    };

    const item2 = {
      title: "Raw Item 2",
    };

    const feed = {
      title: "Test Feed",
      description: "A test feed",
      items: [item1, item2],
    };

    const article1 = {
      title: "Article 1",
      url: "https://example.com/article-1",
    };

    const article2 = {
      title: "Article 2",
      url: "https://example.com/article-2",
    };

    mockedNormalizeArticle
      .mockReturnValueOnce(article1)
      .mockReturnValueOnce(article2);

    const result = normalizeFeed(feed, "https://example.com/feed.xml");

    expect(mockedNormalizeArticle).toHaveBeenCalledTimes(2);

    expect(mockedNormalizeArticle).toHaveBeenNthCalledWith(1, item1);

    expect(mockedNormalizeArticle).toHaveBeenNthCalledWith(2, item2);

    expect(result.articles).toEqual([article1, article2]);
  });

  it("discards feed items that cannot be normalized", () => {
    const validItem = {
      title: "Valid Item",
    };

    const invalidItem = {
      title: "Invalid Item",
    };

    const feed = {
      title: "Test Feed",
      description: "A test feed",
      items: [validItem, invalidItem],
    };

    const article = {
      title: "Valid Article",
      url: "https://example.com/article",
    };

    mockedNormalizeArticle
      .mockReturnValueOnce(article)
      .mockReturnValueOnce(null);

    const result = normalizeFeed(feed, "https://example.com/feed.xml");

    expect(mockedNormalizeArticle).toHaveBeenCalledTimes(2);

    expect(result.articles).toEqual([article]);
  });

  it("returns an empty articles array when feed items are missing", () => {
    const feed = {
      title: "Test Feed",
      description: "A test feed",
    };

    const result = normalizeFeed(feed, "https://example.com/feed.xml");

    expect(mockedNormalizeArticle).not.toHaveBeenCalled();

    expect(result.articles).toEqual([]);
  });
});
