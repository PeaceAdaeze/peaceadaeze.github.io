import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const BREVO_SMTP_URL = 'https://api.brevo.com/v3/smtp/email';
const DEFAULT_NOTIFY_EMAIL = 'anyaeriubapeace@gmail.com';
const IP_WINDOW_MS = 15 * 60 * 1000;
const IP_MAX_REQUESTS = 5;
const EMAIL_COOLDOWN_MS = 60 * 60 * 1000;

const ipBuckets = new Map<string, number[]>();
const recentEmails = new Map<string, number>();

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function isIpRateLimited(ip: string, now: number): boolean {
  const history = (ipBuckets.get(ip) || []).filter((ts) => now - ts < IP_WINDOW_MS);
  if (history.length >= IP_MAX_REQUESTS) {
    ipBuckets.set(ip, history);
    return true;
  }
  history.push(now);
  ipBuckets.set(ip, history);
  return false;
}

function isEmailOnCooldown(email: string, now: number): boolean {
  const lastSent = recentEmails.get(email);
  if (typeof lastSent === 'number' && now - lastSent < EMAIL_COOLDOWN_MS) {
    return true;
  }
  recentEmails.set(email, now);
  if (recentEmails.size > 2000) {
    for (const [key, ts] of recentEmails.entries()) {
      if (now - ts >= EMAIL_COOLDOWN_MS) {
        recentEmails.delete(key);
      }
    }
  }
  return false;
}

async function startServer() {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/newsletter-notify', async (req: Request, res: Response) => {
    const rawEmail = typeof req.body?.email === 'string' ? req.body.email : '';
    const subscriberEmail = rawEmail.trim().toLowerCase();

    if (
      subscriberEmail.length < 5 ||
      subscriberEmail.length > 254 ||
      /[\r\n]/.test(subscriberEmail) ||
      !EMAIL_REGEX.test(subscriberEmail)
    ) {
      res.status(400).json({ notified: false, error: 'Please provide a valid email address.' });
      return;
    }

    const now = Date.now();
    const clientIp = getClientIp(req);
    if (isIpRateLimited(clientIp, now)) {
      res.status(429).json({ notified: false, error: 'Too many requests. Please try again later.' });
      return;
    }

    if (isEmailOnCooldown(subscriberEmail, now)) {
      res.status(200).json({ notified: false, reason: 'duplicate_cooldown' });
      return;
    }

    const apiKey = process.env.BREVO_API_KEY?.trim();
    if (!apiKey) {
      res.status(200).json({ notified: false, reason: 'not_configured' });
      return;
    }

    const notifyTo = (process.env.NEWSLETTER_NOTIFY_EMAIL || DEFAULT_NOTIFY_EMAIL).trim();
    const senderEmail = (process.env.BREVO_SENDER_EMAIL || notifyTo).trim();
    const subscribedAt = new Date(now).toUTCString();
    const safeEmail = escapeHtml(subscriberEmail);
    const safeTime = escapeHtml(subscribedAt);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    try {
      const brevoResponse = await fetch(BREVO_SMTP_URL, {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          'api-key': apiKey,
        },
        body: JSON.stringify({
          sender: { name: 'Peace Adaeze Website', email: senderEmail },
          to: [{ email: notifyTo, name: 'Peace Adaeze' }],
          subject: 'New Newsletter Subscriber — Peace Adaeze',
          textContent: `You have a new newsletter subscriber.\n\nEmail: ${subscriberEmail}\nSubscribed At: ${subscribedAt}\nSource: Website Footer`,
          htmlContent: `<div style="font-family:sans-serif;line-height:1.5;color:#18181b;">
  <h2 style="margin:0 0 12px;">New Newsletter Subscriber</h2>
  <p style="margin:0 0 8px;">Someone just subscribed to your weekly newsletter:</p>
  <p style="margin:0 0 6px;"><strong>Email:</strong> ${safeEmail}</p>
  <p style="margin:0 0 6px;"><strong>Date:</strong> ${safeTime}</p>
  <p style="margin:0;"><strong>Source:</strong> Website Footer</p>
</div>`,
        }),
        signal: controller.signal,
      });

      if (!brevoResponse.ok) {
        let errorCode = '';
        let errorMessage = '';
        try {
          const parsed = (await brevoResponse.json()) as { code?: unknown; message?: unknown };
          errorCode = typeof parsed.code === 'string' ? parsed.code : '';
          errorMessage = typeof parsed.message === 'string' ? parsed.message : '';
        } catch {
          // Ignore non-JSON error bodies
        }
        console.warn('Brevo notification failed:', {
          status: brevoResponse.status,
          code: errorCode,
          message: errorMessage,
        });
        let reason = 'provider_error';
        if (brevoResponse.status === 401 || errorCode === 'unauthorized') {
          reason = 'unauthorized';
        } else if (/sender/i.test(errorMessage) || errorCode === 'invalid_parameter') {
          reason = 'invalid_sender_or_param';
        }
        res.status(502).json({
          notified: false,
          reason,
        });
        return;
      }

      res.status(200).json({ notified: true });
    } catch {
      console.warn('Brevo notification request failed or timed out.');
      res.status(502).json({ notified: false, reason: 'network_error' });
    } finally {
      clearTimeout(timer);
    }
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
