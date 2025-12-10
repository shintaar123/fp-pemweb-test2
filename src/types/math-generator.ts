export interface Question {
  question: string;
  answer: number;
  options?: number[];
}

export interface GameConfig {
  questions: Question[];
  operation: string;
  difficulty: string;
  theme: string; // Added theme
}

export type GameTemplate = 
  | 'quiz'
  | 'matchup'
  | 'truefalse'
  | 'findmatch'
  | 'whackamole'
  | 'gameshow'
  | 'balloonpop'
  | 'mazechase'
  | 'rankorder'
  | 'airplane';