// Game difficulty and settings configuration

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface DifficultySettings {
  name: string;
  description: string;
  emoji: string;
  ageRange: string;
  timerSeconds: number; // 0 = no timer
  maxLives: number;
  hintPenalty: number; // points lost for using hint
  basePoints: number;
  showCorrectAnswer: boolean; // show correct answer on wrong
  encouragingMessages: boolean;
  comboEnabled: boolean;
}

export const difficultyPresets: Record<Difficulty, DifficultySettings> = {
  easy: {
    name: 'Easy',
    description: 'Perfect for younger explorers! No time pressure, extra lives, and helpful hints.',
    emoji: '🌟',
    ageRange: '5-7 years',
    timerSeconds: 0, // No timer
    maxLives: 5,
    hintPenalty: 0, // Free hints
    basePoints: 50,
    showCorrectAnswer: true,
    encouragingMessages: true,
    comboEnabled: false,
  },
  medium: {
    name: 'Medium',
    description: 'A balanced challenge with fair timing and standard rules.',
    emoji: '⭐',
    ageRange: '8-10 years',
    timerSeconds: 30,
    maxLives: 3,
    hintPenalty: 25,
    basePoints: 100,
    showCorrectAnswer: true,
    encouragingMessages: true,
    comboEnabled: true,
  },
  hard: {
    name: 'Hard',
    description: 'For experienced players who want a real challenge!',
    emoji: '🔥',
    ageRange: '11+ years',
    timerSeconds: 15,
    maxLives: 3,
    hintPenalty: 50,
    basePoints: 150,
    showCorrectAnswer: false,
    encouragingMessages: false,
    comboEnabled: true,
  },
};

// Practice mode settings (overrides difficulty)
export const practiceSettings: Partial<DifficultySettings> = {
  timerSeconds: 0,
  maxLives: 999, // Effectively infinite
  hintPenalty: 0,
  showCorrectAnswer: true,
  encouragingMessages: true,
};

// Room categories for parental controls (all 20 rooms)
export const roomCategories = [
  { id: 'seven-wonders', name: 'Seven Wonders', emoji: '🏛️' },
  { id: 'world-cup', name: 'World Cup Football', emoji: '⚽' },
  { id: 'space-travel', name: 'Space Travel', emoji: '🌙' },
  { id: 'maths-logic', name: 'Maths & Logic', emoji: '🧮' },
  { id: 'science-physics', name: 'Science & Physics', emoji: '🔬' },
  { id: 'space-exploration', name: 'Space Exploration', emoji: '🚀' },
  { id: 'human-body', name: 'Human Body', emoji: '🫀' },
  { id: 'music-instruments', name: 'Music Studio', emoji: '🎵' },
  { id: 'sports-champions', name: 'Sports Hall of Fame', emoji: '🏆' },
  { id: 'animal-kingdom', name: 'Animal Kingdom', emoji: '🦁' },
  { id: 'ancient-egypt', name: 'Ancient Egypt', emoji: '🏺' },
  { id: 'fairy-tales', name: 'Fairy Tales', emoji: '🏰' },
  { id: 'food-nutrition', name: 'Chef\'s Kitchen', emoji: '🍳' },
  { id: 'weather-climate', name: 'Weather Station', emoji: '🌤️' },
  { id: 'inventions', name: 'Inventor\'s Workshop', emoji: '💡' },
  { id: 'math-puzzles', name: 'Math Laboratory', emoji: '🔢' },
  { id: 'art-gallery', name: 'Art Gallery', emoji: '🎨' },
  { id: 'geography', name: 'World Explorer', emoji: '🗺️' },
  { id: 'movies-cinema', name: 'Movie Theater', emoji: '🎬' },
  { id: 'technology', name: 'Tech Lab', emoji: '📱' },
];

// Parental control settings
export interface ParentalSettings {
  sessionTimeLimitMinutes: number; // 0 = no limit
  enabledCategories: string[]; // which room themes are enabled
  practiceOnly: boolean; // force practice mode
  maxDifficulty: Difficulty; // highest difficulty allowed
}

export const defaultParentalSettings: ParentalSettings = {
  sessionTimeLimitMinutes: 0,
  enabledCategories: roomCategories.map(c => c.id), // All rooms enabled by default
  practiceOnly: false,
  maxDifficulty: 'hard',
};

