// Game Types and Interfaces

export type RoomTheme = 
  | 'seven-wonders'
  | 'world-cup'
  | 'space-travel'
  | 'maths-logic'
  | 'science-physics'
  | 'space-exploration'
  | 'human-body'
  | 'music-instruments'
  | 'sports-champions'
  | 'animal-kingdom'
  | 'ancient-egypt'
  | 'fairy-tales'
  | 'food-nutrition'
  | 'weather-climate'
  | 'inventions'
  | 'math-puzzles'
  | 'art-gallery'
  | 'geography'
  | 'movies-cinema'
  | 'technology';

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  hint: string;
  voiceScript?: string;
}

export interface InteractiveItem {
  id: string;
  name: string;
  icon: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  questionId: string; // Links to a question
  isCompleted: boolean;
  description: string;
  glowColor: string;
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
  items: InteractiveItem[];
  exitDoor: { x: number; y: number }; // Door position to next room
}

export interface Player {
  id: string;
  name: string;
  color: PlayerColor;
  position: { x: number; y: number };
  isAlive: boolean;
  isMoving: boolean;
  direction: 'left' | 'right' | 'up' | 'down';
  score: number;
  isAI?: boolean;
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
  isGameOver: boolean;
  isVictory: boolean;
  isEjecting: boolean;
  isCelebrating: boolean; // New: for victory dance animation
  players: Player[];
  currentPlayerId: string;
  completedItems: Set<string>;
  activeItem: InteractiveItem | null;
  activeQuestion: Question | null;
  showingHint: boolean;
  isTransitioning: boolean;
  canExitRoom: boolean;
  gameMode: 'exploration' | 'quiz';
}

export interface GameActions {
  movePlayer: (playerId: string, dx: number, dy: number) => void;
  interactWithItem: (item: InteractiveItem) => void;
  answerQuestion: (answerIndex: number) => void;
  closeQuiz: () => void;
  nextRoom: () => void;
  resetGame: () => void;
  toggleHint: () => void;
  setTransitioning: (value: boolean) => void;
  updateAIPlayer: () => void;
  completeEjection: () => void;
  completeCelebration: () => void; // New: called after victory animation
}

export interface KeysPressed {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
}
