const option = (label, value = label) => ({ label, value });

export const OPENING_QUESTIONS = [
  {
    key: 'businessType',
    title: 'What kind of business are you building for?',
    description: 'This helps us frame the right level of detail.',
    type: 'single',
    options: [
      option('Startup', 'startup'),
      option('Growing business', 'growing-business'),
      option('Established company', 'established'),
      option('Personal brand / creator', 'personal-brand'),
    ],
  },
  {
    key: 'industry',
    title: 'Which space are you in?',
    description: 'A rough category is perfect.',
    type: 'text',
    allowNotSure: true,
    placeholder: 'e.g. healthcare, fintech, education',
  },
  {
    key: 'audience',
    title: 'Who should this experience serve?',
    description: 'Pick everything that feels relevant.',
    type: 'multi',
    options: [
      option('Consumers', 'consumers'),
      option('Businesses', 'businesses'),
      option('Internal teams', 'internal-teams'),
      option('Creators / communities', 'creators'),
    ],
  },
  {
    key: 'stage',
    title: 'Where are you in the journey?',
    type: 'single',
    options: [
      option('Exploring an idea', 'idea'),
      option('Ready to launch', 'launch'),
      option('Improving something live', 'improvement'),
      option('Scaling a proven product', 'scaling'),
    ],
  },
  {
    key: 'engagement',
    title: 'How would you like Fernace to show up?',
    description: 'You can always adjust this after our first conversation.',
    type: 'single',
    options: [
      option('Build the thing', 'build'),
      option('Partner with our team', 'partner'),
      option('Transform the whole experience', 'transform'),
    ],
  },
  {
    key: 'projectTypes',
    title: 'What are we shaping together?',
    description: 'Select one or more starting points.',
    type: 'multi',
    options: [
      option('Website', 'website'),
      option('E-commerce', 'ecommerce'),
      option('Software / web app', 'software'),
      option('AI experience', 'ai'),
      option('Automation', 'automation'),
      option('Branding', 'branding'),
    ],
  },
  {
    key: 'goals',
    title: 'What would make this a win?',
    type: 'multi',
    options: [
      option('Look more credible', 'credibility'),
      option('Convert more visitors', 'conversion'),
      option('Save the team time', 'efficiency'),
      option('Unlock a new revenue stream', 'revenue'),
      option('Make a complex idea feel simple', 'clarity'),
    ],
  },
  {
    key: 'designLevel',
    title: 'How should it feel?',
    type: 'single',
    options: [
      option('Clean and considered', 'clean'),
      option('Signature and memorable', 'signature'),
      option('Immersive and expressive', 'immersive'),
    ],
  },
];

