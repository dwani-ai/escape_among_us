import { PlayerColor } from './types';

export interface MultiplayerPlayer {
  id: string;
  socketId: string;
  name: string;
  color: PlayerColor;
  position: { x: number; y: number };
  currentRoomIndex: number;
  roomOrder: number[]; // Randomized order of rooms for this player
  score: number;
  wrongAnswers: number;
  isAlive: boolean;
  completedItems: string[];
  isReady: boolean;
  direction?: 'left' | 'right';
}

export interface GameSession {
  code: string;
  hostId: string;
  players: MultiplayerPlayer[];
  status: 'waiting' | 'playing' | 'finished';
  createdAt: number;
  startedAt?: number;
  maxPlayers: number;
  minPlayers: number;
  activeFaceOff?: FaceOff | null;
}

export interface ChatMessage {
  playerId: string;
  playerName: string;
  playerColor: PlayerColor;
  message: string;
  timestamp: number;
}

// Face-off duel types
export interface FaceOffQuestion {
  id: string;
  question: string;
  answer: boolean;
  category: string;
}

export interface FaceOff {
  id: string;
  challengerId: string;
  challengerName: string;
  challengedId: string;
  challengedName: string;
  questions: FaceOffQuestion[]; // The 3 selected questions
  currentQuestionIndex: number;
  correctAnswers: number;
  status: 'selecting' | 'answering' | 'completed';
  result?: 'challenger_ejected' | 'challenged_ejected';
  startedAt: number;
}

export interface FaceOffChallenge {
  challengerId: string;
  challengerName: string;
  challengerColor: PlayerColor;
}

// Socket event types
export interface ServerToClientEvents {
  'game-created': (data: { gameCode: string; session: GameSession; playerId: string }) => void;
  'game-joined': (data: { gameCode: string; session: GameSession; playerId: string }) => void;
  'join-error': (data: { message: string }) => void;
  'player-joined': (data: { player: MultiplayerPlayer; session: GameSession }) => void;
  'player-left': (data: { playerId: string; playerName: string; session: GameSession }) => void;
  'session-updated': (data: { session: GameSession }) => void;
  'game-started': (data: { session: GameSession }) => void;
  'player-moved': (data: { playerId: string; position: { x: number; y: number }; direction: string }) => void;
  'player-ejected': (data: { playerId: string; playerName: string; reason: string; message: string }) => void;
  'room-competition-lost': (data: { winnerId: string; winnerName: string; message: string }) => void;
  'player-finished': (data: { playerId: string; playerName: string; score: number }) => void;
  'game-finished': (data: { session: GameSession; winners: { id: string; name: string; score: number }[] }) => void;
  'chat-message': (data: ChatMessage) => void;
  'error': (data: { message: string }) => void;
  
  // Face-off events
  'faceoff-challenge-received': (data: { challenge: FaceOffChallenge; availableQuestions: FaceOffQuestion[] }) => void;
  'faceoff-started': (data: { faceOff: FaceOff }) => void;
  'faceoff-question': (data: { question: FaceOffQuestion; questionNumber: number; correctSoFar: number }) => void;
  'faceoff-answer-result': (data: { correct: boolean; correctAnswer: boolean; correctSoFar: number; questionNumber: number }) => void;
  'faceoff-completed': (data: { faceOff: FaceOff; ejectedId: string; ejectedName: string; survivorId: string; survivorName: string }) => void;
  'faceoff-cancelled': (data: { reason: string }) => void;
}

export interface ClientToServerEvents {
  'create-game': (data: { playerName: string; playerColor: string }) => void;
  'join-game': (data: { gameCode: string; playerName: string; playerColor: string }) => void;
  'player-ready': (data: { gameCode: string }) => void;
  'start-game': (data: { gameCode: string }) => void;
  'player-move': (data: { gameCode: string; position: { x: number; y: number }; direction: string }) => void;
  'item-completed': (data: { gameCode: string; itemId: string; score: number }) => void;
  'wrong-answer': (data: { gameCode: string; wrongAnswers: number }) => void;
  'room-completed': (data: { gameCode: string; nextRoomIndex: number }) => void;
  'chat-message': (data: { gameCode: string; message: string }) => void;
  
  // Face-off events
  'faceoff-challenge': (data: { gameCode: string; targetPlayerId: string; roomTheme: string }) => void;
  'faceoff-select-questions': (data: { gameCode: string; questionIds: string[] }) => void;
  'faceoff-answer': (data: { gameCode: string; answer: boolean }) => void;
  'faceoff-decline': (data: { gameCode: string }) => void;
}
