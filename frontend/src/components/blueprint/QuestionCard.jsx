import React from 'react';
import { ArrowRight, Check } from 'lucide-react';

const QuestionCard = ({ question, value, onChange, onNext, onBack, isFirst, progress }) => {
  const isMulti = question.type === 'multi';
  const isText = ['text', 'email', 'tel', 'number'].includes(question.type);
  const values = Array.isArray(value) ? value : value ? [value] : [];
  const toggle = (next) => {
    if (!isMulti) return onChange(next);
    onChange(values.includes(next) ? values.filter((item) => item !== next) : [...values.filter((item) => item !== 'not-sure'), next]);
  };
  const normalizedValue = typeof value === 'string' ? value.trim() : '';
  const isValidEmail = question.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedValue);
  const isValidPhone = question.type !== 'tel' || /^[+()\d\s-]{7,}$/.test(normalizedValue);
  const canContinue = isText
    ? (question.optional && !normalizedValue) || (Boolean(normalizedValue) && isValidEmail && isValidPhone) || (question.allowNotSure && values.includes('not-sure'))
    : values.length > 0;

  return (
    <section className="blueprint-question" aria-label={`Question ${progress}`}>
      <div className="blueprint-question-meta"><span>0{progress}</span><span>{isMulti ? 'Select all that apply' : 'Choose one'}</span></div>
      <h2>{question.title}</h2>
      {question.description && <p>{question.description}</p>}
      {isText ? (
        <div className="blueprint-input-wrap">
          <input
            type={question.type === 'number' ? 'number' : question.type}
            value={value && !values.includes('not-sure') ? value : ''}
            placeholder={question.placeholder}
            onChange={(event) => onChange(event.target.value)}
            autoFocus
          />
          {question.allowNotSure && (
            <button type="button" className={`not-sure-choice ${values.includes('not-sure') ? 'selected' : ''}`} onClick={() => toggle('not-sure')} aria-pressed={values.includes('not-sure')}>
              <span className="not-sure-mark">{values.includes('not-sure') ? '✓' : '?'}</span> I’m not sure — help me decide
            </button>
          )}
        </div>
      ) : (
        <div className="blueprint-options">
          {question.options.map((item) => {
            const checked = values.includes(item.value);
            return (
              <button key={item.value} type="button" className={`blueprint-option ${checked ? 'selected' : ''}`} onClick={() => toggle(item.value)} aria-pressed={checked}>
                <span>{item.label}</span>{checked && <Check size={17} />}
              </button>
            );
          })}
        </div>
      )}
      <div className="blueprint-question-actions">
        {!isFirst && <button type="button" className="blueprint-back" onClick={onBack}>Back</button>}
        <button type="button" className="blueprint-next" disabled={!canContinue} onClick={onNext}>Continue <ArrowRight size={17} /></button>
      </div>
    </section>
  );
};

export default QuestionCard;
