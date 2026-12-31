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
const contactIpBuckets = new Map<string, number[]>();
const enquiryIpBuckets = new Map<string, number[]>();
const recentEmails = new Map<string, number>();

const ENGAGEMENT_PATHWAYS = new Set([
  'Agronomic Consulting',
  'Agribusiness Consulting',
  'Speaking Engagements',
  'Training & Masterclasses',
  'Mentorship',
  'Kaloné Food Partnerships',
  'B.A.N.K. of A Woman Partnerships',
  'Media & Brand Collaborations',
  'General Enquiries',
]);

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

function isIpRateLimited(
  buckets: Map<string, number[]>,
  ip: string,
  now: number,
  maxRequests = IP_MAX_REQUESTS,
): boolean {
  const history = (buckets.get(ip) || []).filter((ts) => now - ts < IP_WINDOW_MS);
  if (history.length >= maxRequests) {
    buckets.set(ip, history);
    return true;
  }
  history.push(now);
  buckets.set(ip, history);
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
    if (isIpRateLimited(ipBuckets, clientIp, now)) {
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

  app.post('/api/contact-notify', async (req: Request, res: Response) => {
    const cleanField = (val: unknown, maxLen: number) =>
      typeof val === 'string' ? val.trim().slice(0, maxLen) : '';

    const name = cleanField(req.body?.name, 120).replace(/[\r\n]+/g, ' ');
    const email = cleanField(req.body?.email, 254).toLowerCase();
    const whatsapp = cleanField(req.body?.whatsapp, 40).replace(/[\r\n]+/g, ' ');
    const city = cleanField(req.body?.city, 100).replace(/[\r\n]+/g, ' ');
    const country = cleanField(req.body?.country, 100).replace(/[\r\n]+/g, ' ');
    const subject = cleanField(req.body?.subject, 200).replace(/[\r\n]+/g, ' ');
    const message = cleanField(req.body?.message, 5000);

    if (
      !name ||
      !city ||
      !country ||
      !subject ||
      !message ||
      whatsapp.length < 3 ||
      email.length < 5 ||
      email.length > 254 ||
      /[\r\n]/.test(email) ||
      !EMAIL_REGEX.test(email)
    ) {
      res.status(400).json({ notified: false, error: 'Please complete all required fields with a valid email address.' });
      return;
    }

    const now = Date.now();
    const clientIp = getClientIp(req);
    if (isIpRateLimited(contactIpBuckets, clientIp, now, 10)) {
      res.status(429).json({ notified: false, error: 'Too many requests. Please try again later.' });
      return;
    }

    const apiKey = process.env.BREVO_API_KEY?.trim();
    if (!apiKey) {
      res.status(200).json({ notified: false, reason: 'not_configured' });
      return;
    }

    const notifyTo = (process.env.NEWSLETTER_NOTIFY_EMAIL || DEFAULT_NOTIFY_EMAIL).trim();
    const senderEmail = (process.env.BREVO_SENDER_EMAIL || notifyTo).trim();
    const receivedAt = new Date(now).toUTCString();

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeWhatsapp = escapeHtml(whatsapp);
    const safeCity = escapeHtml(city);
    const safeCountry = escapeHtml(country);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br />');
    const safeTime = escapeHtml(receivedAt);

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
          replyTo: { email, name },
          subject: `New Contact Message: ${subject}`,
          textContent: `You have received a new message via the Get in Touch form.\n\nName: ${name}\nEmail: ${email}\nWhatsApp: ${whatsapp}\nLocation: ${city}, ${country}\nSubject: ${subject}\nDate: ${receivedAt}\n\nMessage:\n${message}`,
          htmlContent: `<div style="font-family:sans-serif;line-height:1.6;color:#18181b;">
  <h2 style="margin:0 0 12px;">New Get in Touch Message</h2>
  <p style="margin:0 0 12px;">Someone submitted the Contact form on your website:</p>
  <p style="margin:0 0 6px;"><strong>Name:</strong> ${safeName}</p>
  <p style="margin:0 0 6px;"><strong>Email:</strong> ${safeEmail}</p>
  <p style="margin:0 0 6px;"><strong>WhatsApp:</strong> ${safeWhatsapp}</p>
  <p style="margin:0 0 6px;"><strong>Location:</strong> ${safeCity}, ${safeCountry}</p>
  <p style="margin:0 0 6px;"><strong>Subject:</strong> ${safeSubject}</p>
  <p style="margin:0 0 14px;"><strong>Date:</strong> ${safeTime}</p>
  <div style="padding:12px 14px;background:#f4f4f5;border-radius:8px;">
    <strong>Message:</strong><br />
    ${safeMessage}
  </div>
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
        console.warn('Brevo contact notification failed:', {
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
        res.status(502).json({ notified: false, reason });
        return;
      }

      res.status(200).json({ notified: true });
    } catch {
      console.warn('Brevo contact notification request failed or timed out.');
      res.status(502).json({ notified: false, reason: 'network_error' });
    } finally {
      clearTimeout(timer);
    }
  });

  app.post('/api/enquiry-notify', async (req: Request, res: Response) => {
    const cleanField = (val: unknown, maxLen: number) =>
      typeof val === 'string' ? val.trim().slice(0, maxLen) : '';

    const fullName = cleanField(req.body?.fullName, 120).replace(/[\r\n]+/g, ' ');
    const email = cleanField(req.body?.email, 254).toLowerCase();
    const whatsapp = cleanField(req.body?.whatsapp, 40).replace(/[\r\n]+/g, ' ');
    const city = cleanField(req.body?.city, 100).replace(/[\r\n]+/g, ' ');
    const country = cleanField(req.body?.country, 100).replace(/[\r\n]+/g, ' ');
    const organization = cleanField(req.body?.organization, 150).replace(/[\r\n]+/g, ' ');
    const engagementType = cleanField(req.body?.engagementType, 100).replace(/[\r\n]+/g, ' ');
    const details = cleanField(req.body?.details, 8000);

    if (
      !fullName ||
      !city ||
      !country ||
      !details ||
      !ENGAGEMENT_PATHWAYS.has(engagementType) ||
      whatsapp.length < 3 ||
      email.length < 5 ||
      email.length > 254 ||
      /[\r\n]/.test(email) ||
      !EMAIL_REGEX.test(email)
    ) {
      res.status(400).json({ notified: false, error: 'Please complete all required engagement details with a valid email address.' });
      return;
    }

    const now = Date.now();
    const clientIp = getClientIp(req);
    if (isIpRateLimited(enquiryIpBuckets, clientIp, now, 10)) {
      res.status(429).json({ notified: false, error: 'Too many requests. Please try again later.' });
      return;
    }

    const apiKey = process.env.BREVO_API_KEY?.trim();
    if (!apiKey) {
      res.status(200).json({ notified: false, reason: 'not_configured' });
      return;
    }

    const notifyTo = (process.env.NEWSLETTER_NOTIFY_EMAIL || DEFAULT_NOTIFY_EMAIL).trim();
    const senderEmail = (process.env.BREVO_SENDER_EMAIL || notifyTo).trim();
    const receivedAt = new Date(now).toUTCString();

    const safeFullName = escapeHtml(fullName);
    const safeEmail = escapeHtml(email);
    const safeWhatsapp = escapeHtml(whatsapp);
    const safeCity = escapeHtml(city);
    const safeCountry = escapeHtml(country);
    const safeOrganization = escapeHtml(organization || 'Not specified');
    const safeEngagementType = escapeHtml(engagementType);
    const safeDetails = escapeHtml(details).replace(/\r?\n/g, '<br />');
    const safeTime = escapeHtml(receivedAt);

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
          replyTo: { email, name: fullName },
          subject: `New Engagement Request (${engagementType}) — ${fullName}`,
          textContent: `You have received a new engagement request from the Work With Peace form.\n\nPathway: ${engagementType}\nFull Name: ${fullName}\nEmail: ${email}\nWhatsApp: ${whatsapp}\nLocation: ${city}, ${country}\nOrganization / Farm: ${organization || 'Not specified'}\nDate: ${receivedAt}\n\nEngagement Details:\n${details}`,
          htmlContent: `<div style="font-family:sans-serif;line-height:1.6;color:#18181b;">
  <h2 style="margin:0 0 12px;">New Engagement Request</h2>
  <p style="margin:0 0 12px;">Someone submitted an engagement request on the <strong>Work With Peace</strong> page:</p>
  <p style="margin:0 0 6px;"><strong>Pathway:</strong> ${safeEngagementType}</p>
  <p style="margin:0 0 6px;"><strong>Full Name:</strong> ${safeFullName}</p>
  <p style="margin:0 0 6px;"><strong>Email:</strong> ${safeEmail}</p>
  <p style="margin:0 0 6px;"><strong>WhatsApp:</strong> ${safeWhatsapp}</p>
  <p style="margin:0 0 6px;"><strong>Location:</strong> ${safeCity}, ${safeCountry}</p>
  <p style="margin:0 0 6px;"><strong>Organization / Farm:</strong> ${safeOrganization}</p>
  <p style="margin:0 0 14px;"><strong>Date:</strong> ${safeTime}</p>
  <div style="padding:12px 14px;background:#f4f4f5;border-radius:8px;">
    <strong>Engagement Details:</strong><br />
    ${safeDetails}
  </div>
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
        console.warn('Brevo engagement notification failed:', {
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
        res.status(502).json({ notified: false, reason });
        return;
      }

      res.status(200).json({ notified: true });
    } catch {
      console.warn('Brevo engagement notification request failed or timed out.');
      res.status(502).json({ notified: false, reason: 'network_error' });
    } finally {
      clearTimeout(timer);
    }
  });

  app.post('/api/reply-enquiry', async (req: Request, res: Response) => {
    const cleanField = (val: unknown, maxLen: number) =>
      typeof val === 'string' ? val.trim().slice(0, maxLen) : '';

    const recipientEmail = cleanField(req.body?.recipientEmail, 254).toLowerCase();
    const recipientName = cleanField(req.body?.recipientName, 120).replace(/[\r\n]+/g, ' ');
    const subject = cleanField(req.body?.subject, 200).replace(/[\r\n]+/g, ' ');
    const message = cleanField(req.body?.message, 5000);

    if (
      !recipientEmail ||
      !recipientName ||
      !subject ||
      !message ||
      recipientEmail.length < 5 ||
      !EMAIL_REGEX.test(recipientEmail)
    ) {
      res.status(400).json({ sent: false, error: 'Please provide valid recipient details and message.' });
      return;
    }

    const apiKey = process.env.BREVO_API_KEY?.trim();
    if (!apiKey) {
      res.status(200).json({ sent: false, reason: 'not_configured', error: 'Email service (Brevo) API key not configured on server.' });
      return;
    }

    const notifyTo = (process.env.NEWSLETTER_NOTIFY_EMAIL || DEFAULT_NOTIFY_EMAIL).trim();
    const senderEmail = (process.env.BREVO_SENDER_EMAIL || notifyTo).trim();
    const safeRecipientName = escapeHtml(recipientName);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br />');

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
          sender: { name: 'Peace Adaeze Office', email: senderEmail },
          to: [{ email: recipientEmail, name: recipientName }],
          replyTo: { email: notifyTo, name: 'Peace Adaeze' },
          subject: subject,
          textContent: `Dear ${recipientName},\n\n${message}\n\nWarm regards,\nPeace Adaeze\n(Senior Agronomist & Agribusiness Strategist)`,
          htmlContent: `<div style="font-family:sans-serif;line-height:1.6;color:#18181b;">
  <p style="margin:0 0 12px;">Dear ${safeRecipientName},</p>
  <div style="padding:16px;background:#f8f7f0;border-left:4px solid #1b3527;border-radius:4px;margin-bottom:16px;">
    ${safeMessage}
  </div>
  <p style="margin:0 0 4px;">Warm regards,</p>
  <p style="margin:0;font-weight:bold;color:#1b3527;">Peace Adaeze</p>
  <p style="margin:0;font-size:12px;color:#71717a;">Senior Agronomist &amp; Agribusiness Strategist</p>
</div>`,
        }),
        signal: controller.signal,
      });

      if (!brevoResponse.ok) {
        let errorMessage = '';
        try {
          const parsed = (await brevoResponse.json()) as { message?: unknown };
          errorMessage = typeof parsed.message === 'string' ? parsed.message : '';
        } catch {}
        res.status(502).json({ sent: false, reason: 'provider_error', error: errorMessage || 'Failed to deliver email via Brevo.' });
        return;
      }

      res.status(200).json({ sent: true });
    } catch {
      res.status(502).json({ sent: false, reason: 'network_error', error: 'Request timed out or failed.' });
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
