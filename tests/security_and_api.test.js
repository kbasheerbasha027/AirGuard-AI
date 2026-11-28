import test from 'node:test';
import assert from 'node:assert/strict';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

const BASE_URL = 'http://localhost:3001';

test('Security Check: Backend AI Status does NOT leak GEMINI_API_KEY', async () => {
  const res = await fetch(`${BASE_URL}/api/ai/status`);
  assert.equal(res.status, 200);
  const data = await res.json();
  
  assert.equal(data.configured, true);
  assert.equal(data.backendSecure, true);
  assert.ok(data.model);
  
  // CRITICAL: Ensure no key or token is leaked anywhere in the JSON response
  const rawBody = JSON.stringify(data);
  const key = process.env.GEMINI_API_KEY;
  if (key && key.length > 5) {
    assert.equal(rawBody.includes(key), false, 'API Key MUST NOT be leaked in status response');
  }
});

test('Live Gemini AI: Chat endpoint returns streaming response', async () => {
  const res = await fetch(`${BASE_URL}/api/ai/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      prompt: 'Respond in 10 words: What is AirGuard AI?',
    }),
  });
  
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.ok(data.output, 'Output text should be returned');
  assert.ok(data.output.length > 5);

  // Ensure key is not in response
  const key = process.env.GEMINI_API_KEY;
  if (key && key.length > 5) {
    assert.equal(JSON.stringify(data).includes(key), false);
  }
});

test('Live Gemini AI: Family Plan structured generation returns valid JSON', async () => {
  const res = await fetch(`${BASE_URL}/api/ai/family-plan`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      prompt: `Generate JSON with summary and risk_level: "High" for Delhi AQI 280. Return JSON matching: {"summary": string, "risk_level": "High"}`,
    }),
  });

  assert.equal(res.status, 200);
  const data = await res.json();
  assert.ok(data.output);
  const parsed = JSON.parse(data.output);
  assert.equal(parsed.risk_level, 'High');
});

test('Live Gemini AI: Outdoor Scene Vision Analysis endpoint', async () => {
  // 1x1 transparent PNG in base64
  const sampleBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

  const res = await fetch(`${BASE_URL}/api/ai/analyze-scene`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      imageBase64: sampleBase64,
      prompt: `Analyze this sample image for air pollution. Return JSON matching: {"severityEstimate": "Moderate", "explanation": string}`,
    }),
  });

  assert.equal(res.status, 200);
  const data = await res.json();
  assert.ok(data.output);
});

test('Error Handling: Missing prompt returns 400', async () => {
  const res = await fetch(`${BASE_URL}/api/ai/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  });
  assert.equal(res.status, 400);
});
