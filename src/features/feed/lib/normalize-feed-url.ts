export function normalizeFeedUrl(url: string): string {
  try {
    const trimmedUrl = url.trim();

    const hasProtocol = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmedUrl);
    const hasHttpProtocol = /^https?:\/\//i.test(trimmedUrl);

    // If the URL has a protocol but it's not HTTP or HTTPS, throw an error
    if (hasProtocol && !hasHttpProtocol) {
      throw new Error("Unsupported protocol");
    }

    const urlWithProtocol = hasHttpProtocol
      ? trimmedUrl
      : `https://${trimmedUrl}`;

    const parsedUrl = new URL(urlWithProtocol);

    parsedUrl.hash = ""; // Remove any URL fragments

    if (parsedUrl.pathname.endsWith("/") && parsedUrl.pathname.length > 1) {
      parsedUrl.pathname = parsedUrl.pathname.slice(0, -1); // Remove trailing slash
    }

    return parsedUrl.href;
  } catch {
    throw new Error("Invalid URL");
  }
}
