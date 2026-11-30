import seoData from "../content/seo.json";

/**
 * Generates Next.js App Router Metadata objects from src/content/seo.json.
 */
export const buildPageMetadata = (pageKey, overrides = {}) => {
  const entry = (pageKey && seoData[pageKey]) || {};
  const title = overrides.title ?? entry.title ?? entry.fallbackTitle ?? "Gokul Portfolio";
  const description = overrides.description ?? entry.description ?? entry.fallbackDescription ?? "";
  const keywords = overrides.keywords ?? entry.keywords;
  const robotsRaw = overrides.robots ?? entry.robots;
  const ogTitle = overrides.ogTitle ?? entry.ogTitle ?? title;
  const ogDescription = overrides.ogDescription ?? entry.ogDescription ?? description;

  const metadata = {
    title,
    description,
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      type: "website",
    },
  };

  if (keywords) {
    metadata.keywords = keywords;
  }

  if (robotsRaw) {
    const lower = String(robotsRaw).toLowerCase();
    metadata.robots = {
      index: !lower.includes("noindex"),
      follow: !lower.includes("nofollow"),
    };
  }

  return metadata;
};
