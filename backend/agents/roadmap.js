// backend/agents/roadmap.js
module.exports.analyze = async function({ skillGaps, targetRoles, experienceYears }) {
  // Placeholder: generate a simple career roadmap summary
  return {
    steps: [
      'Complete advanced JavaScript course',
      'Build a full‑stack project using React and Node.js',
      'Contribute to open‑source to showcase skills',
      `Target role: ${targetRoles[0] || 'Software Engineer'}`,
    ],
    estimatedTimeMonths: 6,
  };
};
