/** @typedef {'Placement' | 'Result' | 'Event' | string} NotificationType */

const WEIGHT_MAP = Object.freeze({
  Placement: 3,
  Result: 2,
  Event: 1,
});

export function getWeight(type) {
  const key = String(type ?? '').trim();
  return WEIGHT_MAP[key] ?? 0;
}

/**
 * Higher weight first, then newest `createdAt` first.
 * @param {Array<{ type: string, createdAt: string }>} list
 */
export function sortByPriority(list) {
  return [...list].sort((a, b) => {
    const w = getWeight(b.type) - getWeight(a.type);
    if (w !== 0) return w;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });
}
