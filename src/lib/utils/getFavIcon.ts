// TODO: replace any with the correct type for feed
export function getFavIcon(url: string, feed: any) {
  let favicon = feed.image?.url;
  if (!favicon) {
    const domain = new URL(url).hostname;
    favicon = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
  }
  return favicon;
}
