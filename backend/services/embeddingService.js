// backend/services/embeddingService.js
// Simple TF-IDF based embeddings for hackathon demo.
// Uses a fixed vocabulary of common tech/career terms.
const vocab = require('../data/vocab.json'); // will create if missing
const { generateEmbedding } = (() => {
  // Build term-index map
  const termToIdx = {};
  vocab.forEach((term, i) => {
    termToIdx[term] = i;
  });
  const vocabSize = vocab.length;
  const DIM = 384; // output dimension (will truncate/pad)

  function textToVector(text) {
    const vec = new Float32Array(DIM);
    const tokens = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .split(/\s+/)
      .filter(Boolean);
    const tf = {};
    tokens.forEach((t) => {
      if (termToIdx[t] !== undefined) {
        tf[t] = (tf[t] || 0) + 1;
      }
    });
    const maxTf = Math.max(...Object.values(tf), 1);
    // Simple TF-IDF weighting (IDF approximated as 1 for demo)
    Object.entries(tf).forEach(([term, count]) => {
      const idx = termToIdx[term];
      const weight = (count / maxTf);
      // distribute weight across vector (simple hashing)
      const pos = idx % DIM;
      vec[pos] += weight;
    });
    // Normalize to unit length
    let norm = 0;
    for (let i = 0; i < DIM; i++) {
      norm += vec[i] * vec[i];
    }
    norm = Math.sqrt(norm) || 1;
    for (let i = 0; i < DIM; i++) {
      vec[i] /= norm;
    }
    return vec;
  }

  return { generateEmbedding: textToVector };
})();

module.exports = { generateEmbedding };
