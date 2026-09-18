import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { calculateQuote } from '../lib/blueprint/pricing';
import { requestBlueprintInsight } from '../utils/api';
import QuestionEngine from '../components/blueprint/QuestionEngine';
import ProjectPill from '../components/blueprint/ProjectPill';
import ResultScreen from '../components/blueprint/ResultScreen';

const toProject = (answers) => {
  const websiteFeatures = answers.website?.features || [];
  const ecommerceFeatures = answers.ecommerce?.features || [];
  return {
    business: { type: answers.businessType || 'not-sure', industry: answers.industry || 'not-sure', audience: answers.audience || [], geography: 'not-sure', stage: answers.stage || 'not-sure' },
    engagement: answers.engagement || 'build',
    project: { types: answers.projectTypes || ['website'], goals: answers.goals || [], designLevel: answers.designLevel || 'clean' },
    website: { pages: Number(answers.website?.pages || 1), cms: websiteFeatures.includes('cms'), seo: websiteFeatures.includes('seo'), animations: websiteFeatures.includes('animations') },
    ecommerce: { products: answers.ecommerce?.products || '20', variants: ecommerceFeatures.includes('variants'), payments: ecommerceFeatures.includes('payments') ? ['payments'] : [], subscriptions: ecommerceFeatures.includes('subscriptions'), shipping: ecommerceFeatures.includes('shipping') ? ['shipping'] : [], inventory: ecommerceFeatures.includes('inventory') ? 'inventory' : 'not-sure' },
    software: { users: answers.software?.users || [], authentication: answers.software?.authentication || [], modules: answers.software?.modules || [], adminComplexity: answers.software?.adminComplexity || '' },
    ai: { types: answers.ai?.types || [], actions: answers.ai?.actions || [], voice: answers.ai?.voice === 'yes' || (answers.ai?.types || []).includes('voice') },
    automation: { workflows: answers.automation?.workflows || [], integrations: answers.automation?.integrations || [] },
    branding: { scope: answers.branding?.scope || [], existingAssets: answers.branding?.existingAssets || 'not-sure' },
    contact: answers.contact || {},
  };
};

const STORAGE_KEY = 'fernace-blueprint-session';

const readSession = () => {
  try {
    return JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || 'null');
  } catch (error) {
    return null;
  }
};

const Blueprint = ({ embedded = false }) => {
  const saved = useMemo(() => readSession(), []);
  const [started, setStarted] = useState(Boolean(saved?.started));
  const [answers, setAnswers] = useState(saved?.answers || {});
  const [quote, setQuote] = useState(saved?.quote || null);
  const [insight, setInsight] = useState(saved?.insight || null);
  const [step, setStep] = useState(saved?.step || 0);
  const [haloPulse, setHaloPulse] = useState('');
  const project = useMemo(() => toProject(answers), [answers]);

  useEffect(() => {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ started, answers, quote, insight, step }));
  }, [answers, insight, quote, started, step]);

  const finish = async (nextAnswers) => {
    const nextProject = toProject(nextAnswers);
    setAnswers(nextAnswers);
    setQuote(calculateQuote(nextProject));
    const { contact, ...safeProject } = nextProject;
    try { setInsight(await requestBlueprintInsight(safeProject)); } catch (error) { setInsight(null); }
  };

  const restart = () => { setStarted(false); setAnswers({}); setQuote(null); setInsight(null); setStep(0); };
  const reassess = () => { setStarted(true); setAnswers({}); setQuote(null); setInsight(null); setStep(0); };
  const shellClass = embedded ? 'blueprint-page blueprint-embedded' : 'blueprint-page';
  return (
    <div className={shellClass}>
      <div className={`blueprint-halo ${haloPulse}`} aria-hidden="true">
        <div className="blueprint-halo-dots">{Array.from({ length: 180 }, (_, index) => {
          const angle = (index * 137.5) % 360;
          const radius = 142 + (index % 6) * 24 + Math.sin(index * 1.7) * 7;
          const size = 2.2 + (index % 5) * 0.65;
          return <i key={index} style={{ '--angle': `${angle}deg`, '--radius': `${radius}px`, '--dot-size': `${size}px`, '--delay': `${(index % 17) * -0.16}s` }} />;
        })}</div>
      </div>
      {!embedded && <div className="blueprint-topbar"><Link to="/" className="blueprint-wordmark">FERNACE <span>/ BLUEPRINT</span></Link><span>Private project scoping · 5 min</span></div>}
      {!started ? (
        <main className="blueprint-intro">
          <div className="intro-eyebrow">Fernace Blueprint</div>
          <h1>Answer a few questions to get an <em>estimated quote.</em></h1>
          <p>Tell us what you’re building, who it’s for, and what it should unlock. We’ll turn your answers into a useful direction and a transparent first range.</p>
          <button type="button" className="blueprint-next intro-button" onClick={() => setStarted(true)}>{saved?.started ? 'Continue your blueprint' : 'Start your blueprint'} <span>→</span></button>
          <div className="intro-notes"><span>No sales pitch</span><span>Built around your answers</span><span>Range, not a guess</span></div>
        </main>
      ) : quote ? (
        <main className="blueprint-main"><ResultScreen quote={quote} answers={answers} insight={insight} onRestart={restart} /></main>
      ) : (
        <main className="blueprint-main"><ProjectPill answers={answers} /><QuestionEngine initialAnswers={answers} initialStep={step} onPulse={(mode) => { setHaloPulse(mode); window.setTimeout(() => setHaloPulse(''), 900); }} onProgress={(nextAnswers, nextStep) => { setAnswers(nextAnswers); setStep(nextStep); }} onComplete={finish} /></main>
      )}
      {started && quote && <div className="blueprint-project-debug" aria-hidden="true">{project.business.type}</div>}
    </div>
  );
};

export default Blueprint;
