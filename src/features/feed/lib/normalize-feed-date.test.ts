import { describe, expect, it } from "vitest";

import { normalizeFeedDate } from "./normalize-feed-date";

describe("normalizeFeedDate", () => {
  it("returns null for null input", () => {
    expect(normalizeFeedDate(null)).toBeNull();
  });

  it("returns the same Date object for valid Date input", () => {
    const date = new Date();
    expect(normalizeFeedDate(date)).toBe(date);
  });

  it("returns null for an invalid Date object", () => {
    const invalidDate = new Date("invalid-date");
    expect(normalizeFeedDate(invalidDate)).toBeNull();
  });

  it("returns a valid Date object for valid date string input", () => {
    const dateString = "2023-01-01T00:00:00Z";
    const normalizedDate = normalizeFeedDate(dateString);
    expect(normalizedDate).toEqual(new Date("2023-01-01T00:00:00Z"));
  });

  it("returns null for invalid date string input", () => {
    const invalidDateString = "invalid-date";
    const normalizedDate = normalizeFeedDate(invalidDateString);
    expect(normalizedDate).toBeNull();
  });
});
