import OpenAI from 'openai';

export function getOpenAiConfig(env = process.env) {
  return {
    apiKey: (env.OPENAI_API_KEY || '').trim(),
    model: (env.OPENAI_MODEL || 'gpt-5.5').trim() || 'gpt-5.5',
  };
}

export function classifyOpenAiError(error) {
  if (error instanceof AiProviderError) return error;

  const statusCode = Number(error?.status || error?.statusCode || 0);
  const errorCode = String(error?.code || error?.error?.code || '').toLowerCase();
  const errorText = String(error?.message || '').toLowerCase();

  if (
    statusCode === 402 ||
    errorCode === 'insufficient_quota' ||
    (statusCode === 429 && /quota|billing|payment/.test(`${errorCode} ${errorText}`))
  ) {
    return new AiProviderError(
      'quota_issue',
      'API Quota/Billing Issue',
      'The OpenAI account has a quota or billing issue. Check its billing and usage limits.',
      503
    );
  }
  if (statusCode === 401 || statusCode === 403) {
    return new AiProviderError(
      'authentication_failed',
      'API Authentication Failed',
      'OpenAI rejected the server API key. Verify OPENAI_API_KEY in the backend environment.',
      502
    );
  }
  if (statusCode === 429) {
    return new AiProviderError(
      'rate_limited',
      'API Rate Limited',
      'OpenAI is rate-limiting requests. Wait briefly and try again.',
      503
    );
  }
  if (!statusCode || error?.name === 'APIConnectionError' || error?.name === 'APIConnectionTimeoutError') {
    return new AiProviderError(
      'api_unavailable',
      'OpenAI Unavailable',
      'Could not reach OpenAI. Check the backend network connection and try again.',
      503
    );
  }
  return new AiProviderError(
    'api_unavailable',
    'OpenAI Unavailable',
    'The OpenAI request could not be completed. Please try again later.',
    502
  );
}

export class AiProviderError extends Error {
  constructor(status, label, message, httpStatus) {
    super(message);
    this.name = 'AiProviderError';
    this.status = status;
    this.label = label;
    this.httpStatus = httpStatus;
  }
}

export function createOpenAiService({ env = process.env, client: suppliedClient } = {}) {
  const config = getOpenAiConfig(env);
  let client = suppliedClient;

  const getClient = () => {
    if (!config.apiKey) {
      throw new AiProviderError(
        'missing_key',
        'API Key Missing',
        'The OpenAI API key is not configured on the backend.',
        503
      );
    }
    if (!client) client = new OpenAI({ apiKey: config.apiKey });
    return client;
  };

  const request = async (input, jsonOutput = false) => {
    try {
      const requestOptions = { model: config.model, input };
      if (jsonOutput) requestOptions.text = { format: { type: 'json_object' } };
      const response = await getClient().responses.create(requestOptions);
      if (!response.output_text) {
        throw new AiProviderError(
          'api_unavailable',
          'OpenAI Unavailable',
          'OpenAI returned an empty response. Please try again.',
          502
        );
      }
      return response.output_text;
    } catch (error) {
      throw classifyOpenAiError(error);
    }
  };

  return {
    getStatus() {
      return {
        configured: Boolean(config.apiKey),
        model: config.model,
        provider: 'OpenAI',
        backendSecure: true,
        status: config.apiKey ? 'not_tested' : 'missing_key',
        label: config.apiKey ? 'Connection Not Tested' : 'API Key Missing',
        message: config.apiKey
          ? 'The backend API key is configured. Test the connection to verify OpenAI access.'
          : 'OPENAI_API_KEY is not configured on the backend. The offline fallback remains available.',
      };
    },
    async testConnection() {
      await request('Reply with OK.', false);
      return {
        configured: true,
        model: config.model,
        provider: 'OpenAI',
        backendSecure: true,
        status: 'connected',
        label: 'OpenAI Connected',
        message: `OpenAI is reachable using model ${config.model}.`,
      };
    },
    generateText(prompt, jsonOutput = false) {
      return request(prompt, jsonOutput);
    },
    analyzeImage(prompt, imageUrl) {
      return request(
        [{
          role: 'user',
          content: [
            { type: 'input_text', text: prompt },
            { type: 'input_image', image_url: imageUrl },
          ],
        }],
        true
      );
    },
  };
}
