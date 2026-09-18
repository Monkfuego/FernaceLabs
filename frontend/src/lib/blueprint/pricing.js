const base = {
  website: { landing: [35000, 35000], corporate: [55000, 55000], advanced: [85000, 85000], immersive: [125000, 125000] },
  ecommerce: { basic: [90000, 90000], standard: [140000, 140000], advanced: [220000, 220000], enterprise: [350000, 350000] },
  software: { basic: [125000, 125000], standard: [200000, 200000], advanced: [350000, 350000], complex: [600000, 600000] },
  branding: { starter: [25000, 25000], identity: [50000, 50000], complete: [85000, 85000] },
  ai: { chatbot: [35000, 35000], agent: [75000, 75000], advancedAgent: [150000, 150000], voiceAgent: [125000, 125000] },
  automation: { basic: [25000, 25000], standard: [60000, 60000], advanced: [120000, 120000] },
};
const modifiers = { perPage: [3000, 8000], animation: [15000, 40000], cms: [15000, 35000], admin: [25000, 75000], auth: [15000, 35000], roles: [20000, 50000], payment: [10000, 25000], api: [15000, 50000], ai: [30000, 150000], voice: [75000, 200000], workflow: [15000, 50000], maps: [10000, 30000], search: [15000, 40000] };
const add = (total, amount, multiplier = 1) => { total.min += amount[0] * multiplier; total.max += amount[1] * multiplier; };
const has = (values, terms) => (values || []).some((value) => terms.some((term) => String(value).toLowerCase().includes(term)));

