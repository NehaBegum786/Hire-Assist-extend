// backend/qdrant/collections.js
const { QdrantClient } = require('@qdrant/js-client-rest');
const config = require('../config');

// Singleton client
let client;
function getClient() {
  if (!client) {
    client = new QdrantClient({
      url: config.qdrantUrl,
      apiKey: config.qdrantApiKey,
    });
  }
  return client;
}

/**
 * Ensure required Qdrant collections exist.
 * Creates collections with a default vector size of 384 (compatible with
 * embedding models used in the project) and a simple payload schema.
 */
async function ensureCollections() {
  const client = getClient();
  const collections = [
    {
      name: 'resumes',
      vectorSize: 384,
      payloadSchema: {
        sessionId: 'keyword',
        timestamp: 'datetime',
      },
    },
    {
      name: 'voice_transcripts',
      vectorSize: 384,
      payloadSchema: {
        sessionId: 'keyword',
        timestamp: 'datetime',
      },
    },
    {
      name: 'job_descriptions',
      vectorSize: 384,
      payloadSchema: {
        sessionId: 'keyword',
        role: 'keyword',
        match: 'float',
        timestamp: 'datetime',
      },
    },
  ];

  for (const col of collections) {
    try {
      // Try to fetch collection; if it exists we skip creation.
      await client.getCollection(col.name);
      console.log(`[Qdrant] Collection '${col.name}' already exists`);
    } catch (e) {
      // If not found, create it.
      console.log(`[Qdrant] Creating collection '${col.name}'`);
      await client.createCollection(col.name, {
        vectors: { size: col.vectorSize, distance: 'Cosine' },
        // Simple payload schema definition (optional)
        payload_schema: col.payloadSchema,
      });
    }
  }
  console.log('[Qdrant] All required collections are ready');
}

module.exports = { ensureCollections };
