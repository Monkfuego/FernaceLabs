import React from 'react';

const ProjectPill = ({ answers }) => {
  const types = answers.projectTypes || [];
  const label = types.length ? types.map((type) => type === 'software' ? 'Software' : type[0].toUpperCase() + type.slice(1)).join(' + ') : 'Your project';
  return (
    <aside className="blueprint-project-pill">
      <span className="pill-dot" />
      <div><small>Building</small><strong>{label}</strong></div>
      <span className="pill-count">{Object.keys(answers).length}</span>
    </aside>
  );
};

export default ProjectPill;
