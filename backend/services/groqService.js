// backend/services/groqService.js
const fetch = require('node-fetch');
const FormData = require('form-data');
const { GROQ_API_KEY, GROQ_MODEL, GROQ_WHISPER_MODEL } = require('../config');

const GROQ_CHAT_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_AUDIO_ENDPOINT = 'https://api.groq.com/openai/v1/audio/transcriptions';

/**
 * Helper to strip markdown code fences from a response string.
 */
function sanitizeJson(response) {
  // Remove ```json ... ``` or ``` ... ```
  return response.replace(/```json\n?|```\n?|```/g, '').trim();
}

/**
 * Perform a chat completion with Groq.
 * @param {string} systemPrompt
 * @param {string} userPrompt
 * @param {object} options
 * @returns {Promise<any>} Parsed JSON response.
 */
async function chatCompletion(systemPrompt, userPrompt, options = {}) {
  const { temperature = 0.3, max_tokens = 2048 } = options;
  const payload = {
    model: GROQ_MODEL || 'llama-3.3-70b-versatile',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    temperature,
    max_tokens,
  };

  const response = await fetch(GROQ_CHAT_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Groq chat error: ${response.status} ${err}`);
  }

  const data = await response.json();
  const raw = data.choices?.[0]?.message?.content || '';
  const cleaned = sanitizeJson(raw);
  try {
    return JSON.parse(cleaned);
  } catch (e) {
    // Return raw string if parsing fails
    return raw;
  }
}

/**
 * Transcribe audio using Groq Whisper.
 * @param {Buffer} audioBuffer
 * @param {string} mimeType e.g., 'audio/webm'
 * @returns {Promise<{text:string, duration:number}>}
 */
async function transcribeAudio(audioBuffer, mimeType) {
  const form = new FormData();
  form.append('file', audioBuffer, { filename: 'audio.webm', contentType: mimeType });
  form.append('model', GROQ_WHISPER_MODEL || 'whisper-large-v3');

  const response = await fetch(GROQ_AUDIO_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${GROQ_API_KEY}`,
    },
    body: form,
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Groq transcription error: ${response.status} ${err}`);
  }

  const result = await response.json();
  return {
    text: result.text,
    duration: result.duration || 0,
  };
}

module.exports = {
  chatCompletion,
  transcribeAudio,
};
