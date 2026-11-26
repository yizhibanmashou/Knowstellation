import type { IncomingMessage, ServerResponse } from 'node:http';

type LlmRequest = IncomingMessage & { body?: unknown };

export default function handler(request: LlmRequest, response: ServerResponse): Promise<void>;
