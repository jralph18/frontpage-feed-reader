export function resolveFavIconUrl(url: string, feedImageUrl?: string) {
  if (feedImageUrl) {
    return feedImageUrl;
  }

  const domain = new URL(url).hostname;
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
}
