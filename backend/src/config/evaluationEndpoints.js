/**
 * Afford evaluation cluster — defaults used when TOKEN_URL / NOTIFICATION_URL are unset.
 * Override via `.env` for staging or mocks.
 *
 * Auth: POST JSON body → token
 * Notifications: GET with Authorization: Bearer <access_token>
 */
export const LIVE_TOKEN_URL = 'http://20.244.56.144/evaluation-service/auth';
export const LIVE_NOTIFICATION_URL =
  'http://20.207.122.201/evaluation-service/notifications';

/**
 * @param {string} envName
 * @param {string} fallbackUrl
 */
export function resolveEvalUrl(envName, fallbackUrl) {
  const v = process.env[envName];
  if (v == null || String(v).trim() === '') return fallbackUrl;
  return String(v).trim().replace(/\/$/, '');
}
