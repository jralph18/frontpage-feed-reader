import { describe, expect, it } from "vitest";

import { encodeCursor, decodeCursor } from "./timeline-cursor";

describe("timeline cursor", () => {
  const cursor = {
    date: "2026-08-17T15:30:00.000Z",
    id: "550e8400-e29b-41d4-a716-446655440000",
  };

  it("encodes and decodes a cursor", () => {
    const encodedCursor = encodeCursor(cursor);
    const decodedCursor = decodeCursor(encodedCursor);

    expect(decodedCursor).toEqual(cursor);
  });

  it("returns an encoded string that is different from the raw cursor data", () => {
    const encodedCursor = encodeCursor(cursor);

    expect(typeof encodedCursor).toBe("string");
    expect(encodedCursor).not.toContain(cursor.date);
    expect(encodedCursor).not.toContain(cursor.id);
  });

  it("throws when decoding an invalid cursor", () => {
    expect(() => decodeCursor("invalid cursor")).toThrow();
  });
});