export const BRANCH_QUESTIONS = {
  website: [
    {
      key: 'website.pages',
      title: 'How much content should the website hold?',
      type: 'single',
      options: [option('One focused landing page', '1'), option('2–7 pages', '5'), option('8–15 pages', '12'), option('16+ pages', '20')],
    },
    {
      key: 'website.features',
      title: 'What should the website support?',
      type: 'multi',
      options: [option('CMS editing', 'cms'), option('SEO foundations', 'seo'), option('Motion and animation', 'animations'), option('Not sure yet', 'not-sure')],
    },
  ],
  ecommerce: [
    {
      key: 'ecommerce.products',
      title: 'How large is the catalogue?',
      type: 'single',
      options: [option('Up to 20 products', '20'), option('20–100 products', '100'), option('100–500 products', '500'), option('500+ products', '1000')],
    },
    {
      key: 'ecommerce.features',
      title: 'Which commerce pieces matter?',
      type: 'multi',
      options: [option('Product variants', 'variants'), option('Payments', 'payments'), option('Subscriptions', 'subscriptions'), option('Shipping', 'shipping'), option('Inventory', 'inventory')],
    },
  ],
  software: [
    {
      key: 'software.users',
      title: 'Who will use the software?',
      type: 'multi',
      options: [option('Customers', 'customers'), option('Operators', 'operators'), option('Admins', 'admins'), option('Partners', 'partners')],
    },
    {
      key: 'software.modules',
      title: 'Which modules are in the first release?',
      type: 'multi',
      options: [option('Dashboard', 'dashboard'), option('Accounts and profiles', 'profiles'), option('Search', 'search'), option('Payments', 'payments'), option('Maps / locations', 'maps'), option('Reporting', 'reporting')],
    },
    {
      key: 'software.authentication',
      title: 'How should access work?',
      type: 'multi',
      options: [option('Email login', 'email'), option('Social login', 'social'), option('Team roles', 'roles'), option('Single sign-on', 'sso')],
    },
    {
      key: 'software.adminComplexity',
      title: 'What kind of control room will you need?',
      type: 'single',
      options: [option('A simple admin view', 'simple'), option('Role-based operations', 'roles'), option('Advanced / enterprise admin', 'enterprise')],
    },
  ],
  ai: [
    {
      key: 'ai.types',
      title: 'What kind of AI experience do you imagine?',
      type: 'multi',
      options: [option('Support chatbot', 'chatbot'), option('AI agent', 'agent'), option('Content generation', 'content'), option('Voice / calling', 'voice')],
    },
    {
      key: 'ai.actions',
      title: 'How much should it be able to do?',
      type: 'multi',
      options: [option('Answer questions', 'answer'), option('Perform workflows', 'workflow'), option('Create or update records', 'create-update'), option('Not sure yet', 'not-sure')],
    },
    {
      key: 'ai.voice',
      title: 'Should voice be part of the experience?',
      type: 'single',
      options: [option('Yes', 'yes'), option('No', 'no')],
    },
  ],
  automation: [
    {
      key: 'automation.workflows',
      title: 'What should run without manual effort?',
      type: 'multi',
      options: [option('Lead routing', 'lead-routing'), option('Follow-ups', 'follow-ups'), option('Operations', 'operations'), option('Reporting', 'reporting'), option('Not sure yet', 'not-sure')],
    },
    {
      key: 'automation.integrations',
      title: 'What tools should connect?',
      type: 'multi',
      options: [option('CRM', 'crm'), option('Email / messaging', 'messaging'), option('Payments', 'payments'), option('Spreadsheets', 'spreadsheets'), option('Internal tools', 'internal-tools')],
    },
  ],
  branding: [
    {
      key: 'branding.scope',
      title: 'What needs to be defined?',
      type: 'multi',
      options: [option('Logo direction', 'logo'), option('Visual identity', 'identity'), option('Voice and messaging', 'voice'), option('Brand guidelines', 'guidelines'), option('Launch assets', 'launch-assets')],
    },
    {
      key: 'branding.existingAssets',
      title: 'What do you already have?',
      type: 'single',
      options: [option('Starting from zero', 'none'), option('Some rough assets', 'rough'), option('A working identity to evolve', 'existing')],
    },
  ],
};

export const CLOSING_QUESTIONS = [
  {
    key: 'investment',
    title: 'What range feels comfortable for this phase?',
    description: 'This only helps us recommend a sensible starting scope.',
    type: 'single',
    options: [option('₹25k–₹75k', '25-75'), option('₹75k–₹2L', '75-200'), option('₹2L–₹5L', '200-500'), option('₹5L+', '500-plus')],
  },
  {
    key: 'contact.name',
    title: 'What should we call you?',
    type: 'text',
    placeholder: 'Your name',
  },
  {
    key: 'contact.email',
    title: 'Where can we send the next step?',
    type: 'email',
    placeholder: 'you@company.com',
  },
  {
    key: 'contact.phone',
    title: 'A phone number for a quick hello?',
    description: 'Optional — you can leave this blank.',
    type: 'tel',
    optional: true,
    placeholder: '+91 00000 00000',
  },
];

export const getBranchQuestions = (types = []) =>
  types.flatMap((type) => BRANCH_QUESTIONS[type] || []);

export const questionLabel = (key) => key.split('.').pop().replace(/([A-Z])/g, ' $1');
