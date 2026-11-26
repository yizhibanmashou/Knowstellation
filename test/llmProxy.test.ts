import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { test } from 'node:test';
import handler, { __llmProxyTestUtils } from '../api/llm.js';

class MockResponse {
  statusCode = 200;
  headers = new Map<string, string>();
  body = '';

  setHeader(name: string, value: string) {
    this.headers.set(name.toLowerCase(), value);
  }

  end(value = '') {
    this.body = String(value);
  }
}

function restoreEnv(name: string, value: string | undefined) {
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
}

const validRequest = {
  model: 'deepseek-chat',
  temperature: 0.2,
  response_format: { type: 'json_object' as const },
  messages: [
    { role: 'system' as const, content: 'Return a small JSON object.' },
    { role: 'user' as const, content: 'Explain formula 2.1.' },
  ],
};
const sameOriginHeaders = {
  host: 'app.example.test',
  origin: 'https://app.example.test',
  'x-real-ip': '203.0.113.8',
};

test('llm proxy forwards parsed JSON bodies without exposing browser-side keys', async () => {
  const originalFetch = globalThis.fetch;
  const originalKey = process.env.DEEPSEEK_API_KEY;
  const originalBase = process.env.DEEPSEEK_API_BASE;
  const originalEnabled = process.env.LLM_PROXY_ENABLED;
  let forwardedBody = '';
  let authorization = '';

  process.env.DEEPSEEK_API_KEY = 'server-side-test-key';
  process.env.DEEPSEEK_API_BASE = 'https://example.test';
  process.env.LLM_PROXY_ENABLED = 'true';
  __llmProxyTestUtils.resetRateLimits();
  globalThis.fetch = (async (_url, init) => {
    forwardedBody = String(init?.body);
    authorization = String((init?.headers as Record<string, string>)?.Authorization || '');
    return new Response(JSON.stringify({ choices: [] }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }) as typeof fetch;

  try {
    const response = new MockResponse();
    await handler({ method: 'POST', headers: sameOriginHeaders, body: { ...validRequest, ignored: 'must-not-reach-upstream' } }, response);

    assert.equal(response.statusCode, 200);
    assert.deepEqual(JSON.parse(forwardedBody), { ...validRequest, max_tokens: 900 });
    assert.equal(authorization, 'Bearer server-side-test-key');
  } finally {
    globalThis.fetch = originalFetch;
    restoreEnv('DEEPSEEK_API_KEY', originalKey);
    restoreEnv('DEEPSEEK_API_BASE', originalBase);
    restoreEnv('LLM_PROXY_ENABLED', originalEnabled);
  }
});

test('llm proxy reads raw request streams for Node-style deployments', async () => {
  const originalFetch = globalThis.fetch;
  const originalKey = process.env.DEEPSEEK_API_KEY;
  const originalEnabled = process.env.LLM_PROXY_ENABLED;
  let forwardedBody = '';

  process.env.DEEPSEEK_API_KEY = 'server-side-test-key';
  process.env.LLM_PROXY_ENABLED = 'true';
  __llmProxyTestUtils.resetRateLimits();
  globalThis.fetch = (async (_url, init) => {
    forwardedBody = String(init?.body);
    return new Response(JSON.stringify({ choices: [] }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }) as typeof fetch;

  try {
    const request = Readable.from([JSON.stringify(validRequest)]) as Readable & { method: string; headers: typeof sameOriginHeaders };
    request.method = 'POST';
    request.headers = sameOriginHeaders;
    const response = new MockResponse();

    await handler(request, response);

    assert.equal(response.statusCode, 200);
    assert.deepEqual(JSON.parse(forwardedBody), { ...validRequest, max_tokens: 900 });
  } finally {
    globalThis.fetch = originalFetch;
    restoreEnv('DEEPSEEK_API_KEY', originalKey);
    restoreEnv('LLM_PROXY_ENABLED', originalEnabled);
  }
});

test('llm proxy reports a safe error when the server key is missing', async () => {
  const originalKey = process.env.DEEPSEEK_API_KEY;
  delete process.env.DEEPSEEK_API_KEY;

  try {
    const response = new MockResponse();
    await handler({ method: 'POST', body: {} }, response);

    assert.equal(response.statusCode, 500);
    assert.deepEqual(JSON.parse(response.body), { error: 'LLM proxy is not configured.' });
  } finally {
    restoreEnv('DEEPSEEK_API_KEY', originalKey);
  }
});

test('llm proxy is disabled unless realtime access is explicitly enabled', async () => {
  const originalKey = process.env.DEEPSEEK_API_KEY;
  const originalEnabled = process.env.LLM_PROXY_ENABLED;
  process.env.DEEPSEEK_API_KEY = 'server-side-test-key';
  delete process.env.LLM_PROXY_ENABLED;

  try {
    const response = new MockResponse();
    await handler({ method: 'POST', body: validRequest }, response);
    assert.equal(response.statusCode, 503);
    assert.deepEqual(JSON.parse(response.body), { error: 'Realtime LLM proxy is disabled.' });
  } finally {
    restoreEnv('DEEPSEEK_API_KEY', originalKey);
    restoreEnv('LLM_PROXY_ENABLED', originalEnabled);
  }
});

test('llm proxy rejects unapproved models and arbitrary chat payloads', async () => {
  const originalFetch = globalThis.fetch;
  const originalKey = process.env.DEEPSEEK_API_KEY;
  const originalEnabled = process.env.LLM_PROXY_ENABLED;
  let upstreamCalled = false;
  process.env.DEEPSEEK_API_KEY = 'server-side-test-key';
  process.env.LLM_PROXY_ENABLED = 'true';
  __llmProxyTestUtils.resetRateLimits();
  globalThis.fetch = (async () => {
    upstreamCalled = true;
    return new Response('{}');
  }) as typeof fetch;

  try {
    const response = new MockResponse();
    await handler({ method: 'POST', headers: sameOriginHeaders, body: { ...validRequest, model: 'unapproved-model' } }, response);
    assert.equal(response.statusCode, 400);
    assert.equal(upstreamCalled, false);
    assert.deepEqual(JSON.parse(response.body), { error: 'Requested LLM model is not allowed.' });
  } finally {
    globalThis.fetch = originalFetch;
    restoreEnv('DEEPSEEK_API_KEY', originalKey);
    restoreEnv('LLM_PROXY_ENABLED', originalEnabled);
  }
});

test('llm proxy rejects oversized request bodies before calling upstream', async () => {
  const originalFetch = globalThis.fetch;
  const originalKey = process.env.DEEPSEEK_API_KEY;
  const originalEnabled = process.env.LLM_PROXY_ENABLED;
  const originalMaxBody = process.env.LLM_MAX_BODY_BYTES;
  let upstreamCalled = false;
  process.env.DEEPSEEK_API_KEY = 'server-side-test-key';
  process.env.LLM_PROXY_ENABLED = 'true';
  process.env.LLM_MAX_BODY_BYTES = '1024';
  __llmProxyTestUtils.resetRateLimits();
  globalThis.fetch = (async () => {
    upstreamCalled = true;
    return new Response('{}');
  }) as typeof fetch;

  try {
    const response = new MockResponse();
    await handler({ method: 'POST', headers: sameOriginHeaders, body: { ...validRequest, messages: [validRequest.messages[0], { role: 'user', content: 'x'.repeat(2_000) }] } }, response);
    assert.equal(response.statusCode, 413);
    assert.equal(upstreamCalled, false);
  } finally {
    globalThis.fetch = originalFetch;
    restoreEnv('DEEPSEEK_API_KEY', originalKey);
    restoreEnv('LLM_PROXY_ENABLED', originalEnabled);
    restoreEnv('LLM_MAX_BODY_BYTES', originalMaxBody);
  }
});

test('llm proxy aborts slow upstream requests', async () => {
  const originalFetch = globalThis.fetch;
  const originalKey = process.env.DEEPSEEK_API_KEY;
  const originalEnabled = process.env.LLM_PROXY_ENABLED;
  const originalTimeout = process.env.LLM_UPSTREAM_TIMEOUT_MS;
  process.env.DEEPSEEK_API_KEY = 'server-side-test-key';
  process.env.LLM_PROXY_ENABLED = 'true';
  process.env.LLM_UPSTREAM_TIMEOUT_MS = '1000';
  __llmProxyTestUtils.resetRateLimits();
  globalThis.fetch = ((_url, init) => new Promise((_resolve, reject) => {
    init?.signal?.addEventListener('abort', () => {
      const error = new Error('aborted');
      error.name = 'AbortError';
      reject(error);
    }, { once: true });
  })) as typeof fetch;

  try {
    const response = new MockResponse();
    await handler({ method: 'POST', headers: sameOriginHeaders, body: validRequest }, response);
    assert.equal(response.statusCode, 504);
    assert.deepEqual(JSON.parse(response.body), { error: 'LLM upstream request timed out.' });
  } finally {
    globalThis.fetch = originalFetch;
    restoreEnv('DEEPSEEK_API_KEY', originalKey);
    restoreEnv('LLM_PROXY_ENABLED', originalEnabled);
    restoreEnv('LLM_UPSTREAM_TIMEOUT_MS', originalTimeout);
  }
});

test('llm proxy rate limits repeated requests from the same client', async () => {
  const originalFetch = globalThis.fetch;
  const originalKey = process.env.DEEPSEEK_API_KEY;
  const originalEnabled = process.env.LLM_PROXY_ENABLED;
  const originalRateLimit = process.env.LLM_RATE_LIMIT_MAX;
  process.env.DEEPSEEK_API_KEY = 'server-side-test-key';
  process.env.LLM_PROXY_ENABLED = 'true';
  process.env.LLM_RATE_LIMIT_MAX = '1';
  __llmProxyTestUtils.resetRateLimits();
  globalThis.fetch = (async () => new Response(JSON.stringify({ choices: [] }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })) as typeof fetch;

  try {
    const request = { method: 'POST', headers: sameOriginHeaders, body: validRequest };
    const first = new MockResponse();
    const second = new MockResponse();
    await handler(request, first);
    await handler(request, second);
    assert.equal(first.statusCode, 200);
    assert.equal(second.statusCode, 429);
    assert.ok(Number(second.headers.get('retry-after')) >= 1);
  } finally {
    globalThis.fetch = originalFetch;
    restoreEnv('DEEPSEEK_API_KEY', originalKey);
    restoreEnv('LLM_PROXY_ENABLED', originalEnabled);
    restoreEnv('LLM_RATE_LIMIT_MAX', originalRateLimit);
    __llmProxyTestUtils.resetRateLimits();
  }
});

test('llm proxy rejects cross-origin browser requests before calling upstream', async () => {
  const originalFetch = globalThis.fetch;
  const originalKey = process.env.DEEPSEEK_API_KEY;
  const originalEnabled = process.env.LLM_PROXY_ENABLED;
  let upstreamCalled = false;
  process.env.DEEPSEEK_API_KEY = 'server-side-test-key';
  process.env.LLM_PROXY_ENABLED = 'true';
  globalThis.fetch = (async () => {
    upstreamCalled = true;
    return new Response('{}');
  }) as typeof fetch;

  try {
    const response = new MockResponse();
    await handler({
      method: 'POST',
      headers: { host: 'app.example.test', origin: 'https://attacker.example.test' },
      body: validRequest,
    }, response);
    assert.equal(response.statusCode, 403);
    assert.equal(upstreamCalled, false);
  } finally {
    globalThis.fetch = originalFetch;
    restoreEnv('DEEPSEEK_API_KEY', originalKey);
    restoreEnv('LLM_PROXY_ENABLED', originalEnabled);
  }
});

test('llm proxy ignores untrusted forwarded-for identities', () => {
  const originalHeader = process.env.LLM_TRUSTED_IP_HEADER;
  delete process.env.LLM_TRUSTED_IP_HEADER;
  try {
    assert.equal(__llmProxyTestUtils.requestClientId({
      headers: { 'x-forwarded-for': '198.51.100.7' },
      socket: { remoteAddress: '127.0.0.1' },
    }), '127.0.0.1');
    assert.equal(__llmProxyTestUtils.requestClientId({
      headers: { 'x-real-ip': '203.0.113.9' },
      socket: { remoteAddress: '127.0.0.1' },
    }), '203.0.113.9');
  } finally {
    restoreEnv('LLM_TRUSTED_IP_HEADER', originalHeader);
  }
});

test('llm proxy applies a global per-instance request ceiling', async () => {
  const originalFetch = globalThis.fetch;
  const originalKey = process.env.DEEPSEEK_API_KEY;
  const originalEnabled = process.env.LLM_PROXY_ENABLED;
  const originalClientLimit = process.env.LLM_RATE_LIMIT_MAX;
  const originalGlobalLimit = process.env.LLM_GLOBAL_RATE_LIMIT_MAX;
  process.env.DEEPSEEK_API_KEY = 'server-side-test-key';
  process.env.LLM_PROXY_ENABLED = 'true';
  process.env.LLM_RATE_LIMIT_MAX = '10';
  process.env.LLM_GLOBAL_RATE_LIMIT_MAX = '1';
  __llmProxyTestUtils.resetRateLimits();
  globalThis.fetch = (async () => new Response(JSON.stringify({ choices: [] }), { status: 200 })) as typeof fetch;

  try {
    const first = new MockResponse();
    const second = new MockResponse();
    await handler({ method: 'POST', headers: sameOriginHeaders, body: validRequest }, first);
    await handler({
      method: 'POST',
      headers: { ...sameOriginHeaders, 'x-real-ip': '203.0.113.99' },
      body: validRequest,
    }, second);
    assert.equal(first.statusCode, 200);
    assert.equal(second.statusCode, 429);
  } finally {
    globalThis.fetch = originalFetch;
    restoreEnv('DEEPSEEK_API_KEY', originalKey);
    restoreEnv('LLM_PROXY_ENABLED', originalEnabled);
    restoreEnv('LLM_RATE_LIMIT_MAX', originalClientLimit);
    restoreEnv('LLM_GLOBAL_RATE_LIMIT_MAX', originalGlobalLimit);
    __llmProxyTestUtils.resetRateLimits();
  }
});
