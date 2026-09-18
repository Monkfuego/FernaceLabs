export const geminiBlueprintSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['summary', 'recommended_focus', 'next_step'],
  properties: {
    summary: { type: 'string' },
    recommended_focus: { type: 'array', items: { type: 'string' }, maxItems: 4 },
    next_step: { type: 'string' },
  },
};

export const isGeminiBlueprint = (value) =>
  Boolean(
    value &&
    typeof value.summary === 'string' &&
    Array.isArray(value.recommended_focus) &&
    value.recommended_focus.every((item) => typeof item === 'string') &&
    typeof value.next_step === 'string',
  );
