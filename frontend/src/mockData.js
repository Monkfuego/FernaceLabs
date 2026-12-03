// Mock data for the premium portfolio

export const projects = [
  {
    id: 1,
    title: "Surgical & Scientific Solutions",
    category: "Business Website & E-commerce",
    description: "A business website and e-commerce experience for Surgical & Scientific Solutions, serving customers in Rajasthan, India.",
    image: "/Surgical_and_scientific_preview.png",
    tags: ["Business Website", "E-commerce", "Rajasthan, India"],
    year: 2024,
    link: "https://surgical-and-scientific-solutions-r.vercel.app/"
  },
  {
    id: 2,
    title: "Pierson LLC",
    category: "Brand Page",
    description: "A focused brand page for Pierson LLC, based in Pretoria, South Africa.",
    image: "/pierson_preview.png",
    tags: ["Brand Page", "Visual Identity", "Pretoria, South Africa"],
    year: 2024,
    link: "https://www.pierson.llc/"
  },
  {
    id: 3,
    title: "Crypto Payment Gateway",
    category: "Crypto",
    description: "Seamless cryptocurrency payment integration for online businesses with multi-chain support.",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80",
    tags: ["Blockchain", "Web3", "Payments"],
    year: 2023,
    link: "#"
  },
  {
    id: 4,
    title: "SaaS Brand Identity",
    category: "Branding",
    description: "Complete brand system for a B2B SaaS startup including logo, guidelines, and marketing materials.",
    image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=800&q=80",
    tags: ["Design", "Branding", "Identity"],
    year: 2024,
    link: "#"
  },
  {
    id: 5,
    title: "Smart Content Generator",
    category: "AI Agents",
    description: "AI-powered content creation tool that generates blog posts, social media content, and marketing copy.",
    image: "https://images.unsplash.com/photo-1676277791608-ac5881eff8fc?w=800&q=80",
    tags: ["AI/ML", "NLP", "Content"],
    year: 2024,
    link: "#"
  },
  {
    id: 6,
    title: "Digital Marketing Dashboard",
    category: "Marketing",
    description: "Unified analytics dashboard tracking campaigns across multiple platforms with AI insights.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    tags: ["Analytics", "Marketing", "Dashboard"],
    year: 2023,
    link: "#"
  }
];

export const expertisePillars = [
  {
    id: "web-flagships",
    number: "01",
    title: "Web & Digital Flagships",
    subtitle: "High-craft web architecture engineered for conversion, speed, and editorial distinction.",
    items: [
      {
        name: "E-Commerce Websites",
        tag: "Commerce",
        summary: "Headless storefronts, custom checkout flows, multi-currency payments, and inventory-synced catalogs."
      },
      {
        name: "Dedicated Brand Websites",
        tag: "Identity",
        summary: "Flagship digital homes crafted around your typography, motion language, and brand positioning."
      },
      {
        name: "Booking Websites",
        tag: "Scheduling",
        summary: "Real-time availability engines, calendar sync, automated reminders, and deposit collection."
      },
      {
        name: "Luxury Websites",
        tag: "Editorial",
        summary: "Bespoke, tactile digital experiences with refined pacing, cinema-grade media, and zero template feel."
      },
      {
        name: "Artist & Models Portfolio Pages",
        tag: "Showcase",
        summary: "Gallery-first layouts, high-resolution lookbooks, booking inquiries, and press-ready media kits."
      },
      {
        name: "Custom Made Websites",
        tag: "Full-Stack",
        summary: "From-scratch React, Next.js, and API-driven web applications built for unique business logic."
      }
    ]
  },
  {
    id: "ai-automation",
    number: "02",
    title: "AI, Voice & Automation",
    subtitle: "Production AI systems and connected workflows that eliminate manual bottlenecks.",
    items: [
      {
        name: "AI & ML Solutions",
        tag: "Intelligence",
        summary: "Custom LLM pipelines, predictive models, document intelligence, and domain-tuned AI workflows."
      },
      {
        name: "Automation",
        tag: "Workflows",
        summary: "End-to-end operational automation across sales, onboarding, reporting, and back-office ops."
      },
      {
        name: "Voice Agents",
        tag: "Voice AI",
        summary: "24/7 natural-sounding AI receptionists and outbound callers with live calendar and CRM sync."
      },
      {
        name: "Chatbots",
        tag: "Conversational",
        summary: "Knowledge-grounded support and lead-qualification assistants across web, WhatsApp, and social."
      },
      {
        name: "Multi-App Integrations",
        tag: "APIs & Sync",
        summary: "Reliable two-way bridges connecting payments, CRMs, ERPs, webhooks, and third-party SaaS."
      }
    ]
  },
  {
    id: "enterprise-fintech",
    number: "03",
    title: "Enterprise, ERP & Trading Systems",
    subtitle: "Mission-critical internal software, financial tooling, and real-time market infrastructure.",
    items: [
      {
        name: "CRM Softwares",
        tag: "Pipeline",
        summary: "Tailored customer, deal, and follow-up systems built around your exact sales cycle."
      },
      {
        name: "Billing & ERP Softwares",
        tag: "Operations",
        summary: "Invoicing, GST/tax compliance, vendor ledgers, and unified resource planning in one place."
      },
      {
        name: "Stock Management & Audit Softwares",
        tag: "Inventory",
        summary: "Barcode/SKU tracking, multi-warehouse reconciliation, shrinkage alerts, and audit trails."
      },
      {
        name: "Dedicated Trade Bots & Market Analysis",
        tag: "Quant & Markets",
        summary: "Algorithmic execution bots, live market scanners, backtesting engines, and broker API integration."
      }
    ]
  },
  {
    id: "growth-launch",
    number: "04",
    title: "Growth, Search & Brand Launch",
    subtitle: "Turn technical foundations into compounding visibility, demand, and market readiness.",
    items: [
      {
        name: "SEO / AI SEO / GEO",
        tag: "Search & AI",
        summary: "Technical SEO plus Generative Engine Optimization so your brand ranks in Google, ChatGPT, and Perplexity."
      },
      {
        name: "Ad Campaigns",
        tag: "Performance",
        summary: "Conversion-tracked Meta, Google, and B2B acquisition funnels tied directly to revenue metrics."
      },
      {
        name: "Brand Setup & Non-Tech Startup Setup",
        tag: "Zero-to-One",
        summary: "Complete launchpad for founders: domain, identity, website, ops stack, payments, and go-to-market."
      }
    ]
  }
];

