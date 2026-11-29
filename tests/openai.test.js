import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyOpenAiError, createOpenAiService, getOpenAiConfig } from '../server/openai.js';

test('OpenAI configuration uses the backend key and configurable model', () => {
  assert.deepEqual(getOpenAiConfig({ OPENAI_API_KEY: '  server-secret  ', OPENAI_MODEL: 'gpt-custom' }), {
    apiKey: 'server-secret',
    model: 'gpt-custom',
  });
  assert.deepEqual(getOpenAiConfig({}), { apiKey: '', model: 'gpt-5.5' });
});

test('missing OpenAI key is reported without making a provider request', async () => {
  let calls = 0;
  const service = createOpenAiService({
    env: {},
    client: { responses: { create: async () => { calls += 1; return { output_text: 'ok' }; } } },
  });

  assert.equal(service.getStatus().status, 'missing_key');
  await assert.rejects(service.testConnection(), { status: 'missing_key' });
  assert.equal(calls, 0);
});

test('Responses API requests use the configured model and JSON output format', async () => {
  let captured;
  const service = createOpenAiService({
    env: { OPENAI_API_KEY: 'server-only', OPENAI_MODEL: 'gpt-test' },
    client: {
      responses: {
        create: async (options) => {
          captured = options;
          return { output_text: '{"ok":true}' };
        },
      },
    },
  });

  assert.equal(await service.generateText('Create JSON.', true), '{"ok":true}');
  assert.equal(captured.model, 'gpt-test');
  assert.deepEqual(captured.text, { format: { type: 'json_object' } });
});

test('vision requests pass the image to the Responses API as multimodal input', async () => {
  let captured;
  const service = createOpenAiService({
    env: { OPENAI_API_KEY: 'server-only' },
    client: {
      responses: {
        create: async (options) => {
          captured = options;
          return { output_text: '{"hazardsFound":[]}' };
        },
      },
    },
  });

  await service.analyzeImage('Inspect the room.', 'data:image/png;base64,abc');
  assert.equal(captured.input[0].content[0].text, 'Inspect the room.');
  assert.deepEqual(captured.input[0].content[1], {
    type: 'input_image',
    image_url: 'data:image/png;base64,abc',
  });
});

test('OpenAI auth, quota, rate-limit and network errors map to safe statuses', () => {
  assert.equal(classifyOpenAiError({ status: 401 }).status, 'authentication_failed');
  assert.equal(classifyOpenAiError({ status: 429, code: 'insufficient_quota' }).status, 'quota_issue');
  assert.equal(classifyOpenAiError({ status: 429, code: 'rate_limit_exceeded' }).status, 'rate_limited');
  assert.equal(classifyOpenAiError({ name: 'APIConnectionError' }).status, 'api_unavailable');
});
