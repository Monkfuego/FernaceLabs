const fs = require('fs');
const path = require('path');

function readGuidelinesMarkdown() {
  const candidates = [
    path.join(process.cwd(), 'frontend', 'public', 'pricing-guidelines.md'),
    path.join(__dirname, '..', 'frontend', 'public', 'pricing-guidelines.md'),
  ];
  for (const p of candidates) {
    try {
      if (fs.existsSync(p)) {
        return fs.readFileSync(p, 'utf8');
      }
    } catch {
      // continue
    }
  }
  return '';
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { query, market = 'IN' } = req.body || {};
  if (!query || !String(query).trim()) {
    return res.status(400).json({ error: 'Query is required' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    return res.status(200).json({ fallback: true, reason: 'GEMINI_API_KEY not configured' });
  }

  const guidelines = readGuidelinesMarkdown();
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
      return res.status(200).json({
        source: 'gemini-rag',
        needsClarification: true,
        reply: parsed.reply,
      });
    }

    return res.status(200).json({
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
    return res.status(200).json({ fallback: true, reason: err.message });
  }
};