export function calculateQuote(project) {
  const total = { min: 0, max: 0 };
  const types = project.project?.types || [];
  const software = project.software || {};
  if (has(types, ['website'])) {
    const pages = project.website?.pages || 1;
    const websiteBase = pages <= 1 ? base.website.landing : pages <= 7 ? base.website.corporate : pages <= 15 ? base.website.advanced : base.website.immersive;
    const multiplier = project.project.designLevel === 'immersive' ? 1.75 : project.project.designLevel === 'signature' ? 1.35 : 1;
    add(total, websiteBase, multiplier);
    if (pages > 1) add(total, modifiers.perPage, Math.min(pages - 1, 15));
    if (project.website?.cms) add(total, modifiers.cms);
    if (project.website?.animations || project.project.designLevel !== 'clean') add(total, modifiers.animation);
  }
  if (has(types, ['ecommerce', 'commerce'])) {
    const products = String(project.ecommerce?.products || '').toLowerCase();
    const ecommerceBase = products.includes('500') ? base.ecommerce.enterprise : products.includes('100') ? base.ecommerce.advanced : products.includes('20') ? base.ecommerce.standard : base.ecommerce.basic;
    add(total, ecommerceBase);
    if (project.ecommerce?.payments?.length) add(total, modifiers.payment, Math.min(project.ecommerce.payments.length, 3));
    if (project.ecommerce?.subscriptions) add(total, modifiers.payment);
    if (project.ecommerce?.shipping?.length) add(total, modifiers.api, Math.min(project.ecommerce.shipping.length, 3));
    if (String(project.ecommerce?.inventory || '').includes('inventory')) add(total, modifiers.admin);
    if (project.ecommerce?.variants) add(total, modifiers.admin, 0.5);
  }
  if (has(types, ['application', 'software', 'custom'])) {
    const moduleCount = software.modules?.length || 0;
    const softwareBase = moduleCount >= 8 ? base.software.complex : moduleCount >= 4 ? base.software.advanced : moduleCount >= 2 ? base.software.standard : base.software.basic;
    add(total, softwareBase);
    if (software.authentication?.length) add(total, modifiers.auth);
    if (software.adminComplexity) { add(total, modifiers.admin); if (has([software.adminComplexity], ['role', 'enterprise', 'advanced'])) add(total, modifiers.roles); }
    if (has(software.modules, ['map', 'location'])) add(total, modifiers.maps);
    if (has(software.modules, ['search'])) add(total, modifiers.search);
  }
  if (has(types, ['ai'])) {
    const aiTypes = project.ai?.types || [];
    const actions = project.ai?.actions || [];
    const voice = project.ai?.voice || has(aiTypes, ['voice', 'calling']);
    const advanced = has(actions, ['workflow', 'perform', 'create', 'update']) || aiTypes.length > 1;
    const aiBase = voice ? base.ai.voiceAgent : advanced ? base.ai.advancedAgent : has(aiTypes, ['agent', 'support', 'sales']) ? base.ai.agent : base.ai.chatbot;
    add(total, aiBase);
    if (advanced) add(total, modifiers.ai);
    if (voice) add(total, modifiers.voice);
  }
  if (has(types, ['automation'])) {
    const workflows = project.automation?.workflows?.length || 0;
    const integrations = project.automation?.integrations?.length || 0;
    add(total, workflows >= 6 || integrations >= 6 ? base.automation.advanced : workflows >= 3 || integrations >= 3 ? base.automation.standard : base.automation.basic);
    if (workflows) add(total, modifiers.workflow, workflows);
    if (integrations) add(total, modifiers.api, integrations);
  }
  if (has(types, ['brand', 'design'])) {
    const count = project.branding?.scope?.length || 0;
    add(total, count >= 7 ? base.branding.complete : count >= 3 ? base.branding.identity : base.branding.starter);
  }
  if (!total.max) add(total, base.website.landing);
  if (project.engagement === 'partner') add(total, modifiers.api);
  if (project.engagement === 'transform') add(total, modifiers.admin);
  total.min = Math.min(65000, Math.max(25000, Math.round(total.min)));
  total.max = Math.min(65000, Math.max(total.min, Math.round(total.max)));

  const originalMin = total.min;
  const originalMax = total.max;
  const min = Math.max(25000, Math.min(65000, Math.round(originalMin * 0.8)));
  const max = Math.max(min, Math.min(65000, Math.round(originalMax * 0.8)));
  const automation = project.automation || {};
  const ai = project.ai || {};
  const featureCount = (software.modules?.length || 0) + (automation.workflows?.length || 0) + (automation.integrations?.length || 0) + (ai.types?.length || 0);
  const complexity = project.engagement === 'transform' || featureCount >= 8 ? 'enterprise' : project.engagement === 'partner' || featureCount >= 4 ? 'advanced' : featureCount >= 2 ? 'standard' : 'basic';
  const weeks = { basic: [2, 4], standard: [4, 7], advanced: [6, 10], enterprise: [10, 16] }[complexity];
  const scale = Math.max(1, total.max / 150000);
  return {
    min, max, originalMin, originalMax, discountPercent: 20, complexity,
    services: [
      { name: 'Experience & UI', included: true },
      { name: 'Frontend development', included: true },
      { name: 'Backend & database', included: Boolean(project.software || project.ecommerce) },
      { name: 'Admin system', included: Boolean(project.software?.adminComplexity || project.ecommerce) },
      { name: 'Testing & deployment', included: true },
    ],
    timeline: { minWeeks: Math.max(weeks[0], Math.ceil(weeks[0] * scale * 0.75)), maxWeeks: Math.max(weeks[1], Math.ceil(weeks[1] * scale * 0.75)) },
    tiers: [
      { name: 'essential', min: Math.round(min * 0.85), max: Math.round(max * 0.85), description: 'A focused launch covering the core outcome.', included: ['Core experience', 'Responsive implementation', 'Launch support'] },
      { name: 'signature', min, max, description: 'The recommended Fernace scope for a considered, scalable result.', included: ['Custom experience direction', 'Complete core scope', 'Conversion-focused refinement'] },
      { name: 'advanced', min: Math.round(min * 1.35), max: Math.round(max * 1.5), description: 'A deeper system with more automation and integration capacity.', included: ['Expanded functionality', 'Additional integrations', 'Priority refinement and handover'] },
    ],
  };
}
