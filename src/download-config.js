export function resolvePlatformLink(platform) {
  if (!platform || !platform.available) {
    return { enabled: false, href: '#', external: false };
  }
  const url = typeof platform.url === 'string' ? platform.url.trim() : '';
  if (!url || url === '#') {
    return { enabled: false, href: '#', external: false };
  }
  return { enabled: true, href: url, external: /^https?:\/\//i.test(url) };
}
