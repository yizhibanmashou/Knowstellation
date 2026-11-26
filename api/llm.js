const DEFAULT_API_BASE = 'https://api.deepseek.com';
const DEFAULT_MODEL = 'deepseek-chat';
const DEFAULT_MAX_BODY_BYTES = 64 * 1024;
const DEFAULT_MAX_MESSAGES = 8;
const DEFAULT_MAX_MESSAGE_CHARS = 20_000;
const DEFAULT_MAX_TOTAL_MESSAGE_CHARS = 24_000;
const DEFAULT_MAX_TOKENS = 900;
const DEFAULT_UPSTREAM_TIMEOUT_MS = 15_000;
const DEFAULT_RATE_LIMIT_MAX = 30;
const DEFAULT_GLOBAL_RATE_LIMIT_MAX = 120;
const DEFAULT_RATE_LIMIT_WINDOW_MS = 10 * 60 * 1_000;
const MAX_RATE_LIMIT_BUCKETS = 10_000;

const rateLimitBuckets = new Map();

class HttpError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

function readBoundedInteger(name, fallback, minimum, maximum) {
  const parsed = Number(process.env[name]);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(maximum, Math.max(minimum, Math.floor(parsed)));
}

function sendJson(response, statusCode, payload) {
  response.statusCode = statusCode;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.setHeader('Cache-Control', 'no-store');
  response.end(JSON.stringify(payload));
}

function requestHeader(request, name) {
  const headers = request.headers;
  if (!headers) return '';
  if (typeof headers.get === 'function') return headers.get(name) || '';
  const value = headers[name.toLowerCase()] ?? headers[name];
  return Array.isArray(value) ? value[0] || '' : String(value || '');
}

function requestClientId(request) {
  const trustedHeader = String(process.env.LLM_TRUSTED_IP_HEADER || 'x-real-ip').toLowerCase();
  const allowedHeaders = new Set(['cf-connecting-ip', 'x-real-ip']);
  const forwardedClient = allowedHeaders.has(trustedHeader) ? requestHeader(request, trustedHeader).trim() : '';
  return forwardedClient || request.socket?.remoteAddress || 'unknown';
}

function consumeBucket(key, limit, windowMs, now) {
  const existing = rateLimitBuckets.get(key);
  const bucket = !existing || now >= existing.resetAt
    ? { count: 0, resetAt: now + windowMs }
    : existing;
  bucket.count += 1;
  rateLimitBuckets.set(key, bucket);
  return bucket;
}

function cleanupRateLimitBuckets(now) {
  if (rateLimitBuckets.size <= MAX_RATE_LIMIT_BUCKETS) return;
  for (const [key, value] of rateLimitBuckets) {
    if (now >= value.resetAt) rateLimitBuckets.delete(key);
  }
  while (rateLimitBuckets.size > MAX_RATE_LIMIT_BUCKETS) {
    const oldestKey = rateLimitBuckets.keys().next().value;
    if (oldestKey === undefined) break;
    rateLimitBuckets.delete(oldestKey);
  }
}

function consumeRateLimit(request, response, now = Date.now()) {
  const clientLimit = readBoundedInteger('LLM_RATE_LIMIT_MAX', DEFAULT_RATE_LIMIT_MAX, 1, 1_000);
  const globalLimit = readBoundedInteger('LLM_GLOBAL_RATE_LIMIT_MAX', DEFAULT_GLOBAL_RATE_LIMIT_MAX, 1, 10_000);
  const windowMs = readBoundedInteger('LLM_RATE_LIMIT_WINDOW_MS', DEFAULT_RATE_LIMIT_WINDOW_MS, 1_000, 24 * 60 * 60 * 1_000);
  const clientId = requestClientId(request);
  const bucket = consumeBucket(`client:${clientId}`, clientLimit, windowMs, now);
  const globalBucket = consumeBucket('global', globalLimit, windowMs, now);

  response.setHeader('X-RateLimit-Limit', String(clientLimit));
  response.setHeader('X-RateLimit-Remaining', String(Math.max(0, clientLimit - bucket.count)));
  response.setHeader('X-RateLimit-Reset', String(Math.ceil(bucket.resetAt / 1_000)));

  cleanupRateLimitBuckets(now);

  if (bucket.count <= clientLimit && globalBucket.count <= globalLimit) return true;
  const resetAt = Math.max(bucket.resetAt, globalBucket.resetAt);
  response.setHeader('Retry-After', String(Math.max(1, Math.ceil((resetAt - now) / 1_000))));
  sendJson(response, 429, { error: 'LLM request limit exceeded. Please try again later.' });
  return false;
}

