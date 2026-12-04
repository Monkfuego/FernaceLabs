require('dotenv').config();
const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5001;
const GUIDELINES_PATH = path.resolve(__dirname, '../frontend/public/pricing-guidelines.md');
const NOTIFY_EMAILS =
  process.env.NOTIFY_EMAILS || 'sghosebiswas123@gmail.com,lakogamhac@gmail.com';

async function readGuidelinesMarkdown() {
  if (process.env.FRONTEND_URL) {
    try {
      const targetUrl = new URL('/pricing-guidelines.md', process.env.FRONTEND_URL);
      const res = await fetch(targetUrl);
      if (res.ok) {
        return await res.text();
      }
    } catch (err) {
      console.warn('Could not fetch pricing-guidelines.md from FRONTEND_URL:', err.message);
    }
  }
  try {
    return fs.readFileSync(GUIDELINES_PATH, 'utf8');
  } catch (err) {
    console.error('Could not read local pricing-guidelines.md:', err.message);
    return '';
  }
}

function createTransporter() {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return null;
  }
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.titan.email',
    port: Number(process.env.SMTP_PORT || 465),
    secure: String(process.env.SMTP_SECURE || 'true') === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildAcknowledgmentHtml({ name, email, company, service, budget, message }) {
  return `
  <!doctype html>
  <html>
    <body style="margin:0;padding:0;background-color:#070908;font-family:'Plus Jakarta Sans',Arial,sans-serif;color:#f4f7f5;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background:#070908;padding:36px 16px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#0d1210;border:1px solid rgba(110,231,183,0.22);border-radius:20px;overflow:hidden;">
              <tr>
                <td style="padding:32px 32px 20px;background:radial-gradient(circle at 80% 0%,rgba(6,182,212,0.24),#0b1214 65%);border-bottom:1px solid rgba(255,255,255,0.08);">
                  <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">
                    <img src="https://fernace.tech/fernace-logo.jpg" alt="Fernace Labs" width="32" height="32" style="border-radius:50%;object-fit:cover;border:1px solid rgba(34,211,238,0.4);" />
                    <span style="font-size:12px;font-weight:700;letter-spacing:2px;color:#22d3ee;text-transform:uppercase;">FERNACE LABS</span>
                  </div>
                  <h1 style="margin:10px 0 8px;font-size:26px;font-weight:600;color:#ffffff;">We’ve received your project brief.</h1>
                  <p style="margin:0;font-size:15px;line-height:1.6;color:rgba(244,247,245,0.72);">
                    Hi ${escapeHtml(name)}, thank you for reaching out to Fernace Labs. Our team is reviewing your brief and will reply within 24 business hours.
                  </p>
                </td>
              </tr>
              <tr>
                <td style="padding:28px 32px;">
                  <div style="font-size:11px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:#22d3ee;margin-bottom:14px;">Summary of Your Submission</div>
                  <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                    <tr>
                      <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);font-size:13px;color:rgba(244,247,245,0.58);width:34%;">Name</td>
                      <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);font-size:14px;font-weight:600;color:#ffffff;">${escapeHtml(name)}</td>
                    </tr>
                    <tr>
                      <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);font-size:13px;color:rgba(244,247,245,0.58);">Email</td>
                      <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);font-size:14px;color:#ffffff;">${escapeHtml(email)}</td>
                    </tr>
                    ${
                      company
                        ? `<tr>
                      <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);font-size:13px;color:rgba(244,247,245,0.58);">Company / Brand</td>
                      <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);font-size:14px;color:#ffffff;">${escapeHtml(company)}</td>
                    </tr>`
                        : ''
                    }
                    <tr>
                      <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);font-size:13px;color:rgba(244,247,245,0.58);">Selected Services</td>
                      <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);font-size:14px;font-weight:600;color:#22d3ee;">${escapeHtml(service || 'General Inquiry')}</td>
                    </tr>
                    ${
                      budget
                        ? `<tr>
                      <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);font-size:13px;color:rgba(244,247,245,0.58);">Estimated Budget</td>
                      <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);font-size:14px;color:#ffffff;">${escapeHtml(budget)}</td>
                    </tr>`
                        : ''
                    }
                  </table>
                  <div style="margin-top:18px;padding:14px 16px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:12px;">
                    <div style="font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:rgba(244,247,245,0.55);margin-bottom:6px;">Project Brief</div>
                    <div style="font-size:14px;line-height:1.6;color:#f4f7f5;white-space:pre-line;">${escapeHtml(message)}</div>
                  </div>
                </td>
              </tr>
              <tr>
                <td style="padding:18px 32px 28px;border-top:1px solid rgba(255,255,255,0.08);font-size:12px;color:rgba(244,247,245,0.5);">
                  Fernace Labs · Software, AI &amp; Digital Studio · info@fernace.tech
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>`;
}

