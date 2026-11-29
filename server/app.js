import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { AiProviderError, createOpenAiService } from './openai.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function sendAiError(res, error, aiService) {
  const safeError = error instanceof AiProviderError
    ? error
    : new AiProviderError(
      'api_unavailable',
      'OpenAI Unavailable',
      'The AI request could not be completed. Please try again.',
      500
    );

  console.warn(`AI request failed: ${safeError.status}`);
  const providerStatus = aiService.getStatus();
  return res.status(safeError.httpStatus).json({
    ...providerStatus,
    error: safeError.message,
    status: safeError.status,
    label: safeError.label,
  });
}

export function createApp({ aiService = createOpenAiService() } = {}) {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '25mb' }));

  const dataFile = path.join(__dirname, 'reports_data.json');
  let reports = [];

  try {
    if (fs.existsSync(dataFile)) {
      reports = JSON.parse(fs.readFileSync(dataFile, 'utf-8'));
    }
  } catch {
    console.warn('Could not read reports data file, initializing empty store.');
  }

  const saveReportsToFile = () => {
    try {
      fs.writeFileSync(dataFile, JSON.stringify(reports, null, 2));
    } catch (error) {
      console.warn('Could not persist reports data file:', error.message);
    }
  };

  app.get('/api/health', (req, res) => {
    res.json({
      status: 'healthy',
      platform: 'AirGuard AI Server',
      version: '2.4.0',
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/ai/status', (req, res) => {
    res.json(aiService.getStatus());
  });

  app.post('/api/ai/test-connection', async (req, res) => {
    try {
      res.json(await aiService.testConnection());
    } catch (error) {
      sendAiError(res, error, aiService);
    }
  });

  app.get('/api/reports', (req, res) => {
    res.json(reports);
  });

  app.post('/api/reports', (req, res) => {
    const { type, description, lat, lon, locationName, imageUrl, aiIdentifiedSource, aiConfidence } = req.body;
    if (!description || !type) {
      return res.status(400).json({ error: 'Missing required report fields' });
    }

    const newReport = {
      id: `rep-${Date.now()}`,
      type,
      description,
      lat: Number(lat) || 28.6139,
      lon: Number(lon) || 77.2090,
      locationName: locationName || 'Reported Location',
      imageUrl: imageUrl || null,
      aiConfidence: aiConfidence || 0.92,
      aiIdentifiedSource: aiIdentifiedSource || type.toUpperCase(),
      status: 'submitted',
      timestamp: 'Just now',
      upvotes: 1,
    };

    reports.unshift(newReport);
    saveReportsToFile();
    return res.status(201).json(newReport);
  });

  app.post('/api/reports/:id/upvote', (req, res) => {
    const report = reports.find((item) => item.id === req.params.id);
    if (!report) return res.status(404).json({ error: 'Report not found' });
    report.upvotes += 1;
    saveReportsToFile();
    return res.json(report);
  });

  app.post('/api/ai/family-plan', async (req, res) => {
    const { prompt } = req.body;
    if (typeof prompt !== 'string' || !prompt.trim()) {
      return res.status(400).json({ error: 'Prompt is required' });
    }
    try {
      const output = await aiService.generateText(prompt, true);
      return res.json({ output });
    } catch (error) {
      return sendAiError(res, error, aiService);
    }
  });

  app.post('/api/ai/chat', async (req, res) => {
    const { prompt } = req.body;
    if (typeof prompt !== 'string' || !prompt.trim()) {
      return res.status(400).json({ error: 'Prompt is required' });
    }
    try {
      const output = await aiService.generateText(prompt);
      return res.json({ output });
    } catch (error) {
      return sendAiError(res, error, aiService);
    }
  });

  const analyzeImage = (defaultPrompt) => async (req, res) => {
    const { prompt, imageBase64 } = req.body;
    if (typeof imageBase64 !== 'string' || !imageBase64.trim()) {
      return res.status(400).json({ error: 'imageBase64 is required' });
    }

    const dataUrl = imageBase64.startsWith('data:image/')
      ? imageBase64
      : `data:image/jpeg;base64,${imageBase64}`;

    try {
      const output = await aiService.analyzeImage(prompt || defaultPrompt, dataUrl);
      return res.json({ output: JSON.parse(output) });
    } catch (error) {
      return sendAiError(res, error, aiService);
    }
  };

  app.post(
    '/api/ai/analyze-scene',
    analyzeImage(`Analyze this image for signs of outdoor urban air pollution (smoke plumes, garbage burning, construction dust clouds, diesel vehicle exhaust, industrial chimneys).
Return ONLY a JSON object:
{
  "detectedSources": ["string"],
  "severityEstimate": "Moderate" | "Heavy" | "Hazardous",
  "confidenceScore": number (0 to 1),
  "explanation": "string (plain observation)",
  "recommendedCategory": "garbage_burning" | "construction_dust" | "industrial_smoke" | "vehicle_emissions" | "road_dust",
  "suggestedAction": "string"
}`)
  );

  app.post(
    '/api/ai/analyze-indoor',
    analyzeImage(`Analyze this room/kitchen image for indoor air pollution hazards (unvented gas stove, smoking residue, open incense/candles, dust traps, damp carpets, open windows adjacent to traffic).
Return ONLY JSON:
{
  "hazardsFound": [
    { "source": "string", "risk": "High"|"Medium"|"Low", "fix": "string", "pmImpact": "string" }
  ],
  "overallIndoorScore": number,
  "topRecommendation": "string"
}`)
  );

  const distPath = path.join(__dirname, '../dist');
  if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  return app;
}
