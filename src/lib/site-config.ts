function getIndexableOrigin() {
  const configuredOrigin = process.env.PORTFOLIO_SITE_URL;
  if (process.env.PORTFOLIO_INDEXABLE !== "true" || !configuredOrigin) return undefined;

  try {
    const url = new URL(configuredOrigin);
    if (url.protocol === "https:" && url.pathname === "/" &&
      !url.username && !url.password && !url.search && !url.hash) {
      return url.origin;
    }
  } catch {
    return undefined;
  }
}

export const siteOrigin = getIndexableOrigin();
