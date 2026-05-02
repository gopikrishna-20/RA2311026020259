import * as notificationRemote from '../services/notificationService.js';
import * as readState from '../services/readStateService.js';
import { sortByPriority } from '../utils/priorityHelper.js';

function parsePositiveInt(value, fallback, max) {
  const n = parseInt(String(value ?? ''), 10);
  if (Number.isNaN(n)) return fallback;
  return Math.min(Math.max(n, 1), max);
}

async function loadMergedList() {
  const raw = await notificationRemote.fetchNotifications();
  return notificationRemote.attachReadState(raw, (id) => readState.isRead(id));
}

export async function getAllNotifications(req, res, next) {
  try {
    const notifications = await loadMergedList();
    res.status(200).json({
      success: true,
      count: notifications.length,
      notifications,
    });
  } catch (e) {
    next(e);
  }
}

export async function getPriorityNotifications(req, res, next) {
  try {
    const n = parsePositiveInt(req.query?.n, 10, 100);
    const all = await loadMergedList();
    const unread = all.filter((x) => !x.read);
    const sorted = sortByPriority(unread);
    const slice = sorted.slice(0, n);

    res.status(200).json({
      success: true,
      count: slice.length,
      notifications: slice,
    });
  } catch (e) {
    next(e);
  }
}

export async function markNotificationRead(req, res, next) {
  try {
    const { id } = req.params;
    if (!id || String(id).trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Notification id is required',
      });
    }
    readState.markRead(id);
    return res.status(200).json({
      success: true,
      message: 'Marked as read',
    });
  } catch (e) {
    return next(e);
  }
}

export async function resetReadState(req, res, next) {
  try {
    readState.reset();
    res.status(200).json({
      success: true,
      message: 'Read state cleared',
    });
  } catch (e) {
    next(e);
  }
}
