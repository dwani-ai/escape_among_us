'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import { GameSession, MultiplayerPlayer, ChatMessage } from '@/lib/multiplayerTypes';

interface RoomCompetitionLostData {
  winnerId: string;
  winnerName: string;
  message: string;
}

interface PlayerEjectedData {
  playerId: string;
  playerName: string;
  reason: 'wrong_answers' | 'room_competition';
  winnerId?: string;
  winnerName?: string;
  message: string;
}

interface UseSocketReturn {
  socket: Socket | null;
  isConnected: boolean;
  gameSession: GameSession | null;
  playerId: string | null;
  error: string | null;
  chatMessages: ChatMessage[];
  competitionLost: RoomCompetitionLostData | null;
  lastEjection: PlayerEjectedData | null;
  
  // Actions
  createGame: (playerName: string, playerColor: string) => void;
  joinGame: (gameCode: string, playerName: string, playerColor: string) => void;
  toggleReady: () => void;
  startGame: () => void;
  sendMovement: (position: { x: number; y: number }, direction: string) => void;
  sendItemCompleted: (itemId: string, score: number) => void;
  sendWrongAnswer: (wrongAnswers: number) => void;
  sendRoomCompleted: (nextRoomIndex: number) => void;
  sendChatMessage: (message: string) => void;
  leaveGame: () => void;
  clearCompetitionLost: () => void;
  clearEjection: () => void;
}

export function useSocket(): UseSocketReturn {
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [gameSession, setGameSession] = useState<GameSession | null>(null);
  const [playerId, setPlayerId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [competitionLost, setCompetitionLost] = useState<RoomCompetitionLostData | null>(null);
  const [lastEjection, setLastEjection] = useState<PlayerEjectedData | null>(null);
  const gameCodeRef = useRef<string | null>(null);

  useEffect(() => {
    // Connect to socket server
    const socket = io({
      path: '/socket.io',
      transports: ['websocket', 'polling'],
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('Socket connected:', socket.id);
      setIsConnected(true);
      setError(null);
    });

    socket.on('disconnect', () => {
      console.log('Socket disconnected');
      setIsConnected(false);
    });

    socket.on('connect_error', (err) => {
      console.error('Connection error:', err);
      setError('Failed to connect to server');
    });

    // Game events
    socket.on('game-created', ({ gameCode, session, playerId: pid }) => {
      setGameSession(session);
      setPlayerId(pid);
      gameCodeRef.current = gameCode;
      setError(null);
    });

    socket.on('game-joined', ({ gameCode, session, playerId: pid }) => {
      setGameSession(session);
      setPlayerId(pid);
      gameCodeRef.current = gameCode;
      setError(null);
    });

    socket.on('join-error', ({ message }) => {
      setError(message);
    });

    socket.on('player-joined', ({ session }) => {
      setGameSession(session);
    });

    socket.on('player-left', ({ session }) => {
      setGameSession(session);
    });

    socket.on('session-updated', ({ session }) => {
      setGameSession(session);
    });

    socket.on('game-started', ({ session }) => {
      setGameSession(session);
    });

    // Competition events
    socket.on('room-competition-lost', (data: RoomCompetitionLostData) => {
      console.log('Competition lost:', data);
      setCompetitionLost(data);
    });

    socket.on('player-ejected', (data: PlayerEjectedData) => {
      console.log('Player ejected:', data);
      setLastEjection(data);
    });

    socket.on('player-finished', ({ playerId: finishedId, playerName, score }) => {
      console.log(`${playerName} finished with score ${score}!`);
    });

    socket.on('game-finished', ({ session, winners }) => {
      console.log('Game finished! Winners:', winners);
      setGameSession(session);
    });

    socket.on('chat-message', (message: ChatMessage) => {
      setChatMessages(prev => [...prev.slice(-49), message]); // Keep last 50 messages
    });

    socket.on('error', ({ message }) => {
      setError(message);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const createGame = useCallback((playerName: string, playerColor: string) => {
    if (socketRef.current) {
      setError(null);
      socketRef.current.emit('create-game', { playerName, playerColor });
    }
  }, []);

  const joinGame = useCallback((gameCode: string, playerName: string, playerColor: string) => {
    if (socketRef.current) {
      setError(null);
      socketRef.current.emit('join-game', { gameCode: gameCode.toUpperCase(), playerName, playerColor });
    }
  }, []);

  const toggleReady = useCallback(() => {
    if (socketRef.current && gameCodeRef.current) {
      socketRef.current.emit('player-ready', { gameCode: gameCodeRef.current });
    }
  }, []);

  const startGame = useCallback(() => {
    if (socketRef.current && gameCodeRef.current) {
      socketRef.current.emit('start-game', { gameCode: gameCodeRef.current });
    }
  }, []);

  const sendMovement = useCallback((position: { x: number; y: number }, direction: string) => {
    if (socketRef.current && gameCodeRef.current) {
      socketRef.current.emit('player-move', { gameCode: gameCodeRef.current, position, direction });
    }
  }, []);

  const sendItemCompleted = useCallback((itemId: string, score: number) => {
    if (socketRef.current && gameCodeRef.current) {
      socketRef.current.emit('item-completed', { gameCode: gameCodeRef.current, itemId, score });
    }
  }, []);

  const sendWrongAnswer = useCallback((wrongAnswers: number) => {
    if (socketRef.current && gameCodeRef.current) {
      socketRef.current.emit('wrong-answer', { gameCode: gameCodeRef.current, wrongAnswers });
    }
  }, []);

  const sendRoomCompleted = useCallback((nextRoomIndex: number) => {
    if (socketRef.current && gameCodeRef.current) {
      socketRef.current.emit('room-completed', { gameCode: gameCodeRef.current, nextRoomIndex });
    }
  }, []);

  const sendChatMessage = useCallback((message: string) => {
    if (socketRef.current && gameCodeRef.current) {
      socketRef.current.emit('chat-message', { gameCode: gameCodeRef.current, message });
    }
  }, []);

  const leaveGame = useCallback(() => {
    setGameSession(null);
    setPlayerId(null);
    gameCodeRef.current = null;
    setChatMessages([]);
    setError(null);
    setCompetitionLost(null);
    setLastEjection(null);
  }, []);

  const clearCompetitionLost = useCallback(() => {
    setCompetitionLost(null);
  }, []);

  const clearEjection = useCallback(() => {
    setLastEjection(null);
  }, []);

  return {
    socket: socketRef.current,
    isConnected,
    gameSession,
    playerId,
    error,
    chatMessages,
    competitionLost,
    lastEjection,
    createGame,
    joinGame,
    toggleReady,
    startGame,
    sendMovement,
    sendItemCompleted,
    sendWrongAnswer,
    sendRoomCompleted,
    sendChatMessage,
    leaveGame,
    clearCompetitionLost,
    clearEjection,
  };
}
