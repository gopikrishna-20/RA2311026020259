import { Buffer } from 'node:buffer';
import axios from 'axios';
import { LIVE_TOKEN_URL, resolveEvalUrl } from '../config/evaluationEndpoints.js';

/**
 * In-memory token cache with proactive refresh before expiry.
 * @type {{ accessToken: string | null, tokenType: string, expiresAtMs: number }}
 */
let cache = {
  accessToken: null,
  tokenType: 'Bearer',
  expiresAtMs: 0,
};

const REFRESH_SKEW_MS = 60_000;
const PREISSUED_TOKEN_ENV = 'EVALUATION_ACCESS_TOKEN';

/**
 * Evaluation service returns `expires_in` as a UNIX timestamp (seconds) for when
 * the access token expires, not an OAuth-style TTL like 3600. If `expires_in` is
 * greater than "now + 120s", we treat it as absolute expiry seconds; otherwise as TTL.
 * @param {unknown} expiresInRaw
 */
function computeTokenExpiryMs(expiresInRaw) {
  const expiresIn = Number(expiresInRaw);
  const nowMs = Date.now();
  const nowSec = Math.floor(nowMs / 1000);

  if (!Number.isFinite(expiresIn) || expiresIn <= 0) {
    return nowMs + 3600 * 1000 - REFRESH_SKEW_MS;
  }

  if (expiresIn > nowSec + 120) {
    return expiresIn * 1000 - REFRESH_SKEW_MS;
  }

  return nowMs + Math.max(30, expiresIn) * 1000 - REFRESH_SKEW_MS;
}

function getEnvOrThrow(name) {
  const v = getEnv(name);
  if (v == null) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return v;
}

function getEnv(name) {
  const v = process.env[name];
  if (v == null || String(v).trim() === '') return null;
  return String(v).trim();
}

function decodeJwtExpiryMs(token) {
  const [, payload] = String(token).split('.');
  if (!payload) return 0;

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    const exp = Number(decoded?.exp);
    return Number.isFinite(exp) && exp > 0 ? exp * 1000 - REFRESH_SKEW_MS : 0;
  } catch {
    return 0;
  }
}

function computePreissuedTokenExpiryMs(token) {
  const explicitExpiresIn = getEnv('EVALUATION_TOKEN_EXPIRES_IN');
  if (explicitExpiresIn) return computeTokenExpiryMs(explicitExpiresIn);
  return decodeJwtExpiryMs(token);
}

function seedPreissuedTokenFromEnv() {
  const accessToken = getEnv(PREISSUED_TOKEN_ENV);
  if (!accessToken) return false;

  const expiresAtMs = computePreissuedTokenExpiryMs(accessToken);
  if (!expiresAtMs || Date.now() >= expiresAtMs) return false;

  cache = {
    accessToken,
    tokenType: getEnv('EVALUATION_TOKEN_TYPE') ?? 'Bearer',
    expiresAtMs,
  };
  return true;
}

function wrapAuthRequestError(err) {
  if (!axios.isAxiosError(err)) return err;

  const e = new Error('Authentication service unreachable');
  e.statusCode = 502;
  e.cause = err;
  return e;
}

/**
 * POST to evaluation auth service; updates in-memory token.
 */
export async function login() {
  const url = resolveEvalUrl('TOKEN_URL', LIVE_TOKEN_URL);
  const body = {
    email: getEnvOrThrow('EMAIL'),
    name: getEnvOrThrow('NAME'),
    rollNo: getEnvOrThrow('ROLLNO'),
    accessCode: getEnvOrThrow('ACCESS_CODE'),
    clientID: getEnvOrThrow('CLIENT_ID'),
    clientSecret: getEnvOrThrow('CLIENT_SECRET'),
  };

  let res;
  try {
    res = await axios.post(url, body, {
      headers: { 'Content-Type': 'application/json' },
      timeout: 30_000,
      validateStatus: () => true,
    });
  } catch (e) {
    throw wrapAuthRequestError(e);
  }

  const { data, status } = res;

  if (status >= 400) {
    const msg = data?.message || data?.error || `Authentication failed (${status})`;
    const err = new Error(typeof msg === 'string' ? msg : 'Authentication failed');
    err.statusCode = status === 401 ? 401 : 502;
    throw err;
  }

  const accessToken = data?.access_token ?? data?.accessToken;
  const expiresInRaw = data?.expires_in ?? data?.expiresIn ?? 3600;
  const tokenType = data?.token_type ?? data?.tokenType ?? 'Bearer';

  if (!accessToken) {
    const err = new Error('Auth response missing access_token');
    err.statusCode = 502;
    throw err;
  }

  cache = {
    accessToken: String(accessToken),
    tokenType: String(tokenType),
    expiresAtMs: computeTokenExpiryMs(expiresInRaw),
  };

  return cache.accessToken;
}

export function isTokenFresh() {
  return Boolean(cache.accessToken) && Date.now() < cache.expiresAtMs;
}

/**
 * Returns a valid Bearer token, refreshing if missing or near expiry.
 */
export async function getValidToken() {
  if (isTokenFresh()) {
    return cache.accessToken;
  }
  if (seedPreissuedTokenFromEnv()) {
    return cache.accessToken;
  }
  return login();
}

/**
 * Force new token (e.g. after 401 from resource server).
 */
export async function forceRefreshToken() {
  cache = { ...cache, accessToken: null, expiresAtMs: 0 };
  return login();
}
