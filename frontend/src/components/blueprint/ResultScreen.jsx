import React from 'react';
import { ArrowUpRight, Check, Clock3, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import TierCard from './TierCard';

const money = (value) => `₹${Math.round(value).toLocaleString('en-IN')}`;
const range = (min, max) => min === max ? money(min) : `${money(min)} – ${money(max)}`;

const ResultScreen = ({ quote, answers, insight, onRestart }) => {
  const services = quote.services.filter((service) => service.included);
  const types = (answers.projectTypes || []).map((type) => type[0].toUpperCase() + type.slice(1)).join(' + ');
  return (
    <div className="blueprint-result">
      <div className="result-heading-row"><div className="result-kicker">Your Fernace Blueprint</div><button type="button" className="result-reassess" onClick={onRestart}>Reassess</button></div>
      <h1>A clearer route from <span>idea to impact.</span></h1>
      <p className="result-lede">{insight?.summary || `A ${quote.complexity} ${types || 'digital'} build, shaped around the outcome you described.`}</p>
      <section className="result-quote-card">
        <div><span className="result-label">Estimated investment</span><div className="result-range"><del>{range(quote.originalMin, quote.originalMax)}</del><strong>{range(quote.min, quote.max)}</strong></div><small>Blueprint rate includes a {quote.discountPercent}% first-phase adjustment.</small></div>
        <div className="result-timeline"><Clock3 size={18} /><span><b>{quote.timeline.minWeeks}–{quote.timeline.maxWeeks} weeks</b><small>to first meaningful launch</small></span></div>
      </section>
      <div className="result-columns">
        <section className="result-panel"><span className="result-label">What we understood</span><h2>{types || 'A new digital experience'}</h2><ul>{(answers.goals || ['A considered, useful outcome']).filter((item) => item !== 'not-sure').slice(0, 4).map((item) => <li key={item}><Check size={16} /> {item.replace(/-/g, ' ')}</li>)}</ul></section>
        <section className="result-panel"><span className="result-label">The first layer of work</span><ul className="service-list">{services.map((service) => <li key={service.name}><Check size={16} /> {service.name}</li>)}</ul></section>
      </div>
      {insight?.recommended_focus?.length > 0 && <div className="result-focus"><b>Fernace sees an opportunity in</b>{insight.recommended_focus.map((item) => <span key={item}>{item}</span>)}</div>}
      <div className="blueprint-tier-heading"><span className="result-label">Three sensible starting points</span><h2>Choose your pace.</h2></div>
      <div className="blueprint-tier-grid">{quote.tiers.map((tier) => <TierCard key={tier.name} tier={tier} featured={tier.name === 'signature'} onSelect={() => window.location.assign('/contact')} />)}</div>
      <div className="result-actions"><Link className="blueprint-next" to="/contact">Talk through this blueprint <ArrowUpRight size={17} /></Link><a className="result-secondary-action" href={`mailto:hello@fernacelabs.com?subject=My Fernace Blueprint${answers.contact?.name ? ` — ${answers.contact.name}` : ''}`}><Mail size={16} /> Email the summary</a></div>
    </div>
  );
};

export default ResultScreen;
