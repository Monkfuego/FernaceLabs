import React, { useEffect, useMemo, useState } from 'react';
import { CLOSING_QUESTIONS, getBranchQuestions, OPENING_QUESTIONS } from '../../lib/blueprint/questionTree';
import QuestionCard from './QuestionCard';

const setPath = (object, path, value) => {
  const keys = path.split('.');
  const next = { ...object };
  let cursor = next;
  keys.slice(0, -1).forEach((key) => { cursor[key] = { ...(cursor[key] || {}) }; cursor = cursor[key]; });
  cursor[keys[keys.length - 1]] = value;
  return next;
};

const QuestionEngine = ({ onComplete, initialAnswers = {}, initialStep = 0, onProgress, onPulse }) => {
  const [answers, setAnswers] = useState(initialAnswers);
  const [step, setStep] = useState(initialStep);
  const questions = useMemo(() => [
    ...OPENING_QUESTIONS,
    ...getBranchQuestions(answers.projectTypes),
    ...CLOSING_QUESTIONS,
  ], [answers.projectTypes]);
  const question = questions[step];
  const value = question?.key.split('.').reduce((current, key) => current?.[key], answers);

  useEffect(() => {
    if (step >= questions.length) setStep(Math.max(0, questions.length - 1));
  }, [questions.length, step]);

  const saveAndContinue = () => {
    if (step === questions.length - 1) {
      onComplete(answers);
      return;
    }
    onPulse?.('answer-pulse');
    window.setTimeout(() => onPulse?.('next-pulse'), 360);
    setStep((current) => current + 1);
  };

  useEffect(() => {
    onProgress?.(answers, step);
  }, [answers, onProgress, step]);

  if (!question) return null;
  return (
    <div className="blueprint-engine">
      <div className="blueprint-progress"><span style={{ width: `${((step + 1) / questions.length) * 100}%` }} /></div>
      <QuestionCard
        question={question}
        value={value}
        progress={step + 1}
        isFirst={step === 0}
        onChange={(next) => setAnswers((current) => setPath(current, question.key, next))}
        onNext={saveAndContinue}
        onBack={() => setStep((current) => Math.max(0, current - 1))}
      />
    </div>
  );
};

export default QuestionEngine;
