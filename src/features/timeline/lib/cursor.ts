import type { TimelineCursor } from "@/features/timeline/types/timeline";

export const encodeCursor = (cursor: TimelineCursor): string => {
  return Buffer.from(JSON.stringify(cursor)).toString("base64");
};

export const decodeCursor = (encodedCursor: string): TimelineCursor | null => {
  return JSON.parse(
    Buffer.from(encodedCursor, "base64").toString("utf8"),
  ) as TimelineCursor;
};
