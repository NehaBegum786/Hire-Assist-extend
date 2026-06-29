// backend/qdrant/client.js
const { QdrantClient } = require('@qdrant/js-client-rest');
const config = require('../config');

const client = new QdrantClient({
  url: config.qdrantUrl,
  apiKey: config.qdrantApiKey,
});

client
  .getCollections()
  .then(() => console.log('[Qdrant] Connected successfully'))
  .catch((err) => console.error('[Qdrant] Connection error:', err));

module.exports = client;
