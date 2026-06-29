// backend/agents/careerMentor.js
const { chatCompletion } = require('../services/groqService');

const SYSTEM_PROMPT = `You are a senior career mentor with 20+ years of tech experience. Combine the candidate's profile, voice analysis, and skill gaps to suggest:
- Career paths (array of objects with path_name, milestones, timeline)
- Short‑term goals (next 3 months)
- Medium‑term goals (next 1 year)
- Long‑term vision (5‑year outlook)
- Actionable advice (5 immediate steps)
- Strengths to leverage
- Risks to mitigate
Return JSON matching the type definitions in the frontend types file.`;

/**
 * @param {object} params
 * @param {object} params.profile – resumeAnalysis + jobMatching etc.
 * @param {object} params.voiceAnalysis
 * @param {object} params.skillGaps
 */
async function analyze({ profile, voiceAnalysis, skillGaps }) {
  const userPrompt = `Profile: ${JSON.stringify(profile)}\nVoice Analysis: ${JSON.stringify(voiceAnalysis)}\nSkill Gaps: ${JSON.stringify(skillGaps)}`;
  return await chatCompletion(SYSTEM_PROMPT, userPrompt, { temperature: 0.3 });
}

module.exports = { analyze };
