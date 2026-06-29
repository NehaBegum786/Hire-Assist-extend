// backend/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');

const { ensureCollections } = require('./qdrant/collections');

// Import existing routes (legacy)
const parseResumeRouter = require('./routes/parseResume');
const analyzeResumeRouter = require('./routes/analyzeResume');
const getJobsRouter = require('./routes/getJobs');
const careerInsightsRouter = require('./routes/careerInsights');

// Import new routes (to be created later)
const voiceRouter = require('./routes/voice');
const onboardingRouter = require('./routes/onboarding');
const dashboardRouter = require('./routes/dashboard');
const interviewRouter = require('./routes/interview');
const memoryRouter = require('./routes/memory');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' })); // increase body limit for audio uploads
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Ensure Qdrant collections exist before handling any request
ensureCollections().catch(err => {
  console.error('Failed to ensure Qdrant collections:', err);
  process.exit(1);
});

// Legacy routes (preserve old API)
app.use('/api/parseResume', parseResumeRouter);
app.use('/api/analyzeResume', analyzeResumeRouter);
app.use('/api/getJobs', getJobsRouter);
app.use('/api/careerInsights', careerInsightsRouter);

// New routes
app.use('/api/voice', voiceRouter);
app.use('/api/onboarding', onboardingRouter);
app.use('/api/dashboard', dashboardRouter);
app.use('/api/interview', interviewRouter);
app.use('/api/memory', memoryRouter);

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
