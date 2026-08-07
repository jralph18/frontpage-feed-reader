import { describe, it, expect } from "vitest";
import Parser from "rss-parser";

import { normalizeArticle } from "./normalize-article";

describe("normalizeArticle", () => {
  it("should normalize an article with all fields present", () => {
    const item: Parser.Item = {
      title: "Sample Article",
      link: "https://example.com/sample-article",
      content: "<p>This is a sample article content.</p>",
      contentSnippet: "This is a sample article content.",
      guid: "sample-article-guid",
      creator: "John Doe",
      isoDate: "2023-01-01T00:00:00Z",
    };

    expect(normalizeArticle(item)).toEqual({
      title: "Sample Article",
      url: "https://example.com/sample-article",
      description: "This is a sample article content.",
      content: "<p>This is a sample article content.</p>",
      guid: "sample-article-guid",
      author: "John Doe",
      publishedAt: new Date("2023-01-01T00:00:00Z"),
    });
  });

  it("returns null when the title is missing", () => {
    const item: Parser.Item = {
      link: "https://example.com/sample-article",
    };
    expect(normalizeArticle(item)).toBeNull();
  });

  it("returns null when the title is only whitespace", () => {
    const item: Parser.Item = {
      title: "   ",
      link: "https://example.com/sample-article",
    };
    expect(normalizeArticle(item)).toBeNull();
  });

  it("returns null when neither link nor guid is a valid URL", () => {
    const item: Parser.Item = {
      title: "Sample Article",
      link: "not-a-valid-url",
      guid: "article-123",
    };
    expect(normalizeArticle(item)).toBeNull();
  });

  it("uses link as the URL", () => {
    const item: Parser.Item = {
      title: "Sample Article",
      link: "https://example.com/sample-article",
      guid: "https://example.com/sample-article-guid",
    };
    expect(normalizeArticle(item)?.url).toBe(
      "https://example.com/sample-article",
    );
  });

  it("uses valid URL guid when link is missing", () => {
    const item: Parser.Item = {
      title: "Sample Article",
      guid: "https://example.com/sample-article-guid",
    };
    expect(normalizeArticle(item)?.url).toBe(
      "https://example.com/sample-article-guid",
    );
  });

  it("uses valid URL guid when link is invalid", () => {
    const item: Parser.Item = {
      title: "Sample Article",
      link: "not-a-valid-url",
      guid: "https://example.com/sample-article-guid",
    };
    expect(normalizeArticle(item)?.url).toBe(
      "https://example.com/sample-article-guid",
    );
  });

  it("uses valid URL guid when link is whitespace only", () => {
    const item: Parser.Item = {
      title: "Sample Article",
      link: "   ",
      guid: "https://example.com/fallback",
    };

    expect(normalizeArticle(item)?.url).toBe("https://example.com/fallback");
  });

  it("rejects non-HTTP/HTTPS URLs", () => {
    const item: Parser.Item = {
      title: "Sample Article",
      link: "ftp://example.com/sample-article",
    };
    expect(normalizeArticle(item)).toBeNull();
  });

  it("prefers contentSnippet as description over summary", () => {
    const item: Parser.Item = {
      title: "Sample Article",
      link: "https://example.com/sample-article",
      contentSnippet: "This is a sample article content.",
      summary: "This is a summary of the article.",
    };
    expect(normalizeArticle(item)?.description).toBe(
      "This is a sample article content.",
    );
  });

  it("uses summary as description when contentSnippet is missing", () => {
    const item: Parser.Item = {
      title: "Sample Article",
      link: "https://example.com/sample-article",
      summary: "This is a summary of the article.",
    };
    expect(normalizeArticle(item)?.description).toBe(
      "This is a summary of the article.",
    );
  });

  it("uses summary when contentSnippet is whitespace only", () => {
    const item: Parser.Item = {
      title: "Sample Article",
      link: "https://example.com/sample-article",
      contentSnippet: "   ",
      summary: "Fallback summary",
    };

    expect(normalizeArticle(item)?.description).toBe("Fallback summary");
  });

  it("prefers isoDate over pubDate for publishedAt", () => {
    const item: Parser.Item = {
      title: "Sample Article",
      link: "https://example.com/sample-article",
      isoDate: "2023-01-01T00:00:00Z",
      pubDate: "2022-12-31T23:59:59Z",
    };
    expect(normalizeArticle(item)?.publishedAt).toEqual(
      new Date("2023-01-01T00:00:00Z"),
    );
  });

  it("uses pubDate for publishedAt when isoDate is missing", () => {
    const item: Parser.Item = {
      title: "Sample Article",
      link: "https://example.com/sample-article",
      pubDate: "2022-12-31T23:59:59Z",
    };
    expect(normalizeArticle(item)?.publishedAt).toEqual(
      new Date("2022-12-31T23:59:59Z"),
    );
  });

  it("returns undefined for publishedAt when the date is invalid", () => {
    const item: Parser.Item = {
      title: "Sample Article",
      link: "https://example.com/sample-article",
      pubDate: "invalid-date",
    };
    expect(normalizeArticle(item)?.publishedAt).toBeUndefined();
  });

  it("allows optional fields to all be absent", () => {
    const item: Parser.Item = {
      title: "Sample Article",
      link: "https://example.com/sample-article",
    };
    expect(normalizeArticle(item)).toEqual({
      title: "Sample Article",
      url: "https://example.com/sample-article",
      description: undefined,
      content: undefined,
      guid: undefined,
      author: undefined,
      publishedAt: undefined,
    });
  });

  it("trims normalized string values", () => {
    const item: Parser.Item = {
      title: "   Sample Article   ",
      link: "   https://example.com/sample-article   ",
      content: "   <p>This is a sample article content.</p>   ",
      contentSnippet: "   This is a sample article content.   ",
      guid: "   sample-article-guid   ",
      creator: "   John Doe   ",
    };
    const result = normalizeArticle(item);

    expect(result).toMatchObject({
      title: "Sample Article",
      url: "https://example.com/sample-article",
      description: "This is a sample article content.",
      content: "<p>This is a sample article content.</p>",
      guid: "sample-article-guid",
      author: "John Doe",
    });
  });
});
