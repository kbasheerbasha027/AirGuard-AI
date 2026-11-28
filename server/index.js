import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from root .env and local
dotenv.config({ path: path.join(__dirname, '../.env') });
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '25mb' }));

// In-memory reports store with local file fallback
const DATA_FILE = path.join(__dirname, 'reports_data.json');
let reports = [];

try {
  if (fs.existsSync(DATA_FILE)) {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    reports = JSON.parse(raw);
  }
} catch (e) {
  console.warn('Could not read reports data file, initializing empty store.');
}

const saveReportsToFile = () => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(reports, null, 2));
  } catch (e) {
    console.warn('Could not persist reports data file:', e);
  }
};

/**
 * Secure Gemini Caller:
 * - Uses process.env.GEMINI_API_KEY exclusively on the server
 * - Automatically selects supported Gemini Flash models (gemini-2.5-flash, gemini-1.5-flash, gemini-flash-latest)
 * - Sanitizes all error messages to NEVER leak or echo the API key
 */
const callGemini = async (contents, generationConfig = {}) => {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    const err = new Error('GEMINI_API_KEY is not configured on the backend server.');
    err.status = 503;
    throw err;
  }

  const candidateModels = ['gemini-2.5-flash', 'gemini-1.5-flash', 'gemini-flash-latest'];
  let lastError = null;

  for (const model of candidateModels) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents, generationConfig }),
      });

      if (res.status === 404) {
        // Model not available for this key, fall through to next candidate
        continue;
      }

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        const rawMessage = errJson.error?.message || `Google API error (HTTP ${res.status})`;
        // Sanitize: remove any occurrence of the apiKey in error string
        const sanitized = rawMessage.replace(new RegExp(apiKey, 'g'), '[REDACTED]');
        const error = new Error(sanitized);
        error.status = res.status;
        throw error;
      }

      const data = await res.json();
      return data;
    } catch (e) {
      if (e.status === 404) continue;
      lastError = e;
      break;
    }
  }

  throw lastError || new Error('No compatible Gemini model found for this key.');
};

// Health Check
app.get('/api/health', (req, res) => {
  const isConfigured = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 10);
  res.json({
    status: 'healthy',
    platform: 'AirGuard AI Server',
    version: '2.4.0',
    geminiKeyConfigured: isConfigured,
    timestamp: new Date().toISOString(),
  });
});

// AI Backend Status Check (Guarantees zero exposure of secret key)
app.get('/api/ai/status', (req, res) => {
  const isConfigured = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 10);
  res.json({
    configured: isConfigured,
    model: 'gemini-2.5-flash',
    provider: 'Google Gemini AI',
    backendSecure: true,
  });
});

// Community Reports API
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
  res.status(201).json(newReport);
});

app.post('/api/reports/:id/upvote', (req, res) => {
  const { id } = req.params;
  const report = reports.find((r) => r.id === id);
  if (report) {
    report.upvotes += 1;
    saveReportsToFile();
    return res.json(report);
  }
  res.status(404).json({ error: 'Report not found' });
});

// AI Family Plan Server Proxy
app.post('/api/ai/family-plan', async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const data = await callGemini(
      [{ parts: [{ text: prompt }] }],
      {
        responseMimeType: 'application/json',
        temperature: 0.2,
      }
    );

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    res.json({ output: text });
  } catch (err) {
    console.error('Server Gemini plan error:', err.message);
    res.status(err.status || 500).json({ error: err.message });
  }
});

// AI Chat Server Proxy
app.post('/api/ai/chat', async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const data = await callGemini(
      [{ parts: [{ text: prompt }] }],
      {
        temperature: 0.3,
      }
    );

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    res.json({ output: text });
  } catch (err) {
    console.error('Server Gemini chat error:', err.message);
    res.status(err.status || 500).json({ error: err.message });
  }
});

// AI Outdoor Scene Vision Server Proxy
app.post('/api/ai/analyze-scene', async (req, res) => {
  try {
    const { prompt, imageBase64 } = req.body;
    if (!imageBase64) {
      return res.status(400).json({ error: 'imageBase64 is required' });
    }

    const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');
    const data = await callGemini(
      [
        {
          parts: [
            {
              text: prompt || `Analyze this image for signs of outdoor urban air pollution (smoke plumes, garbage burning, construction dust clouds, diesel vehicle exhaust, industrial chimneys).
Return ONLY a JSON object:
{
  "detectedSources": ["string"],
  "severityEstimate": "Moderate" | "Heavy" | "Hazardous",
  "confidenceScore": number (0 to 1),
  "explanation": "string (plain observation)",
  "recommendedCategory": "garbage_burning" | "construction_dust" | "industrial_smoke" | "vehicle_emissions" | "road_dust",
  "suggestedAction": "string"
}`,
            },
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: cleanBase64,
              },
            },
          ],
        },
      ],
      {
        responseMimeType: 'application/json',
      }
    );

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    res.json({ output: text ? JSON.parse(text) : null });
  } catch (err) {
    console.error('Server Gemini vision error:', err.message);
    res.status(err.status || 500).json({ error: err.message });
  }
});

// AI Indoor Room Vision Server Proxy
app.post('/api/ai/analyze-indoor', async (req, res) => {
  try {
    const { prompt, imageBase64 } = req.body;
    if (!imageBase64) {
      return res.status(400).json({ error: 'imageBase64 is required' });
    }

    const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');
    const data = await callGemini(
      [
        {
          parts: [
            {
              text: prompt || `Analyze this room/kitchen image for indoor air pollution hazards (unvented gas stove, smoking residue, open incense/candles, dust traps, damp carpets, open windows adjacent to traffic).
Return ONLY JSON:
{
  "hazardsFound": [
    { "source": "string", "risk": "High"|"Medium"|"Low", "fix": "string", "pmImpact": "string" }
  ],
  "overallIndoorScore": number,
  "topRecommendation": "string"
}`,
            },
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: cleanBase64,
              },
            },
          ],
        },
      ],
      {
        responseMimeType: 'application/json',
      }
    );

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    res.json({ output: text ? JSON.parse(text) : null });
  } catch (err) {
    console.error('Server Gemini indoor vision error:', err.message);
    res.status(err.status || 500).json({ error: err.message });
  }
});

// Serve frontend in production
const distPath = path.join(__dirname, '../dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`AirGuard AI API Server running on http://localhost:${PORT}`);
});
