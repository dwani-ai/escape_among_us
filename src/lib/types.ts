// Game Types and Interfaces

export type RoomTheme = 
  | 'seven-wonders'
  | 'world-cup'
  | 'space-travel'
  | 'maths-logic'
  | 'science-physics';

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  hint: string;
  voiceScript?: string; // For Eleven Labs
}

export interface Room {
  id: string;
  name: string;
  theme: RoomTheme;
  description: string;
  backgroundGradient: string;
  accentColor: string;
  icon: string;
  questions: Question[];
  clues: string[];
}

export interface Player {
  id: string;
  name: string;
  color: PlayerColor;
  position: { x: number; y: number };
  isAlive: boolean;
}

export type PlayerColor = 
  | 'red' 
  | 'blue' 
  | 'green' 
  | 'pink' 
  | 'orange' 
  | 'yellow' 
  | 'cyan' 
  | 'purple'
  | 'lime'
  | 'white';

export interface GameState {
  currentRoomIndex: number;
  wrongAnswers: number;
  maxWrongAnswers: number;
  currentQuestionIndex: number;
  isGameOver: boolean;
  isVictory: boolean;
  score: number;
  player: Player;
  answeredQuestions: Set<string>;
  showingHint: boolean;
  isTransitioning: boolean;
}

export interface GameActions {
  answerQuestion: (answerIndex: number) => void;
  nextQuestion: () => void;
  nextRoom: () => void;
  resetGame: () => void;
  toggleHint: () => void;
  setTransitioning: (value: boolean) => void;
  movePlayer: (x: number, y: number) => void;
}
