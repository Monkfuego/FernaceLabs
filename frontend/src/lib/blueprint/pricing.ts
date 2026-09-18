import {
  BlueprintQuote,
  DesignLevel,
  FernaceProject,
  QuoteComplexity,
  QuoteService,
  QuoteTier,
} from '../../types/blueprint';

const BASE = {
  website: { landing: 35000, corporate: 55000, advanced: 85000, immersive: 125000 },
  ecommerce: { basic: 90000, standard: 140000, advanced: 220000, enterprise: 350000 },
  webApp: { basic: 125000, standard: 200000, advanced: 350000, complex: 600000 },
  branding: { starter: 25000, identity: 50000, complete: 85000 },
  ai: { chatbot: 35000, agent: 75000, advancedAgent: 150000, voiceAgent: 125000 },
  automation: { basic: 25000, standard: 60000, advanced: 120000 },
} as const;

const MODIFIERS = {
  perPage: [3000, 8000],
  advancedAnimation: [15000, 40000],
  cms: [15000, 35000],
  adminDashboard: [25000, 75000],
  authentication: [15000, 35000],
  advancedRoles: [20000, 50000],
  paymentIntegration: [10000, 25000],
  perApiIntegration: [15000, 50000],
  aiIntegration: [30000, 150000],
  voiceAi: [75000, 200000],
  perAutomationWorkflow: [15000, 50000],
  mapsLocation: [10000, 30000],
  advancedSearch: [15000, 40000],
} as const;

const DISCOUNT_PERCENT = 20;
const MINIMUM_PROJECT_VALUE = 25000;

const has = (values: string[] | undefined, terms: string[]) =>
  (values || []).some((value) => {
    const normalized = value.toLowerCase();
    return terms.some((term) => normalized.includes(term));
  });

const range = (min: number, max: number) => ({ min, max });

const add = (
  total: { min: number; max: number },
  modifier: readonly [number, number],
  multiplier = 1,
) => {
  total.min += modifier[0] * multiplier;
  total.max += modifier[1] * multiplier;
};

const getDesignMultiplier = (designLevel: DesignLevel) => {
  if (designLevel === 'immersive') return 1.75;
  if (designLevel === 'signature') return 1.35;
  return 1;
};

const getComplexity = (project: FernaceProject): QuoteComplexity => {
  const featureCount =
    (project.software?.modules.length || 0) +
    (project.automation?.workflows.length || 0) +
    (project.automation?.integrations.length || 0) +
    (project.ai?.types.length || 0);

  if (project.engagement === 'transform' || featureCount >= 8) return 'enterprise';
  if (project.engagement === 'partner' || featureCount >= 4) return 'advanced';
  if (featureCount >= 2) return 'standard';
  return 'basic';
};

const getProjectTypes = (project: FernaceProject) =>
  project.project.types.map((type) => type.toLowerCase());

const calculateWebsite = (project: FernaceProject, total: { min: number; max: number }) => {
  const pages = project.website?.pages || 1;
  const designLevel = project.project.designLevel;
  const base =
    pages <= 1
      ? BASE.website.landing
      : pages <= 7
        ? BASE.website.corporate
        : pages <= 15
          ? BASE.website.advanced
          : BASE.website.immersive;

  total.min += base * getDesignMultiplier(designLevel);
  total.max += base * getDesignMultiplier(designLevel);

  if (pages > 1) add(total, MODIFIERS.perPage, Math.min(pages - 1, 15));
  if (project.website?.cms) add(total, MODIFIERS.cms);
  if (project.website?.animations || designLevel !== 'clean') {
    add(total, MODIFIERS.advancedAnimation);
  }
};

const calculateEcommerce = (project: FernaceProject, total: { min: number; max: number }) => {
  const products = project.ecommerce?.products.toLowerCase() || '';
  const base = products.includes('500') ? BASE.ecommerce.enterprise
    : products.includes('100') ? BASE.ecommerce.advanced
      : products.includes('20') ? BASE.ecommerce.standard
        : BASE.ecommerce.basic;

  total.min += base;
  total.max += base;
  if (project.ecommerce?.payments.length) {
    add(total, MODIFIERS.paymentIntegration, Math.min(project.ecommerce.payments.length, 3));
  }
  if (project.ecommerce?.subscriptions) add(total, MODIFIERS.paymentIntegration);
  if (project.ecommerce?.shipping.length) {
    add(total, MODIFIERS.perApiIntegration, Math.min(project.ecommerce.shipping.length, 3));
  }
  if (project.ecommerce?.inventory.toLowerCase().includes('inventory')) {
    add(total, MODIFIERS.adminDashboard);
  }
  if (project.ecommerce?.variants) add(total, MODIFIERS.adminDashboard, 0.5);
};

const calculateSoftware = (project: FernaceProject, total: { min: number; max: number }) => {
  const moduleCount = project.software?.modules.length || 0;
  const base = moduleCount >= 8
    ? BASE.webApp.complex
    : moduleCount >= 4
      ? BASE.webApp.advanced
      : moduleCount >= 2
        ? BASE.webApp.standard
        : BASE.webApp.basic;

  total.min += base;
  total.max += base;
  if (project.software?.authentication.length) add(total, MODIFIERS.authentication);
  if (project.software?.adminComplexity) {
    add(total, MODIFIERS.adminDashboard);
    if (has([project.software.adminComplexity], ['role', 'enterprise', 'advanced'])) {
      add(total, MODIFIERS.advancedRoles);
    }
  }
  if (has(project.software?.modules, ['map', 'location'])) add(total, MODIFIERS.mapsLocation);
  if (has(project.software?.modules, ['search'])) add(total, MODIFIERS.advancedSearch);
};

