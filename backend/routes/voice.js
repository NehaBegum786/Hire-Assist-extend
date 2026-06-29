// backend/routes/voice.js
const express = require('express');
const router = express.Router();
const { transcribeVoice } = require('../omi/transcription');

/**
 * POST /api/voice
 * Body: { audioBase64: string, mimeType: string }
 */
router.post('/', async (req, res) => {
  try {
    const { audioBase64, mimeType } = req.body;
    if (!audioBase64 || !mimeType) {
      return res.status(400).json({ error: 'audioBase64 and mimeType required' });
    }
    const result = await transcribeVoice(audioBase64, mimeType);
    res.json(result);
  } catch (err) {
    console.error('[Voice] error:', err);
    res.status(500).json({ error: err.message || 'Voice transcription failed' });
  }
});

module.exports = router;
