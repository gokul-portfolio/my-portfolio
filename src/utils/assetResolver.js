/**
 * Resolves a relative image path from content JSON (e.g. "banner/banner-img-1.png")
 * to its Next.js public image URL under /images/.
 */
export const resolveImage = (imagePath) => {
  if (!imagePath) return "";
  const normalized = String(imagePath)
    .replace(/^\/+/, "")
    .replace(/^assets\/images\//, "")
    .replace(/^images\//, "");

  return `/images/${normalized}`;
};
