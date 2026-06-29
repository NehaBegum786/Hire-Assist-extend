// backend/routes/dashboard.js
const express = require('express');
const router = express.Router();
const { orchestrate } = require('../lyzr/orchestrator');

/**
 * GET /api/dashboard/:sessionId
 * Returns consolidated onboarding profile for a given session.
 */
router.get('/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    // For demo purposes, retrieve stored vectors or return placeholder.
    // In a full implementation, you would query Qdrant for the session data.
    res.json({ sessionId, message: 'Dashboard data placeholder' });
  } catch (err) {
    console.error('[Dashboard] error:', err);
    res.status(500).json({ error: err.message || 'Dashboard failed' });
  }
});

module.exports = router;
