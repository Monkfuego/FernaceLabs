import React from 'react';

const ThinkingOrb = () => (
  <div className="blueprint-thinking" role="status" aria-live="polite">
    <span className="thinking-orb" aria-hidden="true">
      <span className="thinking-ring" />
      <span className="thinking-dots">{Array.from({ length: 25 }, (_, index) => <i key={index} />)}</span>
    </span>
    <span>Taking a considered look at your answers…</span>
  </div>
);

export default ThinkingOrb;
