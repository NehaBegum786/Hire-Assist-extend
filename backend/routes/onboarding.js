// backend/routes/onboarding.js
const express = require('express');
const router = express.Router();
const { orchestrate } = require('../lyzr/orchestrator');

/**
 * POST /api/onboarding
 * Body: { userId: string, resume: string (base64), audioIntro?: string }
 */
router.post('/', async (req, res) => {
  try {
    const { userId, resume, audioIntro } = req.body;
    if (!userId || !resume) {
      return res.status(400).json({ error: 'userId and resume are required' });
    }
    const result = await orchestrate({ resumeText: resume, voiceTranscript: audioIntro, location: null });
    res.json(result);
  } catch (err) {
    console.error('[Onboarding] error:', err);
    res.status(500).json({ error: err.message || 'Onboarding failed' });
  }
});

module.exports = router;