function requestOriginAllowed(request) {
  const origin = requestHeader(request, 'origin').trim();
  if (!origin || origin === 'null') return false;
  const configured = String(process.env.LLM_ALLOWED_ORIGINS || '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
  if (configured.length) return configured.includes(origin);

  const host = requestHeader(request, 'host').trim().toLowerCase();
  if (!host) return false;
  try {
    const parsed = new URL(origin);
    return ['http:', 'https:'].includes(parsed.protocol) && parsed.host.toLowerCase() === host;
  } catch {
    return false;
  }
}

function assertBodySize(body, maxBytes) {
  if (Buffer.byteLength(body, 'utf8') > maxBytes) {
    throw new HttpError(413, 'LLM request body is too large.');
  }
}

async function readRequestBody(request) {
  const maxBytes = readBoundedInteger('LLM_MAX_BODY_BYTES', DEFAULT_MAX_BODY_BYTES, 1_024, 1024 * 1024);
  if (request.body !== undefined && request.body !== null) {
    const body = typeof request.body === 'string'
      ? request.body
      : Buffer.isBuffer(request.body)
        ? request.body.toString('utf8')
        : JSON.stringify(request.body);
    assertBodySize(body, maxBytes);
    return body;
  }

  if (typeof request[Symbol.asyncIterator] !== 'function') return '{}';

  const chunks = [];
  let totalBytes = 0;
  for await (const chunk of request) {
    const buffer = typeof chunk === 'string' ? Buffer.from(chunk) : chunk;
    totalBytes += buffer.length;
    if (totalBytes > maxBytes) throw new HttpError(413, 'LLM request body is too large.');
    chunks.push(buffer);
  }
  return Buffer.concat(chunks).toString('utf8').trim() || '{}';
}

function parseRequestBody(body) {
  let payload;
  try {
    payload = JSON.parse(body);
  } catch {
    throw new HttpError(400, 'LLM request body must be valid JSON.');
  }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new HttpError(400, 'LLM request body must be a JSON object.');
  }
  return payload;
}

function validateRequestPayload(payload) {
  const allowedModel = process.env.DEEPSEEK_MODEL || DEFAULT_MODEL;
  if (payload.model !== allowedModel) {
    throw new HttpError(400, 'Requested LLM model is not allowed.');
  }

  const maxMessages = readBoundedInteger('LLM_MAX_MESSAGES', DEFAULT_MAX_MESSAGES, 2, 32);
  const maxMessageChars = readBoundedInteger('LLM_MAX_MESSAGE_CHARS', DEFAULT_MAX_MESSAGE_CHARS, 256, 32_000);
  const maxTotalChars = readBoundedInteger('LLM_MAX_TOTAL_MESSAGE_CHARS', DEFAULT_MAX_TOTAL_MESSAGE_CHARS, 512, 64_000);
  if (!Array.isArray(payload.messages) || payload.messages.length < 2 || payload.messages.length > maxMessages) {
    throw new HttpError(400, 'LLM request messages are invalid.');
  }

  let totalChars = 0;
  const messages = payload.messages.map((message) => {
    if (!message || typeof message !== 'object' || !['system', 'user'].includes(message.role) || typeof message.content !== 'string') {
      throw new HttpError(400, 'LLM request messages are invalid.');
    }
    const content = message.content.trim();
    if (!content || content.length > maxMessageChars) {
      throw new HttpError(400, 'LLM request message content is invalid.');
    }
    totalChars += content.length;
    return { role: message.role, content };
  });
  if (totalChars > maxTotalChars) throw new HttpError(400, 'LLM request messages are too large.');
  if (messages[0].role !== 'system' || !messages.some((message) => message.role === 'user')) {
    throw new HttpError(400, 'LLM request must contain a system prompt followed by user content.');
  }

  const temperature = Number(payload.temperature);
  if (!Number.isFinite(temperature) || temperature < 0 || temperature > 1) {
    throw new HttpError(400, 'LLM request temperature is invalid.');
  }
  if (payload.response_format?.type !== 'json_object') {
    throw new HttpError(400, 'LLM request must use JSON response format.');
  }

  return {
    model: allowedModel,
    messages,
    temperature,
    response_format: { type: 'json_object' },
    max_tokens: readBoundedInteger('LLM_MAX_TOKENS', DEFAULT_MAX_TOKENS, 128, 2_048),
  };
}

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    sendJson(response, 405, { error: 'Method not allowed.' });
    return;
  }

  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    sendJson(response, 500, { error: 'LLM proxy is not configured.' });
    return;
  }
  if (process.env.LLM_PROXY_ENABLED !== 'true') {
    sendJson(response, 503, { error: 'Realtime LLM proxy is disabled.' });
    return;
  }
  if (!requestOriginAllowed(request)) {
    sendJson(response, 403, { error: 'LLM requests must come from an allowed application origin.' });
    return;
  }
  if (!consumeRateLimit(request, response)) return;

  try {
    const body = await readRequestBody(request);
    const upstreamPayload = validateRequestPayload(parseRequestBody(body));
    const timeoutMs = readBoundedInteger('LLM_UPSTREAM_TIMEOUT_MS', DEFAULT_UPSTREAM_TIMEOUT_MS, 1_000, 60_000);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    let upstream;
    try {
      upstream = await fetch(`${process.env.DEEPSEEK_API_BASE || DEFAULT_API_BASE}/chat/completions`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(upstreamPayload),
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeoutId);
    }

    const text = await upstream.text();
    if (!upstream.ok) {
      sendJson(response, upstream.status, { error: 'LLM upstream rejected the request.' });
      return;
    }
    try {
      JSON.parse(text);
    } catch {
      sendJson(response, 502, { error: 'LLM upstream returned an invalid response.' });
      return;
    }
    response.statusCode = 200;
    response.setHeader('Content-Type', 'application/json; charset=utf-8');
    response.setHeader('Cache-Control', 'no-store');
    response.end(text);
  } catch (error) {
    if (error instanceof HttpError) {
      sendJson(response, error.statusCode, { error: error.message });
      return;
    }
    if (error?.name === 'AbortError') {
      sendJson(response, 504, { error: 'LLM upstream request timed out.' });
      return;
    }
    sendJson(response, 502, { error: 'LLM upstream request failed.' });
  }
}

export const __llmProxyTestUtils = {
  rateLimitBuckets,
  requestClientId,
  requestOriginAllowed,
  resetRateLimits() {
    rateLimitBuckets.clear();
  },
};
