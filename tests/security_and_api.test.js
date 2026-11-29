import test from 'node:test';
import assert from 'node:assert/strict';
import { AiProviderError } from '../server/openai.js';
import { createApp } from '../server/app.js';

async function withServer(aiService, run) {
  const server = createApp({ aiService }).listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  const address = server.address();
  try {
    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    server.closeAllConnections();
    server.close();
    server.unref();
  }
}

function createMockAiService(overrides = {}) {
  return {
    getStatus: () => ({
      configured: true,
      model: 'gpt-5.5',
      provider: 'OpenAI',
      backendSecure: true,
      status: 'not_tested',
      label: 'Connection Not Tested',
      message: 'Test the connection to verify OpenAI access.',
    }),
    testConnection: async () => ({
      configured: true,
      model: 'gpt-5.5',
      provider: 'OpenAI',
      backendSecure: true,
      status: 'connected',
      label: 'OpenAI Connected',
      message: 'OpenAI is reachable.',
    }),
    generateText: async () => 'A safe, grounded response.',
    analyzeImage: async () => '{"severityEstimate":"Moderate"}',
    ...overrides,
  };
}

test('AI status reports configuration without exposing credentials or claiming a live test', async () => {
  let connectionTests = 0;
  const aiService = createMockAiService({
    testConnection: async () => {
      connectionTests += 1;
      return { status: 'connected' };
    },
  });

  await withServer(aiService, async (baseUrl) => {
    const res = await fetch(`${baseUrl}/api/ai/status`);
    const data = await res.json();
    assert.equal(res.status, 200);
    assert.equal(data.configured, true);
    assert.equal(data.status, 'not_tested');
    assert.equal(data.provider, 'OpenAI');
    assert.equal(JSON.stringify(data).includes('OPENAI_API_KEY'), false);
    assert.equal(connectionTests, 0);

    const testRes = await fetch(`${baseUrl}/api/ai/test-connection`, { method: 'POST' });
    const testData = await testRes.json();
    assert.equal(testData.status, 'connected');
    assert.equal(connectionTests, 1);
  });
});

test('chat endpoint preserves the { output } response contract', async () => {
  await withServer(createMockAiService(), async (baseUrl) => {
    const res = await fetch(`${baseUrl}/api/ai/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: 'Give practical advice using this provided AQI.' }),
    });

    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { output: 'A safe, grounded response.' });
  });
});

test('family-plan endpoint preserves its JSON-string output contract', async () => {
  const expectedPlan = '{"summary":"Stay indoors","risk_level":"High"}';
  await withServer(createMockAiService({
    generateText: async (prompt, jsonOutput) => {
      assert.equal(jsonOutput, true);
      assert.match(prompt, /family/i);
      return expectedPlan;
    },
  }), async (baseUrl) => {
    const res = await fetch(`${baseUrl}/api/ai/family-plan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: 'Create a family plan from the provided telemetry.' }),
    });

    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { output: expectedPlan });
  });
});

test('AI endpoints validate required fields and return safe provider errors', async () => {
  const aiService = createMockAiService({
    generateText: async () => {
      throw new AiProviderError(
        'authentication_failed',
        'API Authentication Failed',
        'OpenAI rejected the server API key. Verify OPENAI_API_KEY in the backend environment.',
        502
      );
    },
  });

  await withServer(aiService, async (baseUrl) => {
    const missingPrompt = await fetch(`${baseUrl}/api/ai/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    assert.equal(missingPrompt.status, 400);

    const failedRequest = await fetch(`${baseUrl}/api/ai/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: 'Test' }),
    });
    const body = await failedRequest.text();
    assert.equal(failedRequest.status, 502);
    assert.match(body, /authentication_failed/);
    assert.equal(body.includes('OPENAI_API_KEY='), false);
  });
});

test('connection test reports quota failures as billing issues', async () => {
  const aiService = createMockAiService({
    testConnection: async () => {
      throw new AiProviderError(
        'quota_issue',
        'API Quota/Billing Issue',
        'The OpenAI account has a quota or billing issue. Check its billing and usage limits.',
        503
      );
    },
  });

  await withServer(aiService, async (baseUrl) => {
    const res = await fetch(`${baseUrl}/api/ai/test-connection`, { method: 'POST' });
    const data = await res.json();
    assert.equal(res.status, 503);
    assert.equal(data.status, 'quota_issue');
    assert.equal(data.label, 'API Quota/Billing Issue');
  });
});
