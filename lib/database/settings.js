'use strict';

/**
 * Shared settings helpers.
 *
 * The database only stores per-bot overrides. Defaults always come from
 * `setting.js`, so a new bot works without any database row and old rows keep
 * working when new settings are added later.
 */

const defaults = require('../../setting');

// Infrastructure / secret values that must never be copied into the database.
const EXCLUDED_KEYS = new Set([
  'SESSION_ID',
  'MONGODB_URI',
  'MONGODB_DB',
  'DB_COLLECTION',
  'DB_POLL_MS',
  'DB_FALLBACK',
  'DB_CONNECT_TIMEOUT_MS'
]);

// Settings owned by the database layer instead of setting.js.
const PRESENCE_VALUES = new Set(['typing', 'recording', 'both', 'off']);
const DATABASE_DEFAULTS = {
  PRESENCE: 'typing'
};

const defaultSettings = { ...DATABASE_DEFAULTS };
for (const [key, value] of Object.entries(defaults)) {
  if (!EXCLUDED_KEYS.has(key)) defaultSettings[key] = value;
}

/**
 * Normalize any WhatsApp identifier into a bare phone number.
 * Accepts "94701515609", "94701515609@s.whatsapp.net",
 * "94701515609:12@s.whatsapp.net" and LID/mixed strings.
 */
function normalizeAccount(account) {
  if (account === undefined || account === null) {
    throw new Error('Account number is required');
  }

  const number = String(account)
    .trim()
    .split('@')[0]
    .split(':')[0]
    .replace(/[^0-9]/g, '');

  if (!number) {
    throw new Error(`Invalid account number: ${account}`);
  }

  return number;
}

function accountJid(account) {
  return `${normalizeAccount(account)}@s.whatsapp.net`;
}

/**
 * Store booleans as "true"/"false" because the existing bot code compares
 * settings against strings (config.X === 'true').
 */
function normalizeValue(value) {
  if (value === null || value === undefined) return null;
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  if (typeof value === 'number') return String(value);
  if (value instanceof Date) return value.toISOString();
  if (typeof value === 'string') return value;

  return String(value);
}

function isPersistableKey(key) {
  return Object.prototype.hasOwnProperty.call(defaultSettings, key);
}

/**
 * Keep only known, persistable settings and normalize their values.
 */
function sanitizeSettings(input) {
  const output = {};

  if (!input || typeof input !== 'object') return output;

  for (const [key, value] of Object.entries(input)) {
    if (!isPersistableKey(key)) continue;

    let normalized = normalizeValue(value);
    if (normalized === null) continue;

    if (key === 'PRESENCE') {
      normalized = normalized.toLowerCase();
      if (!PRESENCE_VALUES.has(normalized)) continue;
    }

    output[key] = normalized;
  }

  return output;
}

/**
 * Merge database overrides on top of the defaults from setting.js.
 */
function mergeSettings(overrides) {
  return { ...defaultSettings, ...sanitizeSettings(overrides) };
}

function getDefaultSettings() {
  return { ...defaultSettings };
}

module.exports = {
  EXCLUDED_KEYS,
  defaultSettings,
  normalizeAccount,
  accountJid,
  normalizeValue,
  isPersistableKey,
  sanitizeSettings,
  mergeSettings,
  getDefaultSettings
};
