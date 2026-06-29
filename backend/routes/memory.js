// backend/routes/memory.js
const express = require('express');
const router = express.Router();

/**
 * GET /api/memory/:sessionId
 * Returns stored vector data placeholder.
 */
router.get('/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    // Placeholder response – in a full app you'd query Qdrant for stored vectors.
    res.json({ sessionId, message: 'Memory data placeholder' });
  } catch (err) {
    console.error('[Memory] error:', err);
    res.status(500).json({ error: err.message || 'Memory route failed' });
  }
});

module.exports = router;
