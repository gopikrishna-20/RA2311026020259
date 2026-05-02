/** In-memory read tracking (Set of string ids). */
const readIds = new Set();

export function markRead(id) {
  if (id == null || id === '') return false;
  readIds.add(String(id));
  return true;
}

export function isRead(id) {
  return readIds.has(String(id));
}

export function reset() {
  readIds.clear();
}

export function getReadCount() {
  return readIds.size;
}