export const allExpertiseTags = expertisePillars.flatMap((pillar) =>
  pillar.items.map((item) => ({
    label: item.name,
    pillar: pillar.title,
    tag: item.tag,
  }))
);

export const services = [
  {
    number: "01",
    title: "Web & Digital Flagships",
    description: "E-commerce stores, luxury & dedicated brand websites, booking engines, artist/model portfolios, and custom-built web apps.",
    features: ["E-Commerce & Booking Websites", "Luxury & Dedicated Brand Sites", "Artist & Models Portfolios", "Custom Full-Stack Web Apps"]
  },
  {
    number: "02",
    title: "AI, Voice & Automation",
    description: "Production AI/ML pipelines, 24/7 voice agents, intelligent chatbots, workflow automation, and multi-app API integrations.",
    features: ["AI & ML Solutions", "Voice Agents & Chatbots", "Workflow Automation", "Multi-App Integrations"]
  },
  {
    number: "03",
    title: "Enterprise & ERP Software",
    description: "Custom CRM platforms, billing & ERP suites, and real-time stock management and audit software built for operational clarity.",
    features: ["Custom CRM Softwares", "Billing & ERP Softwares", "Stock Management & Audit", "Role-Based Dashboards"]
  },
  {
    number: "04",
    title: "Trade Bots & Market Analysis",
    description: "Dedicated algorithmic trade bots, live market analysis software, and secure broker/exchange API integrations.",
    features: ["Dedicated Trade Bots", "Market Analysis Softwares", "Broker & Exchange APIs", "Real-Time Telemetry"]
  },
  {
    number: "05",
    title: "SEO, AI SEO, GEO & Ads",
    description: "Modern search visibility across Google and AI answer engines (GEO), paired with high-ROI performance ad campaigns.",
    features: ["Technical SEO & AI SEO", "Generative Engine Opt. (GEO)", "Performance Ad Campaigns", "Conversion Tracking"]
  },
  {
    number: "06",
    title: "Brand & Startup Setup",
    description: "End-to-end brand setup and non-tech startup launchpad — taking founders from idea to a complete, revenue-ready digital business.",
    features: ["Brand Identity & Guidelines", "Non-Tech Startup Setup", "Domain, Payments & Ops", "Launch Architecture"]
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "CEO, TechFlow Solutions",
    content: "Fernace Labs Private Ltd transformed our customer service with an AI receptionist that handles 90% of our calls. The ROI was immediate.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    role: "Founder, GrowthLab",
    content: "The e-commerce platform Fernace Labs Private Ltd built for us exceeded all expectations. Our conversion rate increased by 240% in just 3 months.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael"
  },
  {
    id: 3,
    name: "Emma Thompson",
    role: "Marketing Director, Innovate Co",
    content: "Working with Fernace Labs Private Ltd was seamless. The attention to detail and technical expertise is unmatched. Highly recommended.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma"
  }
];

