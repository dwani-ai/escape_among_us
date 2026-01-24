'use client';

import React, { useState, useEffect } from 'react';
import { useGameStore } from '@/lib/gameStore';
import { rooms } from '@/data/rooms';
import { PlayerColor } from '@/lib/types';
import StartScreen from '@/components/StartScreen';
import Room from '@/components/Room';
import Quiz from '@/components/Quiz';
import HUD from '@/components/HUD';
import GameOver from '@/components/GameOver';
import TransitionScreen from '@/components/TransitionScreen';
import CluePanel from '@/components/CluePanel';
import VoiceButton from '@/components/VoiceButton';

export default function Home() {
  const [gameStarted, setGameStarted] = useState(false);
  const [mounted, setMounted] = useState(false);

  const {
    currentRoomIndex,
    currentQuestionIndex,
    isGameOver,
    isTransitioning,
    player,
  } = useGameStore();

  // Handle hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleStartGame = (playerName: string, color: PlayerColor) => {
    useGameStore.setState({
      player: {
        ...player,
        name: playerName,
        color: color,
        isAlive: true,
      },
    });
    setGameStarted(true);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="animate-spin text-4xl">🚀</div>
      </div>
    );
  }

  if (!gameStarted) {
    return <StartScreen onStart={handleStartGame} />;
  }

  const currentRoom = rooms[currentRoomIndex];
  const currentQuestion = currentRoom?.questions[currentQuestionIndex];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* HUD */}
        <HUD />

        {/* Main game area */}
        <Room room={currentRoom}>
          {currentQuestion && (
            <div className="flex flex-col items-center gap-4">
              {/* Voice button for question */}
              {currentQuestion.voiceScript && (
                <VoiceButton text={currentQuestion.voiceScript} />
              )}
              
              {/* Quiz component */}
              <Quiz
                question={currentQuestion}
                questionNumber={currentQuestionIndex + 1}
                totalQuestions={currentRoom.questions.length}
              />
            </div>
          )}
        </Room>

        {/* Clue panel */}
        <CluePanel room={currentRoom} />

        {/* Room description */}
        <div className="mt-6 text-center">
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            {currentRoom.description}
          </p>
        </div>

        {/* Quick tips */}
        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <div className="bg-slate-800/50 px-4 py-2 rounded-full text-xs text-slate-400">
            💡 Use hints if stuck
          </div>
          <div className="bg-slate-800/50 px-4 py-2 rounded-full text-xs text-slate-400">
            🔍 Check clues on the left
          </div>
          <div className="bg-slate-800/50 px-4 py-2 rounded-full text-xs text-slate-400">
            🔊 Click voice for audio hints
          </div>
        </div>
      </div>

      {/* Transition screen */}
      {isTransitioning && <TransitionScreen />}

      {/* Game over screen */}
      {isGameOver && <GameOver />}
    </main>
  );
}
