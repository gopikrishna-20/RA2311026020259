import axios from 'axios';
import {
  LIVE_NOTIFICATION_URL,
  resolveEvalUrl,
} from '../config/evaluationEndpoints.js';
import { toISOStringSafe } from '../utils/timeHelper.js';
import { forceRefreshToken, getValidToken } from './authService.js';

function wrapAxiosError(err, fallbackMessage) {
  if (!axios.isAxiosError(err)) return err;
  if (err.response) {
    const body = err.response.data;
    const msg =
      (typeof body === 'object' && body && (body.message || body.error)) ||
      err.message ||
      fallbackMessage;
    const e = new Error(typeof msg === 'string' ? msg : fallbackMessage);
    e.statusCode = err.response.status === 401 ? 401 : 502;
    return e;
  }
  if (err.request) {
    const e = new Error('Notification service unreachable');
    e.statusCode = 502;
    return e;
  }
  const e = new Error(fallbackMessage);
  e.statusCode = 500;
  return e;
}

function getNotificationUrl() {
  return resolveEvalUrl('NOTIFICATION_URL', LIVE_NOTIFICATION_URL);
}

/**
 * Pick first array found on common API shapes.
 * @param {unknown} raw
 */
function extractArray(raw) {
  if (Array.isArray(raw)) return raw;
  if (raw && typeof raw === 'object') {
    const o = /** @type {Record<string, unknown>} */ (raw);
    for (const key of ['notifications', 'data', 'items', 'results']) {
      if (Array.isArray(o[key])) return o[key];
    }
  }
  return [];
}

/**
 * Normalize a single notification object from external API.
 * @param {Record<string, unknown>} row
 * @param {number} index
 */
function normalizeOne(row, index) {
  const r = row && typeof row === 'object' ? row : {};
  const id =
    r.id ?? r._id ?? r.notificationId ?? r.notification_id ?? `ext-${index}`;
  const typeRaw = r.type ?? r.category ?? r.notificationType ?? 'Event';
  const type = normalizeType(typeRaw);
  const title = String(r.title ?? r.subject ?? r.heading ?? 'Untitled').trim();
  const message = String(r.message ?? r.body ?? r.description ?? r.content ?? '').trim();
  const createdAt = toISOStringSafe(
    r.createdAt ?? r.created_at ?? r.timestamp ?? r.date ?? r.time,
  );

  return {
    id: String(id),
    type,
    title: title || 'Untitled',
    message: message || '',
    createdAt,
  };
}

function normalizeType(typeRaw) {
  const s = String(typeRaw).trim();
  if (/placement/i.test(s)) return 'Placement';
  if (/result|exam|grade|score|mark/i.test(s)) return 'Result';
  if (/event/i.test(s)) return 'Event';
  if (s === 'Placement' || s === 'Result' || s === 'Event') return s;
  return 'Event';
}

/**
 * Raw HTTP GET to notification service (one attempt).
 * @param {string} token
 */
async function getOnce(token) {
  const url = getNotificationUrl();
  return axios.get(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
    timeout: 30_000,
    validateStatus: () => true,
  });
}

/**
 * Fetch from external API; on 401 refresh token once and retry.
 * @returns {Promise<Array<{ id: string, type: string, title: string, message: string, createdAt: string }>>}
 */
export async function fetchNotifications() {
  try {
    let token = await getValidToken();
    let res = await getOnce(token);

    if (res.status === 401) {
      token = await forceRefreshToken();
      res = await getOnce(token);
    }

    if (res.status >= 400) {
      const msg =
        res.data?.message ||
        res.data?.error ||
        `Notification service error (${res.status})`;
      const err = new Error(typeof msg === 'string' ? msg : 'Notification service error');
      err.statusCode = res.status === 401 ? 401 : 502;
      throw err;
    }

    const rows = extractArray(res.data);
    return rows.map((row, i) => normalizeOne(/** @type {Record<string, unknown>} */ (row), i));
  } catch (e) {
    throw wrapAxiosError(e, 'Failed to fetch notifications');
  }
}

/**
 * @param {Array<{ id: string, type: string, title: string, message: string, createdAt: string }>} list
 * @param {(id: string) => boolean} readFn
 */
export function attachReadState(list, readFn) {
  return list.map((n) => ({
    ...n,
    read: Boolean(readFn(n.id)),
  }));
}
