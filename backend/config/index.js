// backend/config/index.js
require('dotenv').config();

const requiredEnv = [
  'GROQ_API_KEY',
  'QDRANT_URL',
  'QDRANT_API_KEY',
  'ADZUNA_APP_ID',
  'ADZUNA_APP_KEY',
];

requiredEnv.forEach((key) => {
  if (!process.env[key]) {
    console.error(`Missing required env var: ${key}`);
    process.exit(1);
  }
});

module.exports = {
  groqApiKey: process.env.GROQ_API_KEY,
  qdrantUrl: process.env.QDRANT_URL,
  qdrantApiKey: process.env.QDRANT_API_KEY,
  adzunaAppId: process.env.ADZUNA_APP_ID,
  adzunaAppKey: process.env.ADZUNA_APP_KEY,
};
