// backend/routes/interview.js
const express = require('express');
const router = express.Router();

/**
 * POST /api/interview/:sessionId
 * Body: { answers: object }
 * Returns mock feedback for interview preparation.
 */
router.post('/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { answers } = req.body;
    // In a full implementation, you would evaluate answers using the interviewCoach agent.
    res.json({ sessionId, feedback: 'Interview feedback placeholder', receivedAnswers: answers || {} });
  } catch (err) {
    console.error('[Interview] error:', err);
    res.status(500).json({ error: err.message || 'Interview route failed' });
  }
});

module.exports = router;
