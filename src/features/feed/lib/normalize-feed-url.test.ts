import { describe, expect, it } from "vitest";

import { normalizeFeedUrl } from "./normalize-feed-url";

describe("normalizeFeedUrl", () => {
  it("returns a valid URL", () => {
    expect(normalizeFeedUrl("https://example.com/rss.xml")).toBe(
      "https://example.com/rss.xml",
    );
  });

  it("rejects an empty string", () => {
    expect(() => normalizeFeedUrl("   ")).toThrow("Invalid URL");
  });

  it("trims surrounding whitespace", () => {
    expect(normalizeFeedUrl("   https://example.com/rss.xml   ")).toBe(
      "https://example.com/rss.xml",
    );
  });

  it("preserves an existing http protocol", () => {
    expect(normalizeFeedUrl("http://example.com/rss.xml")).toBe(
      "http://example.com/rss.xml",
    );
  });

  it("preserves an existing https protocol", () => {
    expect(normalizeFeedUrl("https://example.com/rss.xml")).toBe(
      "https://example.com/rss.xml",
    );
  });

  it("accepts uppercase HTTPS protocol", () => {
    expect(normalizeFeedUrl("HTTPS://example.com/feed")).toBe(
      "https://example.com/feed",
    );
  });

  it("rejects unsupported protocols", () => {
    expect(() => normalizeFeedUrl("ftp://example.com/rss.xml")).toThrow(
      "Invalid URL",
    );
  });

  it("adds https protocol if missing", () => {
    expect(normalizeFeedUrl("example.com/rss.xml")).toBe(
      "https://example.com/rss.xml",
    );
  });

  it("removes URL fragments", () => {
    expect(normalizeFeedUrl("https://example.com/rss.xml#articles")).toBe(
      "https://example.com/rss.xml",
    );
  });

  it("removes a trailing slash from a path", () => {
    expect(normalizeFeedUrl("https://example.com/feed/")).toBe(
      "https://example.com/feed",
    );
  });

  it("preserves the root slash", () => {
    expect(normalizeFeedUrl("https://example.com/")).toBe(
      "https://example.com/",
    );
  });

  it("throws for an invalid URL", () => {
    expect(() => normalizeFeedUrl("not a url")).toThrow("Invalid URL");
  });
});