export const stats = [
  { number: "50+", label: "Projects Completed" },
  { number: "30+", label: "Happy Clients" },
  { number: "5+", label: "Years Experience" },
  { number: "98%", label: "Client Satisfaction" }
];

export const blogPosts = [
  {
    id: 1,
    title: "The Future of AI in Business Automation",
    excerpt: "Exploring how artificial intelligence is reshaping customer service and operational efficiency in 2024.",
    category: "AI & ML",
    date: "2024-03-15",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80",
    author: "Fernace Labs Private Ltd"
  },
  {
    id: 2,
    title: "Building High-Performance Web Apps",
    excerpt: "Best practices for creating lightning-fast web applications that users love and search engines reward.",
    category: "Web Development",
    date: "2024-03-10",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80",
    author: "Fernace Labs Private Ltd"
  },
  {
    id: 3,
    title: "Cryptocurrency Integration Guide",
    excerpt: "A comprehensive guide to accepting crypto payments in your online business without the complexity.",
    category: "Crypto",
    date: "2024-03-05",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&q=80",
    author: "Fernace Labs Private Ltd"
  },
  {
    id: 4,
    title: "SEO Strategies That Actually Work",
    excerpt: "Data-driven SEO tactics that have proven to increase organic traffic and search rankings in 2024.",
    category: "Marketing",
    date: "2024-02-28",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
    author: "Fernace Labs Private Ltd"
  }
];

export const manifestoChapters = [
  {
    number: "01",
    title: "Architecture Before Aesthetics",
    content: "Every website, ERP, or AI system begins with clean system design. We build foundations that handle real traffic, real transactions, and real scale."
  },
  {
    number: "02",
    title: "Zero Template Compromise",
    content: "Whether it is a luxury brand flagship, a model portfolio, or a custom billing suite, every interface is crafted from first principles — never recycled AI slop."
  },
  {
    number: "03",
    title: "Practical AI & Automation",
    content: "Voice agents, chatbots, and trade bots are engineered for measurable reliability, deterministic guardrails, and seamless integration into your existing stack."
  },
  {
    number: "04",
    title: "Built For Founders & Operators",
    content: "From non-tech startup setups to multi-warehouse stock audits, we translate complex business operations into calm, intuitive software."
  }
];

export const clientLogos = [
  { name: "TechFlow", logo: "TF" },
  { name: "GrowthLab", logo: "GL" },
  { name: "Innovate Co", logo: "IC" },
  { name: "Digital Ventures", logo: "DV" },
  { name: "StartupX", logo: "SX" },
  { name: "CloudScale", logo: "CS" }
];

export const faqs = [
  {
    question: "What types of software and websites does Fernace Labs build?",
    answer: "We engineer everything from e-commerce, luxury, booking, and artist/model portfolio websites to custom CRM, billing ERP, stock audit systems, AI/ML pipelines, voice agents, chatbots, multi-app integrations, and dedicated trade bots."
  },
  {
    question: "Can you set up a brand and tech stack for a non-tech founder?",
    answer: "Yes. Our Brand & Non-Tech Startup Setup takes you from zero to launch — covering visual identity, flagship website, domain & email, payment gateways, CRM/booking workflows, and initial SEO/GEO."
  },
  {
    question: "What is AI SEO & GEO (Generative Engine Optimization)?",
    answer: "Beyond traditional Google SEO, GEO structures your site, schema, and authority signals so AI search engines like ChatGPT, Perplexity, and Google AI Overviews cite and recommend your business."
  },
  {
    question: "How do you approach custom ERP, CRM, and Stock Audit software?",
    answer: "We map your exact billing, inventory, and approval workflows first, then build role-based dashboards with real-time audit logs, barcode/SKU tracking, and automated reporting tailored to your operations."
  },
  {
    question: "Do you build custom trading bots and market analysis tools?",
    answer: "Yes. We build dedicated trade bots, live market scanners, backtesting engines, and secure broker/exchange API integrations with strict risk controls and real-time telemetry."
  },
  {
    question: "How long does a typical project take?",
    answer: "Focused brand websites and portfolios typically ship in 2–3 weeks. E-commerce, booking platforms, AI agents, and custom ERP/CRM systems range from 4–12 weeks depending on integrations and scope."
  }
];

