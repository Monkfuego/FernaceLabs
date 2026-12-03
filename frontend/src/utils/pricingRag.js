// Client-side Markdown RAG Engine for /pricing-guidelines.md
// Fetches & chunks the live Markdown guideline file so updating pricing-guidelines.md
// immediately updates the AI Scoping & Pricing Agent.

let cachedChunks = null;

export function parsePricingMarkdown(markdownText) {
  const sections = markdownText.split(/\n###\s+/).slice(1);
  return sections.map((section) => {
    const lines = section.split('\n');
    const title = (lines[0] || '').trim();
    const meta = {};

    for (const line of lines.slice(1)) {
      const match = line.match(/^-\s+([a-z_]+):\s*(.+)$/i);
      if (match) {
        meta[match[1].trim()] = match[2].trim();
      }
    }

    return {
      title,
      slug: meta.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      pillar: meta.pillar || 'General',
      inrRange: meta.inr_range || 'Custom Quote',
      usdRange: meta.usd_range || 'Custom Quote',
      timeline: meta.timeline || '2 – 6 Weeks',
      plainEnglish: meta.plain_english || '',
      keywords: (meta.keywords || '').toLowerCase(),
      searchableText: `${title} ${meta.pillar || ''} ${meta.plain_english || ''} ${meta.keywords || ''}`.toLowerCase(),
    };
  });
}

export async function loadPricingKnowledgeBase() {
  if (cachedChunks) return cachedChunks;
  try {
    const res = await fetch('/pricing-guidelines.md', { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to load pricing-guidelines.md');
    const text = await res.text();
    cachedChunks = parsePricingMarkdown(text);
    return cachedChunks;
  } catch (err) {
    console.warn('RAG fallback: could not fetch pricing-guidelines.md', err);
    return [];
  }
}

const SYNONYM_MAP = {
  shop: ['ecommerce', 'store', 'sell', 'online', 'products', 'd2c', 'clothing'],
  store: ['ecommerce', 'shop', 'sell', 'retail', 'catalog'],
  doctor: ['booking', 'clinic', 'appointment', 'voice', 'receptionist'],
  clinic: ['booking', 'appointment', 'voice', 'crm', 'patient'],
  call: ['voice', 'phone', 'receptionist', 'inbound', 'outbound'],
  phone: ['voice', 'call', 'receptionist'],
  whatsapp: ['chatbot', 'automation', 'integration', 'bot'],
  invoice: ['billing', 'erp', 'gst', 'accounting'],
  gst: ['billing', 'erp', 'invoice', 'ecommerce'],
  warehouse: ['stock', 'inventory', 'audit', 'barcode'],
  inventory: ['stock', 'warehouse', 'audit', 'sku'],
  trading: ['trade', 'bot', 'stock market', 'crypto', 'algo', 'zerodha', 'binance'],
  crypto: ['trade', 'bot', 'exchange', 'market'],
  google: ['seo', 'geo', 'ads', 'ranking'],
  chatgpt: ['ai seo', 'geo', 'ai'],
  beginner: ['startup', 'non tech', 'brand setup', 'from scratch'],
  idea: ['startup', 'non tech', 'brand setup', 'custom'],
  portfolio: ['artist', 'model', 'gallery', 'photographer'],
  luxury: ['editorial', 'bespoke', 'high end', 'flagship'],
};

function expandQueryTokens(query) {
  const rawTokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\s/-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1);

  const expanded = new Set(rawTokens);
  for (const token of rawTokens) {
    if (SYNONYM_MAP[token]) {
      for (const syn of SYNONYM_MAP[token]) {
        expanded.add(syn);
      }
    }
  }
  return Array.from(expanded);
}

function parseMinMax(rangeStr) {
  const nums = (rangeStr || '').replace(/,/g, '').match(/\d+/g);
  if (!nums || nums.length === 0) return [0, 0];
  const min = parseInt(nums[0], 10);
  const max = nums.length > 1 ? parseInt(nums[1], 10) : min;
  return [min, max];
}

function suggestBudgetBucket(minUsd, maxUsd) {
  const mid = (minUsd + maxUsd) / 2;
  if (mid <= 0) return 'flexible';
  if (mid < 3500) return '2k-5k';
  if (mid < 12000) return '5k-15k';
  if (mid < 30000) return '15k-35k';
  return '35k+';
}

export async function queryPricingRag(userQuery, market = 'IN') {
  if (!userQuery.trim()) return null;

  const mailerUrl = process.env.REACT_APP_MAILER_URL || 'http://localhost:5001';
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`${mailerUrl}/api/rag-scope`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: userQuery, market }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      if (!data.fallback && data.matches && data.matches.length > 0) {
        return data;
      }
    }
  } catch {
    // Seamless local RAG fallback when mailer-service is offline or key unset
  }

  const chunks = await loadPricingKnowledgeBase();
  if (!chunks.length) return null;

  const tokens = expandQueryTokens(userQuery);

  const scored = chunks
    .map((chunk) => {
      let score = 0;
      for (const token of tokens) {
        if (chunk.title.toLowerCase().includes(token)) score += 4;
        if (chunk.keywords.includes(token)) score += 3;
        if (chunk.plainEnglish.toLowerCase().includes(token)) score += 1.5;
      }
      return { ...chunk, score };
    })
    .filter((c) => c.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const matches = scored.length > 0 ? scored : [chunks[17], chunks[1]]; // fallback to Startup Setup + Brand Site

  let totalMinInr = 0;
  let totalMaxInr = 0;
  let totalMinUsd = 0;
  let totalMaxUsd = 0;

  matches.forEach((m, idx) => {
    const [minInr, maxInr] = parseMinMax(m.inrRange);
    const [minUsd, maxUsd] = parseMinMax(m.usdRange);
    // Bundle discount of 15% on secondary paired services
    const factor = idx === 0 ? 1 : 0.85;
    totalMinInr += Math.round((minInr * factor) / 1000) * 1000;
    totalMaxInr += Math.round((maxInr * factor) / 1000) * 1000;
    totalMinUsd += Math.round((minUsd * factor) / 50) * 50;
    totalMaxUsd += Math.round((maxUsd * factor) / 50) * 50;
  });

  const formattedRange =
    market === 'IN'
      ? `₹${totalMinInr.toLocaleString('en-IN')} – ₹${totalMaxInr.toLocaleString('en-IN')}`
      : `$${totalMinUsd.toLocaleString('en-US')} – $${totalMaxUsd.toLocaleString('en-US')}`;

  const primary = matches[0];
  const serviceNames = matches.map((m) => m.title);

  const generatedBrief = [
    `Goal: ${userQuery.trim()}`,
    `Recommended Stack: ${serviceNames.join(' + ')}`,
    `Estimated ${market === 'IN' ? 'India (INR)' : 'Global (USD)'} Range: ${formattedRange}`,
    `Expected Timeline: ${primary.timeline}`,
  ].join('\n');

  return {
    matches,
    formattedRange,
    timeline: primary.timeline,
    market,
    prefill: {
      services: serviceNames,
      budget: suggestBudgetBucket(totalMinUsd, totalMaxUsd),
      message: generatedBrief,
    },
  };
}
