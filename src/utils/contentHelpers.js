/**
 * Filters enabled items and sorts them deterministically by ascending `order`.
 */
export const sortByOrder = (items = []) => {
  if (!Array.isArray(items)) return [];

  return [...items]
    .filter((item) => item && item.enabled !== false)
    .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER));
};
