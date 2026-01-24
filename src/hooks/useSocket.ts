'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import { GameSession, MultiplayerPlayer, ChatMessage, FaceOff, FaceOffQuestion, FaceOffChallenge } from '@/lib/multiplayerTypes';
import { PlayerColor } from '@/lib/types';

interface RoomCompetitionLostData {
  winnerId: string;
  winnerName: string;
  message: string;
}

interface PlayerEjectedData {
  playerId: string;
  playerName: string;
  reason: 'wrong_answers' | 'room_competition' | 'faceoff_lost' | 'faceoff_backfire';
  winnerId?: string;
  winnerName?: string;
  message: string;
}

interface FaceOffSelectData {
  faceOff: FaceOff;
  availableQuestions: FaceOffQuestion[];
  targetName: string;
}

interface FaceOffQuestionData {
  question: { id: string; question: string; category: string };
  questionNumber: number;
  totalQuestions: number;
  correctSoFar: number;
}

interface FaceOffAnswerResultData {
  correct: boolean;
  correctAnswer: boolean;
  correctSoFar: number;
  questionNumber: number;
}

interface FaceOffCompletedData {
  faceOff: FaceOff;
  ejectedId: string;
  ejectedName: string;
  survivorId: string;
  survivorName: string;
  reason: string;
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
  
  // Face-off state
  faceOffSelectData: FaceOffSelectData | null;
  faceOffChallenge: FaceOffChallenge | null;
  faceOffActive: FaceOff | null;
  faceOffQuestion: FaceOffQuestionData | null;
  faceOffAnswerResult: FaceOffAnswerResultData | null;
  faceOffCompleted: FaceOffCompletedData | null;
  
  // Actions
  createGame: (playerName: string, playerColor: string) => void;
  joinGame: (gameCode: string, playerName: string, playerColor: string) => void;
  startSinglePlayer: (playerName: string, playerColor: string) => void;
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
  
  // Face-off actions
  initiateFaceOff: (targetPlayerId: string, roomTheme: string) => void;
  selectFaceOffQuestions: (questionIds: string[]) => void;
  answerFaceOff: (answer: boolean) => void;
  clearFaceOffState: () => void;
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

  // Face-off state
  const [faceOffSelectData, setFaceOffSelectData] = useState<FaceOffSelectData | null>(null);
  const [faceOffChallenge, setFaceOffChallenge] = useState<FaceOffChallenge | null>(null);
  const [faceOffActive, setFaceOffActive] = useState<FaceOff | null>(null);
  const [faceOffQuestion, setFaceOffQuestion] = useState<FaceOffQuestionData | null>(null);
  const [faceOffAnswerResult, setFaceOffAnswerResult] = useState<FaceOffAnswerResultData | null>(null);
  const [faceOffCompleted, setFaceOffCompleted] = useState<FaceOffCompletedData | null>(null);

  useEffect(() => {
    // Connect to socket server - uses current host automatically
    // Works for both local development and cloud deployments
    const socketUrl = typeof window !== 'undefined' ? window.location.origin : '';
    
    const socket = io(socketUrl, {
      path: '/socket.io',
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
      timeout: 20000,
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('Socket connected:', socket.id, 'to', socketUrl);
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
      setChatMessages(prev => [...prev.slice(-49), message]);
    });

    // Face-off events
    socket.on('faceoff-select-questions', (data: FaceOffSelectData) => {
      console.log('Face-off: Select questions', data);
      setFaceOffSelectData(data);
    });

    socket.on('faceoff-challenge-received', ({ challenge, message }) => {
      console.log('Face-off challenge received:', challenge, message);
      setFaceOffChallenge(challenge);
    });

    socket.on('faceoff-started', ({ faceOff }) => {
      console.log('Face-off started:', faceOff);
      setFaceOffActive(faceOff);
      setFaceOffSelectData(null);
      setFaceOffChallenge(null);
    });

    socket.on('faceoff-question', (data: FaceOffQuestionData) => {
      console.log('Face-off question:', data);
      setFaceOffQuestion(data);
      setFaceOffAnswerResult(null);
    });

    socket.on('faceoff-answer-result', (data: FaceOffAnswerResultData) => {
      console.log('Face-off answer result:', data);
      setFaceOffAnswerResult(data);
    });

    socket.on('faceoff-completed', (data: FaceOffCompletedData) => {
      console.log('Face-off completed:', data);
      setFaceOffCompleted(data);
      setFaceOffActive(null);
      setFaceOffQuestion(null);
    });

    socket.on('faceoff-cancelled', ({ reason }) => {
      console.log('Face-off cancelled:', reason);
      setFaceOffSelectData(null);
      setFaceOffChallenge(null);
      setFaceOffActive(null);
      setFaceOffQuestion(null);
      setFaceOffAnswerResult(null);
    });

    socket.on('faceoff-initiated', ({ challengerName, challengedName }) => {
      console.log(`Face-off initiated: ${challengerName} vs ${challengedName}`);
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

  const startSinglePlayer = useCallback((playerName: string, playerColor: string) => {
    if (socketRef.current) {
      socketRef.current.emit('start-single-player', { playerName, playerColor });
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
    clearFaceOffState();
  }, []);

  const clearCompetitionLost = useCallback(() => {
    setCompetitionLost(null);
  }, []);

  const clearEjection = useCallback(() => {
    setLastEjection(null);
  }, []);

  // Face-off actions
  const initiateFaceOff = useCallback((targetPlayerId: string, roomTheme: string) => {
    if (socketRef.current && gameCodeRef.current) {
      socketRef.current.emit('faceoff-challenge', { 
        gameCode: gameCodeRef.current, 
        targetPlayerId, 
        roomTheme 
      });
    }
  }, []);

  const selectFaceOffQuestions = useCallback((questionIds: string[]) => {
    if (socketRef.current && gameCodeRef.current) {
      socketRef.current.emit('faceoff-select-questions', { 
        gameCode: gameCodeRef.current, 
        questionIds 
      });
    }
  }, []);

  const answerFaceOff = useCallback((answer: boolean) => {
    if (socketRef.current && gameCodeRef.current) {
      socketRef.current.emit('faceoff-answer', { 
        gameCode: gameCodeRef.current, 
        answer 
      });
    }
  }, []);

  const clearFaceOffState = useCallback(() => {
    setFaceOffSelectData(null);
    setFaceOffChallenge(null);
    setFaceOffActive(null);
    setFaceOffQuestion(null);
    setFaceOffAnswerResult(null);
    setFaceOffCompleted(null);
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
    faceOffSelectData,
    faceOffChallenge,
    faceOffActive,
    faceOffQuestion,
    faceOffAnswerResult,
    faceOffCompleted,
    createGame,
    joinGame,
    startSinglePlayer,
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
    initiateFaceOff,
    selectFaceOffQuestions,
    answerFaceOff,
    clearFaceOffState,
  };
}
