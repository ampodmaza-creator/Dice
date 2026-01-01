export interface MathProblem {
  question: string;
  answer: string;
  topic: string;
}

export type DiceValue = 1 | 2 | 3 | 4 | 5 | 6;

export enum ViewState {
  IDLE = 'IDLE',
  ROLLING = 'ROLLING',
  RESULT = 'RESULT'
}