// Gemini-powered RAG Scope & Pricing Endpoint
app.post('/api/rag-scope', async (req, res) => {
  const { query, market = 'IN' } = req.body || {};
  if (!query || !String(query).trim()) {
    return res.status(400).json({ error: 'Query is required' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    return res.json({ fallback: true, reason: 'GEMINI_API_KEY not configured' });
  }

  const guidelines = await readGuidelinesMarkdown();
  const prompt = `
You are the Fernace Labs Scoping Assistant helping a non-technical customer.
If the customer message is just a greeting (e.g. "hi", "hello") or does NOT describe a specific business/software/website goal, return:
{ "needsClarification": true, "reply": "friendly 1-2 sentence question asking what they want to build" }

Otherwise, use ONLY the official pricing guidelines below to recommend 1 to 2 best-fit services (keep it realistic, do not over-bundle).

OFFICIAL GUIDELINES:
${guidelines}

CUSTOMER GOAL:
"${query}"
PREFERRED MARKET: ${market === 'IN' ? 'India (INR)' : 'Global (USD)'}

Return valid JSON matching this exact shape:
{
  "needsClarification": false,
  "matches": [
    {
      "title": "Exact service title from ### heading in guidelines",
      "slug": "exact slug from guidelines",
      "inrRange": "exact inr_range from guidelines",
      "usdRange": "exact usd_range from guidelines",
      "timeline": "exact timeline from guidelines",
      "plainEnglish": "friendly 1-2 sentence explanation for a non-technical client"
    }
  ],
  "formattedRange": "realistic estimated range in ${market === 'IN' ? 'INR (₹)' : 'USD ($)'}",
  "timeline": "realistic timeline",
  "budgetBucket": "one of: 20k-50k, 2k-5k, 5k-15k, 15k-35k, 35k+, flexible",
  "generatedBrief": "clean 3-4 line project brief ready to auto-fill the contact form"
}`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.2,
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API HTTP ${response.status}`);
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    const parsed = JSON.parse(rawText);

    if (parsed.needsClarification) {
      return res.json({
        source: 'gemini-rag',
        needsClarification: true,
        reply: parsed.reply,
      });
    }

    return res.json({
      source: 'gemini-rag',
      needsClarification: false,
      matches: parsed.matches || [],
      formattedRange: parsed.formattedRange || '',
      timeline: parsed.timeline || '3 – 6 Weeks',
      market,
      prefill: {
        services: (parsed.matches || []).map((m) => m.title),
        budget: parsed.budgetBucket || 'flexible',
        message: parsed.generatedBrief || query,
      },
    });
  } catch (err) {
    console.error('Gemini RAG error:', err.message);
    return res.json({ fallback: true, reason: err.message });
  }
});

// Nodemailer SMTP Inquiry + Client Acknowledgment Endpoint
app.post('/api/send-inquiry', async (req, res) => {
  const { name, email, company, service, budget, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required' });
  }

  const transporter = createTransporter();
  if (!transporter) {
    console.warn('SMTP credentials not configured; skipping email send.');
    return res.json({ ok: true, emailed: false, reason: 'SMTP credentials not set in .env' });
  }

  const fromAddress = process.env.SMTP_FROM || process.env.SMTP_USER;

  try {
    // 1. Send full lead notification to studio owners
    await transporter.sendMail({
      from: fromAddress,
      to: NOTIFY_EMAILS,
      replyTo: email,
      subject: `[Fernace Labs Inquiry] ${name} — ${service || 'New Project'}`,
      html: buildAcknowledgmentHtml({ name, email, company, service, budget, message }),
    });

    // 2. Send themed acknowledgment email to the customer
    await transporter.sendMail({
      from: fromAddress,
      to: email,
      subject: `We received your brief — Fernace Labs`,
      html: buildAcknowledgmentHtml({ name, email, company, service, budget, message }),
    });

    return res.json({ ok: true, emailed: true });
  } catch (err) {
    console.error('SMTP send error:', err.message);
    return res.status(500).json({ error: 'Failed to send email via SMTP' });
  }
});

app.get('/health', (_req, res) => res.json({ ok: true, service: 'fernace-mailer-service' }));

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Fernace mailer-service listening on http://localhost:${PORT}`);
  });
}

module.exports = app;
