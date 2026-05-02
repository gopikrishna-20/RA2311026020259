/** @typedef {'Placement' | 'Result' | 'Event'} NotificationType */

export const TYPE_WEIGHT = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

/**
 * Sort for priority inbox: higher weight first, then newest first.
 * @param {Array<{ type: string, createdAt: string }>} items
 */
export function sortByPriorityNewest(items) {
  return [...items].sort((a, b) => {
    const wa = TYPE_WEIGHT[a.type] ?? 0;
    const wb = TYPE_WEIGHT[b.type] ?? 0;
    if (wb !== wa) return wb - wa;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });
}

/**
 * Priority inbox: unread only, then priority sort.
 * @param {Array<{ read: boolean, type: string, createdAt: string }>} notifications
 * @param {number} [limit]
 */
export function getPriorityInboxItems(notifications, limit) {
  const unread = notifications.filter((n) => !n.read);
  const sorted = sortByPriorityNewest(unread);
  if (typeof limit === 'number' && limit > 0) {
    return sorted.slice(0, limit);
  }
  return sorted;
}

export function getTypeColorKey(type) {
  switch (type) {
    case 'Placement':
      return 'placement';
    case 'Result':
      return 'result';
    case 'Event':
      return 'event';
    default:
      return 'default';
  }
}