const calculateAi = (project: FernaceProject, total: { min: number; max: number }) => {
  const types = project.ai?.types || [];
  const actions = project.ai?.actions || [];
  const isVoice = project.ai?.voice || has(types, ['voice', 'calling']);
  const isAdvanced = has(actions, ['workflow', 'perform', 'create', 'update']) || types.length > 1;
  const base = isVoice
    ? BASE.ai.voiceAgent
    : isAdvanced
      ? BASE.ai.advancedAgent
      : has(types, ['agent', 'support', 'sales'])
        ? BASE.ai.agent
        : BASE.ai.chatbot;

  total.min += base;
  total.max += base;
  if (isAdvanced) add(total, MODIFIERS.aiIntegration);
  if (isVoice) add(total, MODIFIERS.voiceAi);
};

const calculateAutomation = (project: FernaceProject, total: { min: number; max: number }) => {
  const workflows = project.automation?.workflows.length || 0;
  const integrations = project.automation?.integrations.length || 0;
  const base = workflows >= 6 || integrations >= 6
    ? BASE.automation.advanced
    : workflows >= 3 || integrations >= 3
      ? BASE.automation.standard
      : BASE.automation.basic;

  total.min += base;
  total.max += base;
  if (workflows) add(total, MODIFIERS.perAutomationWorkflow, workflows);
  if (integrations) add(total, MODIFIERS.perApiIntegration, integrations);
};

const calculateBranding = (project: FernaceProject, total: { min: number; max: number }) => {
  const scopeCount = project.branding?.scope.length || 0;
  const base = scopeCount >= 7
    ? BASE.branding.complete
    : scopeCount >= 3
      ? BASE.branding.identity
      : BASE.branding.starter;

  total.min += base;
  total.max += base;
};

const getServices = (project: FernaceProject): QuoteService[] => [
  { name: 'Experience & UI', included: true },
  { name: 'Frontend development', included: true },
  { name: 'Backend & database', included: Boolean(project.software || project.ecommerce) },
  { name: 'Admin system', included: Boolean(project.software?.adminComplexity || project.ecommerce) },
  { name: 'Payment integrations', included: Boolean(project.ecommerce?.payments.length) },
  { name: 'Testing & deployment', included: true },
];

const getTimeline = (total: { min: number; max: number }, complexity: QuoteComplexity) => {
  const complexityWeeks = {
    basic: [2, 4],
    standard: [4, 7],
    advanced: [6, 10],
    enterprise: [10, 16],
  } as const;
  const [minWeeks, maxWeeks] = complexityWeeks[complexity];
  const scale = Math.max(1, total.max / 150000);
  return {
    minWeeks: Math.max(minWeeks, Math.ceil(minWeeks * scale * 0.75)),
    maxWeeks: Math.max(maxWeeks, Math.ceil(maxWeeks * scale * 0.75)),
  };
};

const getTiers = (min: number, max: number, project: FernaceProject): QuoteTier[] => [
  {
    name: 'essential',
    min: Math.round(min * 0.85),
    max: Math.round(max * 0.85),
    description: 'A focused launch covering the core outcome.',
    included: ['Core experience', 'Responsive implementation', 'Launch support'],
  },
  {
    name: 'signature',
    min,
    max,
    description: 'The recommended Fernace scope for a considered, scalable result.',
    included: ['Custom experience direction', 'Complete core scope', project.engagement === 'transform' ? 'Business transformation mapping' : 'Conversion-focused refinement'],
  },
  {
    name: 'advanced',
    min: Math.round(min * 1.35),
    max: Math.round(max * 1.5),
    description: 'A deeper system with more automation and integration capacity.',
    included: ['Expanded functionality', 'Additional integrations', 'Priority refinement and handover'],
  },
];

export function calculateQuote(project: FernaceProject): BlueprintQuote {
  const total = range(0, 0);
  const types = getProjectTypes(project);

  if (has(types, ['website'])) calculateWebsite(project, total);
  if (has(types, ['ecommerce', 'commerce'])) calculateEcommerce(project, total);
  if (has(types, ['application', 'software', 'custom'])) calculateSoftware(project, total);
  if (has(types, ['ai'])) calculateAi(project, total);
  if (has(types, ['automation'])) calculateAutomation(project, total);
  if (has(types, ['brand', 'design'])) calculateBranding(project, total);

  if (total.max === 0) calculateWebsite(project, total);
  if (project.engagement === 'partner') add(total, MODIFIERS.perApiIntegration);
  if (project.engagement === 'transform') add(total, MODIFIERS.adminDashboard);

  total.min = Math.min(65000, Math.max(total.min, MINIMUM_PROJECT_VALUE));
  total.max = Math.min(65000, Math.max(total.max, total.min));

  const originalMin = Math.round(total.min);
  const originalMax = Math.round(total.max);
  const discountedMin = Math.max(25000, Math.min(65000, Math.round(originalMin * (1 - DISCOUNT_PERCENT / 100))));
  const discountedMax = Math.max(discountedMin, Math.min(65000, Math.round(originalMax * (1 - DISCOUNT_PERCENT / 100))));
  const complexity = getComplexity(project);

  return {
    min: discountedMin,
    max: discountedMax,
    originalMin,
    originalMax,
    discountPercent: DISCOUNT_PERCENT,
    complexity,
    services: getServices(project),
    timeline: getTimeline(total, complexity),
    tiers: getTiers(discountedMin, discountedMax, project),
  };
}
