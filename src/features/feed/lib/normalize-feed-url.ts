export function normalizeFeedUrl(url: string): string {
  try {
    const parsedUrl = new URL(url.trim());
    if (!parsedUrl.protocol) {
      parsedUrl.protocol = "http:";
    }
    parsedUrl.hash = ""; // Remove any URL fragments
    if (parsedUrl.pathname.endsWith("/") && parsedUrl.pathname.length > 1) {
      parsedUrl.pathname = parsedUrl.pathname.slice(0, -1); // Remove trailing slash
    }
    return parsedUrl.href;
  } catch {
    throw new Error("Invalid URL");
  }
}
