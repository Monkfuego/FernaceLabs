const nodemailer = require('nodemailer');

const NOTIFY_EMAILS =
  process.env.NOTIFY_EMAILS || 'sghosebiswas123@gmail.com,lakogamhac@gmail.com';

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
            <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#0b1214;border:1px solid rgba(34,211,238,0.28);border-radius:20px;overflow:hidden;">
              <tr>
                <td style="padding:32px 32px 20px;background:radial-gradient(circle at 80% 0%,rgba(6,182,212,0.25),#0b1214 65%);border-bottom:1px solid rgba(255,255,255,0.08);">
                  <div style="font-size:12px;font-weight:700;letter-spacing:2px;color:#22d3ee;text-transform:uppercase;">FERNACE LABS</div>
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
                  Fernace Labs · fernace.tech · info@fernace.tech · +91 7877306409
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>`;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, company, service, budget, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required' });
  }

  const transporter = createTransporter();
  if (!transporter) {
    return res.status(200).json({ ok: true, emailed: false, reason: 'SMTP credentials not set' });
  }

  const fromAddress = process.env.SMTP_FROM || `"Fernace Labs" <${process.env.SMTP_USER}>`;

  try {
    await transporter.sendMail({
      from: fromAddress,
      to: NOTIFY_EMAILS,
      replyTo: email,
      subject: `[Fernace Labs Inquiry] ${name} — ${service || 'New Project'}`,
      html: buildAcknowledgmentHtml({ name, email, company, service, budget, message }),
    });

    await transporter.sendMail({
      from: fromAddress,
      to: email,
      subject: `We received your brief — Fernace Labs`,
      html: buildAcknowledgmentHtml({ name, email, company, service, budget, message }),
    });

    return res.status(200).json({ ok: true, emailed: true });
  } catch (err) {
    console.error('SMTP send error:', err.message);
    return res.status(500).json({ error: 'Failed to send email via SMTP' });
  }
};
