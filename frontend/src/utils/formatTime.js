const UNITS = [
  { name: 'year', ms: 365 * 24 * 60 * 60 * 1000 },
  { name: 'month', ms: 30 * 24 * 60 * 60 * 1000 },
  { name: 'week', ms: 7 * 24 * 60 * 60 * 1000 },
  { name: 'day', ms: 24 * 60 * 60 * 1000 },
  { name: 'hour', ms: 60 * 60 * 1000 },
  { name: 'minute', ms: 60 * 1000 },
  { name: 'second', ms: 1000 },
];

/**
 * Human-readable relative time (e.g. "2 hrs ago").
 * @param {string | Date} dateInput
 */
export function formatRelativeTime(dateInput) {
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  if (diff < 0) return 'just now';
  if (diff < 10 * 1000) return 'just now';

  for (const u of UNITS) {
    const n = Math.floor(diff / u.ms);
    if (n >= 1) {
      return `${n} ${u.name}${n === 1 ? '' : 's'} ago`;
    }
  }
  return 'just now';
}

/**
 * @param {string | Date} dateInput
 */
export function formatDateTime(dateInput) {
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  return d.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}
