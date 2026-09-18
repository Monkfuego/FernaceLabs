// The CRA runtime consumes the JavaScript build-compatible module. This typed
// entry point keeps the Blueprint question contract available to tooling.
export {
  OPENING_QUESTIONS,
  BRANCH_QUESTIONS,
  CLOSING_QUESTIONS,
  getBranchQuestions,
  questionLabel,
} from './questionTree.js';
