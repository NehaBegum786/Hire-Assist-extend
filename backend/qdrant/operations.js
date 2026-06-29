// backend/qdrant/operations.js
const { QdrantClient } = require('@qdrant/js-client-rest');
const { qdrantUrl, qdrantApiKey } = require('../config');

// Initialize client (reuse singleton)
let client;
function getClient() {
  if (!client) {
    client = new QdrantClient({
      url: qdrantUrl,
      apiKey: qdrantApiKey,
    });
  }
  return client;
}

/**
 * Upserts a single vector into a collection.
 * @param {string} collectionName - Qdrant collection name.
 * @param {string} pointId - Unique ID for the point.
 * @param {Array<number>} vector - Float array.
 * @param {object} payload - Additional payload metadata.
 */
async function upsertVector(collectionName, pointId, vector, payload = {}) {
  const client = getClient();
  // Ensure collection exists (ignore if already created)
  try {
    await client.getCollection(collectionName);
  } catch (e) {
    // If not found, create with default params (vector size 384 assumed)
    await client.createCollection(collectionName, {
      vectors: { size: vector.length, distance: 'Cosine' },
    });
  }
  await client.upsert(collectionName, {
    points: [
      {
        id: pointId,
        vector,
        payload,
      },
    ],
  });
  return true;
}

module.exports = { upsertVector };
