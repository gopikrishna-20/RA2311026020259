/**
 * Safe parsing for ISO or numeric timestamps from external APIs.
 * @param {unknown} input
 * @returns {Date}
 */
export function parseDateSafe(input) {
  if (input == null || input === '') {
    return new Date();
  }
  if (input instanceof Date && !Number.isNaN(input.getTime())) {
    return input;
  }
  const n = typeof input === 'number' ? input : Date.parse(String(input));
  const d = new Date(n);
  return Number.isNaN(d.getTime()) ? new Date() : d;
}

/**
 * @param {unknown} input
 * @returns {string} ISO string
 */
export function toISOStringSafe(input) {
  return parseDateSafe(input).toISOString();
}
