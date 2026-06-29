// backend/services/scoringService.js
/**
 * Calculates the final readiness score based on component scores.
 * @param {object} params - Scores (0-100) for each component.
 * @param {number} params.resumeScore
 * @param {number} params.communicationScore
 * @param {number} params.skillMatchScore
 * @param {number} params.confidenceScore
 * @returns {{score:number,label:string,breakdown:object}}
 */
function calculateReadinessScore({ resumeScore, communicationScore, skillMatchScore, confidenceScore }) {
  const weighted =
    resumeScore * 0.3 +
    communicationScore * 0.25 +
    skillMatchScore * 0.3 +
    confidenceScore * 0.15;
  const score = Math.round(weighted);
  let label = '';
  if (score >= 90) label = 'Interview Ready';
  else if (score >= 75) label = 'Strong Candidate';
  else if (score >= 60) label = 'Getting There';
  else if (score >= 40) label = 'Needs Work';
  else label = 'Early Stage';
  return {
    score,
    label,
    breakdown: {
      resume: resumeScore,
      communication: communicationScore,
      skillMatch: skillMatchScore,
      confidence: confidenceScore,
    },
  };
}

module.exports = { calculateReadinessScore };
