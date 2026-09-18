import React from 'react';
import { Check, Sparkles } from 'lucide-react';

const money = (value) => `₹${Math.round(value).toLocaleString('en-IN')}`;

const TierCard = ({ tier, featured, onSelect }) => (
  <article className={`blueprint-tier ${featured ? 'featured' : ''}`}>
    {featured && <div className="tier-badge"><Sparkles size={14} /> Recommended</div>}
    <h3>{tier.name}</h3>
    <div className="tier-price">{money(tier.min)} <span>– {money(tier.max)}</span></div>
    <p>{tier.description}</p>
    <ul>{tier.included.map((item) => <li key={item}><Check size={15} /> {item}</li>)}</ul>
    <button type="button" className={featured ? 'blueprint-next' : 'blueprint-tier-button'} onClick={onSelect}>Choose this direction</button>
  </article>
);

export default TierCard;
