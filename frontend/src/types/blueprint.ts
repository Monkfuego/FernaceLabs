export type Engagement = 'build' | 'partner' | 'transform';
export type DesignLevel = 'clean' | 'signature' | 'immersive';
export type QuoteComplexity = 'basic' | 'standard' | 'advanced' | 'enterprise';

export interface FernaceProject {
  business: {
    type: string;
    industry: string;
    audience: string[];
    geography: string;
    stage: string;
  };
  engagement: Engagement;
  project: {
    types: string[];
    goals: string[];
    designLevel: DesignLevel;
  };
  website?: {
    pages: number;
    cms: boolean;
    seo: boolean;
    animations: boolean;
  };
  ecommerce?: {
    products: string;
    variants: boolean;
    payments: string[];
    subscriptions: boolean;
    shipping: string[];
    inventory: string;
  };
  software?: {
    users: string[];
    authentication: string[];
    modules: string[];
    adminComplexity: string;
  };
  ai?: {
    types: string[];
    actions: string[];
    voice: boolean;
  };
  automation?: {
    workflows: string[];
    integrations: string[];
  };
  branding?: {
    scope: string[];
    existingAssets: string;
  };
  contact?: {
    name: string;
    email: string;
    phone?: string;
  };
}

export interface QuoteService {
  name: string;
  included: boolean;
}

export interface QuoteTimeline {
  minWeeks: number;
  maxWeeks: number;
}

export interface QuoteTier {
  name: 'essential' | 'signature' | 'advanced';
  min: number;
  max: number;
  description: string;
  included: string[];
}

export interface BlueprintQuote {
  min: number;
  max: number;
  originalMin: number;
  originalMax: number;
  discountPercent: number;
  complexity: QuoteComplexity;
  services: QuoteService[];
  timeline: QuoteTimeline;
  tiers: QuoteTier[];
}