export const pricingPlans = [
  {
    id: "web-development",
    service: "Web Development",
    priceUSD: 350,
    priceINR: 35000,
    tagline: "High-performance websites & web apps",
    description: "Custom, lightning-fast websites and web applications built with modern frameworks.",
    features: ["Responsive design", "SEO optimized", "Up to 5 pages", "Contact forms", "1 month support"],
    popular: false,
  },
  {
    id: "online-presence",
    service: "Online Presence Setup",
    priceUSD: 250,
    priceINR: 25000,
    tagline: "Get your business online, fast",
    description: "Complete digital setup — website, social profiles, and basic SEO to launch your business online.",
    features: ["Landing page", "Social media setup", "Google Business profile", "Basic SEO", "Analytics setup"],
    popular: false,
  },
  {
    id: "branding",
    service: "Branding",
    priceUSD: 300,
    priceINR: 30000,
    tagline: "A brand identity that stands out",
    description: "Complete visual identity systems that capture your essence and resonate with your audience.",
    features: ["Logo design", "Color & typography", "Brand guidelines", "Social media kit", "Business cards"],
    popular: false,
  },
  {
    id: "digital-marketing",
    service: "Digital Marketing",
    priceUSD: 250,
    priceINR: 25000,
    tagline: "Data-driven growth campaigns",
    description: "Strategic marketing campaigns that increase visibility and drive meaningful engagement.",
    features: ["SEO strategy", "Content plan", "Social campaigns", "Monthly reporting", "Ad management"],
    popular: false,
  },
  {
    id: "ai-agents",
    service: "AI Agents",
    priceUSD: 450,
    priceINR: 45000,
    tagline: "Intelligent automation for your business",
    description: "Custom AI agents & chatbots that automate tasks, handle inquiries, and scale your operations.",
    features: ["Custom AI chatbot", "Knowledge base training", "Website integration", "Multi-channel support", "Analytics dashboard"],
    popular: true,
  },
  {
    id: "crypto-integration",
    service: "Crypto Integration",
    priceUSD: 550,
    priceINR: 55000,
    tagline: "Accept crypto payments seamlessly",
    description: "Blockchain solutions and cryptocurrency payment systems for modern digital businesses.",
    features: ["Payment gateway", "Multi-chain support", "Wallet integration", "Smart contracts", "Security audit"],
    popular: false,
  },
  {
    id: "voice-agents",
    service: "Voice Agents",
    priceUSD: 650,
    priceINR: 65000,
    tagline: "AI voice receptionists that never sleep",
    description: "Intelligent voice AI that handles calls 24/7, schedules appointments, and routes inquiries.",
    features: ["24/7 call handling", "Natural voice AI", "Appointment scheduling", "Call routing", "CRM integration"],
    popular: false,
  },
];

export const demoItems = [
  {
    id: "ai-receptionist",
    type: "AI Receptionist",
    title: "AI Voice Receptionist",
    description: "Listen to a live sample of our AI receptionist handling a real customer call — booking an appointment and answering questions naturally.",
    category: "Voice AI",
    status: "live",
    mediaType: "audio",
    placeholder: "Audio sample coming soon",
  },
  {
    id: "chatbot-demo",
    type: "AI Chatbot",
    title: "Customer Support Chatbot",
    description: "An interactive AI chatbot trained on business knowledge, handling FAQs and lead qualification.",
    category: "AI Agents",
    status: "live",
    mediaType: "embed",
    placeholder: "Interactive chatbot demo coming soon",
  },
  {
    id: "ecommerce-site",
    type: "Website",
    title: "E-commerce Growth Suite",
    description: "A full e-commerce platform we built with AI-powered recommendations and automated marketing.",
    category: "Web Development",
    status: "live",
    mediaType: "link",
    link: "#",
    placeholder: "Live site link coming soon",
  },
  {
    id: "saas-dashboard",
    type: "Website",
    title: "SaaS Analytics Dashboard",
    description: "A real-time analytics dashboard tracking campaigns across multiple platforms.",
    category: "Web Development",
    status: "live",
    mediaType: "link",
    link: "#",
    placeholder: "Live site link coming soon",
  },
  {
    id: "brand-showcase",
    type: "Branding",
    title: "Brand Identity Showcase",
    description: "A complete brand system built for a B2B SaaS startup, from logo to marketing materials.",
    category: "Branding",
    status: "live",
    mediaType: "gallery",
    placeholder: "Brand gallery coming soon",
  },
  {
    id: "crypto-gateway",
    type: "Website",
    title: "Crypto Payment Gateway",
    description: "A seamless multi-chain cryptocurrency payment integration for online businesses.",
    category: "Crypto",
    status: "live",
    mediaType: "link",
    link: "#",
    placeholder: "Live demo link coming soon",
  },
];
