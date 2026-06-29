// backend/utils/helpers.js
const { v4: uuidv4 } = require('uuid');

/** Generate a new UUID */
function generateId() {
  return uuidv4();
}

/** Current ISO timestamp */
function now() {
  return new Date().toISOString();
}

/** Safely parse JSON, return fallback */
function safeParse(jsonString, fallback = {}) {
  try {
    return JSON.parse(jsonString);
  } catch (e) {
    console.warn('JSON parse error:', e);
    return fallback;
  }
}

module.exports = { generateId, now, safeParse };
