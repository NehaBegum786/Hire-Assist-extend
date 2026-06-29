// backend/lyzr/orchestrator.js
const { v4: uuidv4 } = require('uuid');
const { analyze: resumeAnalyze } = require('../agents/resumeAnalyzer');
const { analyze: voiceAnalyze } = require('../agents/voicePersonality');
const { analyze: jobMatch } = require('../agents/jobMatcher');
const { analyze: skillGap } = require('../agents/skillGap');
const { analyze: roadmap } = require('../agents/roadmap');
const { generateQuestions } = require('../agents/interviewCoach');
const { analyze: careerMentor } = require('../agents/careerMentor');
const { upsertVector } = require('../qdrant/operations');
const { generateEmbedding } = require('../services/embeddingService');
const { calculateReadinessScore } = require('../services/scoringService');

/**
 * Orchestrates the full onboarding pipeline.
 * @param {Object} payload { resumeText, voiceTranscript, location }
 * @returns {Object} consolidated profile with all agent outputs and placement score
 */
async function orchestrate({ resumeText, voiceTranscript, location }) {
  const sessionId = uuidv4();

  // ---- Tier 1: parallel resume and voice analysis ----
  const [resumeResult, voiceResult] = await Promise.all([
    resumeAnalyze(resumeText),
    voiceAnalyze(voiceTranscript),
  ]);

  // Store embeddings for later semantic search
  const resumeVec = generateEmbedding(JSON.stringify(resumeResult));
  const voiceVec = generateEmbedding(JSON.stringify(voiceResult));
  await upsertVector('resumes', sessionId, resumeVec, { sessionId, timestamp: new Date().toISOString() });
  await upsertVector('voice_transcripts', sessionId, voiceVec, { sessionId, timestamp: new Date().toISOString() });

  // ---- Tier 2: job matching and skill gap detection ----
  const jobMatchResult = await jobMatch({
    skills: resumeResult.technical_skills || [],
    experience: resumeResult.experience_years || 0,
    location,
  });

  const skillGapResult = await skillGap({
    currentSkills: resumeResult.technical_skills || [],
    targetRoles: resumeResult.recommended_roles || [],
  });

  // Optional: store job description embeddings for semantic memory
  if (jobMatchResult && jobMatchResult.top_5_matching_roles) {
    const jobVectors = await Promise.all(
      jobMatchResult.top_5_matching_roles.map((r) => generateEmbedding(r.role || ''))
    );
    for (let i = 0; i < jobVectors.length; i++) {
      await upsertVector(
        'job_descriptions',
        `${sessionId}_job_${i}`,
        jobVectors[i],
        {
          role: jobMatchResult.top_5_matching_roles[i].role,
          match: jobMatchResult.top_5_matching_roles[i].match_percentage,
          timestamp: new Date().toISOString(),
        }
      );
    }
  }

  // ---- Tier 3: roadmap, interview coaching, career mentorship ----
  const roadmapResult = await roadmap({
    skillGaps: skillGapResult.missing_skills || {},
    targetRoles: resumeResult.recommended_roles || [],
    experienceYears: resumeResult.experience_years || 0,
  });

  const interviewQuestions = await generateQuestions(
    resumeResult.recommended_roles?.[0] || 'Software Engineer',
    resumeResult.technical_skills || []
  );

  const careerMentorResult = await careerMentor({
    profile: resumeResult,
    voiceAnalysis: voiceResult,
    skillGaps: skillGapResult,
  });

  // ---- Placement readiness score ----
  const placementScore = calculateReadinessScore({
    resumeScore: resumeResult.ats_score || 0,
    communicationScore: voiceResult.communication_score || 0,
    skillMatchScore: jobMatchResult.overall_match_score || 0,
    confidenceScore: voiceResult.confidence_level || 0,
  });

  return {
    sessionId,
    resume: resumeResult,
    voice: voiceResult,
    jobMatch: jobMatchResult,
    skillGap: skillGapResult,
    roadmap: roadmapResult,
    interview: { questions: interviewQuestions },
    careerMentor: careerMentorResult,
    placementScore,
  };
}

module.exports = { orchestrate };
