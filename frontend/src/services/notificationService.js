/**
 * Campus Notifications — frontend service layer.
 *
 * Mock mode (default): uses seed data + localStorage for read state.
 *
 * Future backend (plug-in):
 * - Set VITE_API_BASE_URL in .env to your API origin.
 * - Expected endpoints:
 *   GET  /api/notifications
 *   GET  /api/priority?n=10
 *   PATCH /api/notifications/:id/read
 */
import axios from 'axios';
import { MOCK_NOTIFICATIONS } from '../data/notifications';
import { getPriorityInboxItems } from '../utils/priority';

const READ_IDS_KEY = 'campus-notify-read-ids';
const MOCK_DELAY_MS = { min: 280, max: 520 };

const apiBase =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL
    ? String(import.meta.env.VITE_API_BASE_URL).replace(/\/$/, '')
    : '';

/** Backend returns `{ success, count, notifications }` — support raw array too. */
function unwrapNotificationList(payload) {
  if (Array.isArray(payload)) return payload;
  if (payload?.notifications && Array.isArray(payload.notifications)) {
    return payload.notifications;
  }
  return [];
}

function randomDelay() {
  const { min, max } = MOCK_DELAY_MS;
  return min + Math.floor(Math.random() * (max - min + 1));
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function loadReadIdSet() {
  try {
    const raw = localStorage.getItem(READ_IDS_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return new Set();
    return new Set(arr);
  } catch {
    return new Set();
  }
}

function saveReadIdSet(set) {
  localStorage.setItem(READ_IDS_KEY, JSON.stringify([...set]));
}

function hydrateFromMock() {
  const readIds = loadReadIdSet();
  return MOCK_NOTIFICATIONS.map((n) => ({
    ...n,
    read: readIds.has(n.id) || Boolean(n.read),
  }));
}

/** Simulated GET /api/notifications */
async function fetchAllMock() {
  await delay(randomDelay());
  return hydrateFromMock();
}

/** Simulated GET /api/priority?n= */
async function fetchPriorityMock(limit) {
  const all = await fetchAllMock();
  return getPriorityInboxItems(all, limit);
}

export async function getAllNotifications() {
  if (apiBase) {
    const { data } = await axios.get(`${apiBase}/api/notifications`);
    return unwrapNotificationList(data);
  }
  return fetchAllMock();
}

export async function getPriorityNotifications(limit = 10) {
  if (apiBase) {
    const { data } = await axios.get(`${apiBase}/api/priority`, {
      params: { n: limit },
    });
    return unwrapNotificationList(data);
  }
  return fetchPriorityMock(limit);
}

export async function markAsRead(id) {
  if (apiBase) {
    const { data } = await axios.patch(`${apiBase}/api/notifications/${id}/read`);
    return data;
  }
  await delay(randomDelay() * 0.4);
  const set = loadReadIdSet();
  set.add(id);
  saveReadIdSet(set);
  const list = hydrateFromMock();
  const updated = list.find((n) => n.id === id) ?? null;
  return updated;
}

/** Useful for navbar badge — unread count in priority-ordered queue (all unread). */
export async function getUnreadCount() {
  const all = await getAllNotifications();
  return all.filter((n) => !n.read).length;
}
