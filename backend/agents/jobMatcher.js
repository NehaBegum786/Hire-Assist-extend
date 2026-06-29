// backend/agents/jobMatcher.js
module.exports.analyze = async function({ skills, experience, location }) {
  // Placeholder: return mock job matching data
  return {
    overall_match_score: 70,
    top_5_matching_roles: [
      { role: 'Software Engineer', match_percentage: 90 },
      { role: 'Frontend Developer', match_percentage: 85 },
      { role: 'Backend Engineer', match_percentage: 80 },
      { role: 'Full Stack Engineer', match_percentage: 78 },
      { role: 'DevOps Engineer', match_percentage: 70 },
    ],
  };
};
