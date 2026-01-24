'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useGameStore } from '@/lib/gameStore';
import { PlayerColor } from '@/lib/types';
import StartScreen from '@/components/StartScreen';
import GameCanvas from '@/components/GameCanvas';
import HUD from '@/components/HUD';
import GameOver from '@/components/GameOver';
import TransitionScreen from '@/components/TransitionScreen';
import QuizModal from '@/components/QuizModal';
import CluePanel from '@/components/CluePanel';
import EjectionAnimation from '@/components/EjectionAnimation';
import VictoryAnimation from '@/components/VictoryAnimation';
import { rooms } from '@/data/rooms';

export default function Home() {
  const [gameStarted, setGameStarted] = useState(false);
  const [mounted, setMounted] = useState(false);

  const {
    currentRoomIndex,
    isGameOver,
    isTransitioning,
    isEjecting,
    isCelebrating,
    gameMode,
    players,
    completeEjection,
    completeCelebration,
    resetGame,
  } = useGameStore();

  // Handle hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  // Get the main player for ejection animation
  const mainPlayer = players.find(p => !p.isAI);

  const handleStartGame = (
    player1Name: string,
    player1Color: PlayerColor,
    player2Name: string,
    player2Color: PlayerColor
  ) => {
    useGameStore.setState({
      players: [
        {
          id: '1',
          name: player1Name,
          color: player1Color,
          position: { x: 15, y: 70 },
          isAlive: true,
          isMoving: false,
          direction: 'right',
          score: 0,
          isAI: false,
        },
        {
          id: '2',
          name: player2Name,
          color: player2Color,
          position: { x: 25, y: 70 },
          isAlive: true,
          isMoving: false,
          direction: 'right',
          score: 0,
          isAI: true,
        },
      ],
    });
    setGameStarted(true);
  };

  const handleEjectionComplete = useCallback(() => {
    completeEjection();
  }, [completeEjection]);

  const handleVictoryComplete = useCallback(() => {
    completeCelebration();
  }, [completeCelebration]);

  const handlePlayAgain = useCallback(() => {
    resetGame();
    setGameStarted(false);
  }, [resetGame]);

  // Allow skipping ejection/victory animation with any key
  useEffect(() => {
    if (!isEjecting && !isCelebrating) return;

    const handleKeyPress = () => {
      if (isEjecting) {
        handleEjectionComplete();
      } else if (isCelebrating) {
        handleVictoryComplete();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isEjecting, isCelebrating, handleEjectionComplete, handleVictoryComplete]);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin text-6xl mb-4">🚀</div>
          <p className="text-white/60">Loading Escape Among Us...</p>
        </div>
      </div>
    );
  }

  if (!gameStarted) {
    return <StartScreen onStart={handleStartGame} />;
  }

  const currentRoom = rooms[currentRoomIndex];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* HUD */}
        <HUD />

        {/* Main game canvas */}
        <GameCanvas />

        {/* Clue panel */}
        <CluePanel room={currentRoom} />

        {/* Room description */}
        <div className="mt-4 text-center">
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            {currentRoom.description}
          </p>
        </div>

        {/* Quick tips */}
        <div className="mt-6 flex justify-center gap-3 flex-wrap">
          <div className="bg-slate-800/50 px-3 py-1.5 rounded-full text-xs text-slate-400">
            🎮 WASD to move
          </div>
          <div className="bg-slate-800/50 px-3 py-1.5 rounded-full text-xs text-slate-400">
            ⌨️ E/Space to interact
          </div>
          <div className="bg-slate-800/50 px-3 py-1.5 rounded-full text-xs text-slate-400">
            🔍 Find all items to unlock exit
          </div>
          <div className="bg-slate-800/50 px-3 py-1.5 rounded-full text-xs text-slate-400">
            💀 3 strikes = EJECTED!
          </div>
        </div>
      </div>

      {/* Quiz modal */}
      {gameMode === 'quiz' && <QuizModal />}

      {/* Victory dance animation - plays BEFORE game over */}
      {isCelebrating && (
        <VictoryAnimation
          players={players}
          onComplete={handleVictoryComplete}
        />
      )}

      {/* Ejection animation - plays BEFORE game over */}
      {isEjecting && mainPlayer && (
        <EjectionAnimation
          player={mainPlayer}
          onComplete={handleEjectionComplete}
        />
      )}

      {/* Transition screen */}
      {isTransitioning && <TransitionScreen />}

      {/* Game over screen - shows AFTER animations */}
      {isGameOver && !isEjecting && !isCelebrating && <GameOver />}
    </main>
  );
}
