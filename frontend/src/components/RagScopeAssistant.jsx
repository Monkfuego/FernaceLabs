import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Loader2, CheckCircle2, MessageCircle } from 'lucide-react';
import { queryPricingRag } from '../utils/pricingRag';

const PLAIN_EXAMPLES = [
  'I run a store and want to sell online with WhatsApp updates',
  'I need an appointment booking website with a 24/7 AI phone receptionist',
  'I am a non-tech founder starting from scratch and need brand + website',
  'I need stock & warehouse audit software with barcode scanning',
];

const RagScopeAssistant = ({ market = 'IN', onApplyPrefill, compact = false }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  const runSearch = async (text) => {
    const q = (text ?? query).trim();
    if (!q) return;
    setLoading(true);
    const res = await queryPricingRag(q, market);
    setResult(res);
    setLoading(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runSearch(query);
  };

  const handleUseScope = () => {
    if (!result || result.needsClarification) return;
    if (onApplyPrefill) {
      onApplyPrefill(result.prefill);
    } else {
      navigate('/contact', { state: { ragPrefill: result.prefill } });
    }
  };

  return (
    <div
      className={`rag-assistant ${compact ? 'compact' : ''}`}
      role="region"
      aria-label="Project Scope and Pricing Assistant"
    >
      <div className="rag-header">
        <h3 className="rag-heading">
          Not sure about tech terms? <span className="noir-serif-accent">Describe your goal in plain English.</span>
        </h3>
        <p className="rag-sub">
          Tell us what your business needs in your own words. We’ll suggest the right setup with an
          honest {market === 'IN' ? 'INR (₹)' : 'Global (USD)'} range—and fill your inquiry for you.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="rag-form">
        <label htmlFor="rag-query-input" className="sr-only">
          Describe what you want to build in plain English
        </label>
        <input
          id="rag-query-input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. I have a clinic and need online booking plus an AI call receptionist..."
          className="rag-input"
        />
        <button type="submit" disabled={loading || !query.trim()} className="rag-submit-btn">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Get Recommendation</span>}
        </button>
      </form>

      <div className="rag-examples" aria-label="Example business goals">
        {PLAIN_EXAMPLES.map((ex) => (
          <button
            key={ex}
            type="button"
            className="rag-example-chip"
            onClick={() => {
              setQuery(ex);
              runSearch(ex);
            }}
          >
            {ex}
          </button>
        ))}
      </div>

      <div aria-live="polite">
        {result && result.needsClarification && (
          <div className="rag-clarify-box">
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <p>{result.reply}</p>
          </div>
        )}

        {result && !result.needsClarification && (
          <div className="rag-result">
            <div className="rag-result-top">
              <div>
                <span className="rag-result-label">
                  Estimated {market === 'IN' ? 'India (INR)' : 'Global (USD)'} Investment
                </span>
                <div className="rag-result-range">{result.formattedRange}</div>
                <span className="rag-result-time">Typical timeline: {result.timeline}</span>
              </div>

              <button type="button" onClick={handleUseScope} className="gl-halo-btn">
                <span>{onApplyPrefill ? 'Auto-Fill Form Below' : 'Auto-Fill Project Brief'}</span>
                <span className="gl-halo-circle">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>

            <div className="rag-matches">
              {result.matches.map((m) => (
                <div key={m.slug} className="rag-match-item">
                  <div className="rag-match-head">
                    <CheckCircle2 className="w-4 h-4 rag-match-icon" aria-hidden="true" />
                    <strong className="rag-match-title">{m.title}</strong>
                    <span className="rag-match-price">
                      {market === 'IN' ? m.inrRange : m.usdRange}
                    </span>
                  </div>
                  <p className="rag-match-plain">{m.plainEnglish}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RagScopeAssistant;
