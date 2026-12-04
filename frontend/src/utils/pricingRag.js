// Client-side + Gemini Markdown RAG Engine for /pricing-guidelines.md

let cachedChunks = null;

export function parsePricingMarkdown(markdownText) {
  const parseSections = (delimiter) =>
    markdownText
      .split(delimiter)
      .slice(1)
      .map((section) => {
        const lines = section.split('\n');
        const rawTitle = (lines[0] || '').trim();
        const title = rawTitle.replace(/^[A-Z]\d+\.\s*/, '');
        const meta = {};
        let description = '';
        let inlineKeywords = '';

        for (const line of lines.slice(1)) {
          const metaMatch = line.match(/^-\s+([a-z_]+):\s*(.+)$/i);
          if (metaMatch) {
            meta[metaMatch[1].trim().toLowerCase()] = metaMatch[2].trim();
            continue;
          }
          const descMatch = line.match(/^\*\*Description:\*\*\s*(.+)$/i);
          if (descMatch) {
            description = descMatch[1].trim();
            continue;
          }
          const kwMatch = line.match(/^\*\*Keywords:\*\*\s*(.+)$/i);
          if (kwMatch) {
            inlineKeywords = kwMatch[1].trim();
          }
        }

        if (!meta.slug || (!meta.inr_range && !meta.usd_range)) {
          return null;
        }

        return {
          title,
          slug: meta.slug,
          pillar: meta.pillar || 'General',
          inrRange: meta.inr_range || 'Custom Quote',
          usdRange: meta.usd_range || 'Custom Quote',
          timeline: meta.timeline || '2 – 6 Weeks',
          plainEnglish: meta.plain_english || description,
          keywords: (meta.keywords || inlineKeywords).toLowerCase(),
        };
      })
      .filter(Boolean);

  const h2Services = parseSections(/\n##\s+/);
  return h2Services.length > 0 ? h2Services : parseSections(/\n###\s+/);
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

const GREETINGS = new Set([
  'hi',
  'hello',
  'hey',
  'hii',
  'hola',
  'namaste',
  'yo',
  'sup',
  'good morning',
  'good afternoon',
  'good evening',
  'test',
]);

const SYNONYM_MAP = {
  shop: ['ecommerce', 'store', 'sell', 'online', 'products', 'd2c', 'clothing'],
  store: ['ecommerce', 'shop', 'sell', 'retail', 'catalog'],
  doctor: ['booking', 'clinic', 'appointment', 'voice', 'receptionist'],
  clinic: ['booking', 'appointment', 'voice', 'crm', 'patient'],
  call: ['voice', 'phone', 'receptionist', 'inbound', 'outbound'],
  phone: ['voice', 'call', 'receptionist'],
  whatsapp: ['chatbot', 'automation', 'integration'],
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
  const shortAcronyms = new Set(['ai', 'ml', 'ui', 'ux', 'qa', 'bi']);
  const rawTokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\s/-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 2 || shortAcronyms.has(t));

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
  if (mid < 1500) return '20k-50k';
  if (mid < 5000) return '2k-5k';
  if (mid < 15000) return '5k-15k';
  if (mid < 35000) return '15k-35k';
  return '35k+';
}

export async function queryPricingRag(userQuery, market = 'IN') {
  const clean = (userQuery || '').trim();
  if (!clean) return null;

  const lower = clean.toLowerCase().replace(/[!?.]/g, '').trim();
  if (GREETINGS.has(lower) || clean.length < 4) {
    return {
      needsClarification: true,
      reply:
        'Hi! Tell me a little about your business and what you want to achieve—for example, selling products online, automating appointment bookings, building a billing/inventory system, or launching a new brand from scratch.',
    };
  }

  const mailerUrl = process.env.REACT_APP_MAILER_URL || '';
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`${mailerUrl}/api/rag-scope`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: clean, market }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      if (!data.fallback && (data.needsClarification || (data.matches && data.matches.length > 0))) {
        return data;
      }
    }
  } catch {
    // Seamless local RAG fallback when mailer-service is offline or key unset
  }

  const chunks = await loadPricingKnowledgeBase();
  if (!chunks.length) return null;

  const tokens = expandQueryTokens(clean);
  if (tokens.length === 0) {
    return {
      needsClarification: true,
      reply:
        'Could you share a bit more detail? Mention what kind of website, app, automation, or software you need so I can give an accurate recommendation.',
    };
  }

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
    .filter((c) => c.score >= 3)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  if (scored.length === 0) {
    return {
      needsClarification: true,
      reply:
        'I didn’t catch a specific service from that message. Try mentioning your goal—like “online store”, “clinic booking + AI phone receptionist”, “GST billing & stock audit”, or “brand setup from scratch”.',
    };
  }

  const primary = scored[0];
  let minInr = 0;
  let maxInr = 0;
  let minUsd = 0;
  let maxUsd = 0;

  for (const item of scored) {
    const [itemMinInr, itemMaxInr] = parseMinMax(item.inrRange);
    const [itemMinUsd, itemMaxUsd] = parseMinMax(item.usdRange);
    minInr += itemMinInr;
    maxInr += itemMaxInr;
    minUsd += itemMinUsd;
    maxUsd += itemMaxUsd;
  }

  const formattedRange =
    market === 'IN'
      ? maxInr > 0
        ? `₹${minInr.toLocaleString('en-IN')} – ₹${maxInr.toLocaleString('en-IN')}`
        : 'Custom Quote'
      : maxUsd > 0
        ? `$${minUsd.toLocaleString('en-US')} – $${maxUsd.toLocaleString('en-US')}`
        : 'Custom Quote';

  const serviceNames = scored.map((m) => m.title);
  const generatedBrief = [
    `Goal: ${clean}`,
    `Recommended Setup: ${serviceNames.join(' + ')}`,
    `Estimated ${market === 'IN' ? 'India (INR)' : 'Global (USD)'} Range: ${formattedRange}`,
    `Expected Timeline: ${primary.timeline}`,
  ].join('\n');

  return {
    needsClarification: false,
    matches: scored,
    formattedRange,
    timeline: primary.timeline,
    market,
    prefill: {
      services: serviceNames,
      budget: suggestBudgetBucket(minUsd, maxUsd),
      message: generatedBrief,
    },
  };
}
