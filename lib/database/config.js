'use strict';

/**
 * Central database configuration.
 *
 * Edit `uri` below or set MONGODB_URI in config.env / the environment.
 * Environment values always win, so production deployments can override this
 * file without editing code.
 */

const fs = require('fs');
const path = require('path');

// Allow this module to be used even before setting.js has loaded config.env.
const envFile = path.join(__dirname, '..', '..', 'config.env');
if (!process.env.MONGODB_URI && fs.existsSync(envFile)) {
  require('dotenv').config({ path: envFile });
}

function positiveNumber(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

module.exports = {
  // Add your MongoDB Atlas / server URL here.
  uri: process.env.MONGODB_URI || 'mongodb+srv://ceyadsdigital_db_user:CREADG4ieFnFyH40@cluster0.z6j1nkd.mongodb.net/DEW_MD?retryWrites=true&w=majority',

  // Database and collection that store one document per bot account.
  dbName: process.env.MONGODB_DB || 'DEW_MD',
  collection: process.env.DB_COLLECTION || 'bot_settings',

  // Realtime fallback polling when change streams are unavailable.
  pollMs: positiveNumber(process.env.DB_POLL_MS, 5000),

  // Keep the bot running on the local JSON store if MongoDB is unreachable.
  fallback: String(process.env.DB_FALLBACK ?? 'true').toLowerCase() !== 'false',

  // MongoDB connection timeout.
  connectTimeoutMs: positiveNumber(process.env.DB_CONNECT_TIMEOUT_MS, 5000),

  // Only used by the local fallback backend.
  localDir: path.join(__dirname, '..', '..', 'data', 'settings')
};
