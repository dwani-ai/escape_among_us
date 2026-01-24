import { PlayerColor } from './types';

export interface MultiplayerPlayer {
  id: string;
  socketId: string;
  name: string;
  color: PlayerColor;
  position: { x: number; y: number };
  direction?: 'left' | 'right' | 'up' | 'down';
  currentRoomIndex: number;
  roomOrder: number[]; // Randomized order of rooms for this player
  score: number;
  wrongAnswers: number;
  isAlive: boolean;
  completedItems: string[];
  isReady: boolean;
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
}

export interface ChatMessage {
  playerId: string;
  playerName: string;
  playerColor: PlayerColor;
  message: string;
  timestamp: number;
}

export interface SocketEvents {
  // Client -> Server
  'create-game': { playerName: string; playerColor: PlayerColor };
  'join-game': { gameCode: string; playerName: string; playerColor: PlayerColor };
  'player-ready': { gameCode: string };
  'start-game': { gameCode: string };
  'player-move': { gameCode: string; position: { x: number; y: number }; direction: string };
  'item-completed': { gameCode: string; itemId: string; score: number };
  'wrong-answer': { gameCode: string; wrongAnswers: number };
  'room-completed': { gameCode: string; nextRoomIndex: number };
  'get-session': { gameCode: string };
  'chat-message': { gameCode: string; message: string };

  // Server -> Client
  'game-created': { gameCode: string; session: GameSession; playerId: string };
  'game-joined': { gameCode: string; session: GameSession; playerId: string };
  'join-error': { message: string };
  'player-joined': { player: MultiplayerPlayer; session: GameSession };
  'player-left': { playerId: string; playerName: string; session: GameSession };
  'session-updated': { session: GameSession };
  'game-started': { session: GameSession };
  'player-moved': { playerId: string; position: { x: number; y: number }; direction: string };
  'player-ejected': { playerId: string; playerName: string };
  'player-finished': { playerId: string; playerName: string; score: number };
  'error': { message: string };
}
