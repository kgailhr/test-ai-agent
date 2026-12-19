import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DEFAULT_N8N_WEBHOOK_URL =
  'https://kgailhr001.khalisgroup.com/webhook/3d2535fb-b007-4846-8e11-32991003eea6';
const MAX_MESSAGE_LENGTH = 4000;
const MAX_SESSION_ID_LENGTH = 100;
const REQUEST_TIMEOUT_MS = 30000;

function getValidatedWebhookUrl(): URL {
  const raw = (process.env.N8N_WEBHOOK_URL || DEFAULT_N8N_WEBHOOK_URL).trim();
  const parsed = new URL(raw);
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('Webhook URL must use http or https protocol.');
  }
  const hostname = parsed.hostname.toLowerCase();
  if (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '::1' ||
    hostname === '0.0.0.0' ||
    hostname === '169.254.169.254' ||
    hostname.endsWith('.local') ||
    /^10\.\d+\.\d+\.\d+$/.test(hostname) ||
    /^192\.168\.\d+\.\d+$/.test(hostname) ||
    /^172\.(1[6-9]|2\d|3[01])\.\d+\.\d+$/.test(hostname)
  ) {
    throw new Error('Webhook host is not allowed.');
  }
  return parsed;
}

function extractReplyText(payload: unknown, depth = 0): string {
  if (depth > 5 || payload == null) {
    return '';
  }

  if (typeof payload === 'string') {
    return payload.trim();
  }

  if (Array.isArray(payload)) {
    for (const item of payload) {
      const extracted = extractReplyText(item, depth + 1);
      if (extracted) {
        return extracted;
      }
    }
    return '';
  }

  if (typeof payload === 'object') {
    const record = payload as Record<string, unknown>;
    const preferredKeys = ['output', 'text', 'reply', 'response', 'message', 'answer', 'content', 'data'];
    for (const key of preferredKeys) {
      if (key in record) {
        const extracted = extractReplyText(record[key], depth + 1);
        if (extracted) {
          return extracted;
        }
      }
    }
  }

  return '';
}

function sanitizeSessionId(raw: unknown): string {
  if (typeof raw !== 'string') {
    return `session-${Date.now()}`;
  }
  const cleaned = raw.trim().replace(/[^a-zA-Z0-9_-]/g, '');
  if (!cleaned) {
    return `session-${Date.now()}`;
  }
  return cleaned.slice(0, MAX_SESSION_ID_LENGTH);
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/n8n/health', (_req: Request, res: Response) => {
    try {
      const webhookUrl = getValidatedWebhookUrl();
      res.json({
        configured: true,
        host: webhookUrl.host,
      });
    } catch {
      res.status(500).json({
        configured: false,
        error: 'The configured webhook endpoint is invalid.',
      });
    }
  });

  app.post('/api/n8n/chat', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | undefined;
    const rawMessage = body?.message;

    if (typeof rawMessage !== 'string') {
      res.status(400).json({ error: 'Please provide a text message.' });
      return;
    }

    const message = rawMessage.trim();
    if (!message) {
      res.status(400).json({ error: 'Message cannot be empty.' });
      return;
    }

    if (message.length > MAX_MESSAGE_LENGTH) {
      res.status(400).json({
        error: `Message is too long. Please keep it under ${MAX_MESSAGE_LENGTH} characters.`,
      });
      return;
    }

    const sessionId = sanitizeSessionId(body?.sessionId);

    let webhookUrl: URL;
    try {
      webhookUrl = getValidatedWebhookUrl();
    } catch {
      res.status(500).json({ error: 'Webhook endpoint configuration is invalid.' });
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const upstream = await fetch(webhookUrl.toString(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json, text/plain;q=0.9, */*;q=0.8',
        },
        body: JSON.stringify({
          chatInput: message,
          message,
          sessionId,
          timestamp: new Date().toISOString(),
        }),
        signal: controller.signal,
      });

      const contentType = upstream.headers.get('content-type') || '';
      const rawBody = await upstream.text();

      if (!upstream.ok) {
        let errorMessage = `The n8n agent returned status ${upstream.status}.`;
        if (rawBody) {
          try {
            const parsedError = JSON.parse(rawBody);
            const extractedError = extractReplyText(parsedError);
            if (extractedError && extractedError.length <= 240) {
              errorMessage = extractedError;
            }
          } catch {
            // Keep default concise error message
          }
        }
        res.status(502).json({ error: errorMessage });
        return;
      }

      let reply = '';
      if (rawBody.trim()) {
        if (contentType.includes('application/json')) {
          try {
            const parsed = JSON.parse(rawBody);
            reply = extractReplyText(parsed);
          } catch {
            reply = rawBody.trim();
          }
        } else {
          try {
            const parsed = JSON.parse(rawBody);
            reply = extractReplyText(parsed) || rawBody.trim();
          } catch {
            reply = rawBody.trim();
          }
        }
      }

      if (!reply) {
        reply =
          'Your message was received by the n8n workflow, but no reply text was returned. Check that your workflow includes a Respond to Webhook node.';
      }

      res.json({ reply, sessionId });
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        res.status(504).json({
          error: 'The n8n agent took too long to respond. Please try again.',
        });
        return;
      }
      res.status(502).json({
        error: 'Could not reach the n8n webhook. Please confirm the workflow is active and try again.',
      });
    } finally {
      clearTimeout(timeout);
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Signal & Agency server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