// Progress tracking
export interface PlayerProgress {
  playerId: string;
  totalGamesPlayed: number;
  totalQuestionsAnswered: number;
  totalCorrectAnswers: number;
  totalScore: number;
  roomsCompleted: number;
  escapeCount: number;
  lastPlayed: number; // timestamp
  streakDays: number;
  achievements: string[];
  difficultyStats: Record<Difficulty, {
    gamesPlayed: number;
    bestScore: number;
    roomsCompleted: number;
  }>;
}

export const defaultProgress: PlayerProgress = {
  playerId: '',
  totalGamesPlayed: 0,
  totalQuestionsAnswered: 0,
  totalCorrectAnswers: 0,
  totalScore: 0,
  roomsCompleted: 0,
  escapeCount: 0,
  lastPlayed: 0,
  streakDays: 0,
  achievements: [],
  difficultyStats: {
    easy: { gamesPlayed: 0, bestScore: 0, roomsCompleted: 0 },
    medium: { gamesPlayed: 0, bestScore: 0, roomsCompleted: 0 },
    hard: { gamesPlayed: 0, bestScore: 0, roomsCompleted: 0 },
  },
};

// Encouraging messages for kids
export const encouragingMessages = {
  correct: [
    "Amazing job! 🌟",
    "You're so smart! 🧠",
    "Fantastic! Keep going! 🚀",
    "Wow, you got it! ⭐",
    "Super duper! 🎉",
    "You're a star! ✨",
    "Brilliant thinking! 💡",
  ],
  wrong: [
    "Good try! Let's learn from this! 📚",
    "Almost there! You'll get the next one! 💪",
    "That's okay! Mistakes help us learn! 🌱",
    "Keep trying, you're doing great! 🌈",
    "No worries! Every explorer makes mistakes! 🗺️",
  ],
  hint: [
    "Here's a helpful clue! 🔍",
    "Let me help you out! 🤝",
    "Check out this hint! 💡",
  ],
  roomComplete: [
    "You escaped the room! Amazing! 🎊",
    "Room cleared! You're unstoppable! 🏆",
    "Fantastic exploring! On to the next! 🚪",
  ],
  gameComplete: [
    "YOU DID IT! You're a true escape artist! 🎉🏆🎉",
    "INCREDIBLE! You escaped everything! 🌟⭐🌟",
    "CHAMPION EXPLORER! Nothing can stop you! 👑",
  ],
};

// LocalStorage keys
const PARENTAL_SETTINGS_KEY = 'escape_among_us_parental';
const PROGRESS_KEY = 'escape_among_us_progress';
const SESSION_START_KEY = 'escape_among_us_session_start';

// Save/Load parental settings
export function saveParentalSettings(settings: ParentalSettings): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(PARENTAL_SETTINGS_KEY, JSON.stringify(settings));
  }
}

export function loadParentalSettings(): ParentalSettings {
  if (typeof window === 'undefined') return defaultParentalSettings;
  const saved = localStorage.getItem(PARENTAL_SETTINGS_KEY);
  if (!saved) return defaultParentalSettings;
  try {
    return { ...defaultParentalSettings, ...JSON.parse(saved) };
  } catch {
    return defaultParentalSettings;
  }
}

// Save/Load progress
export function saveProgress(playerId: string, progress: Partial<PlayerProgress>): void {
  if (typeof window === 'undefined') return;
  const allProgress = loadAllProgress();
  allProgress[playerId] = { ...defaultProgress, ...allProgress[playerId], ...progress, playerId };
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(allProgress));
}

export function loadProgress(playerId: string): PlayerProgress {
  if (typeof window === 'undefined') return { ...defaultProgress, playerId };
  const allProgress = loadAllProgress();
  return allProgress[playerId] || { ...defaultProgress, playerId };
}

export function loadAllProgress(): Record<string, PlayerProgress> {
  if (typeof window === 'undefined') return {};
  const saved = localStorage.getItem(PROGRESS_KEY);
  if (!saved) return {};
  try {
    return JSON.parse(saved);
  } catch {
    return {};
  }
}

// Session time tracking
export function startSession(): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(SESSION_START_KEY, Date.now().toString());
  }
}

export function getSessionDuration(): number {
  if (typeof window === 'undefined') return 0;
  const start = localStorage.getItem(SESSION_START_KEY);
  if (!start) return 0;
  return Math.floor((Date.now() - parseInt(start)) / 1000 / 60); // minutes
}

export function isSessionExpired(limitMinutes: number): boolean {
  if (limitMinutes <= 0) return false;
  return getSessionDuration() >= limitMinutes;
}

// Get random encouraging message
export function getEncouragingMessage(type: keyof typeof encouragingMessages): string {
  const messages = encouragingMessages[type];
  return messages[Math.floor(Math.random() * messages.length)];
}
