'use client';

import React from 'react';
import { useGameStore } from '@/lib/gameStore';
import AmongUsCharacter from './AmongUsCharacter';

export const GameOver: React.FC = () => {
  const { isVictory, players, resetGame, currentRoomIndex } = useGameStore();
  const mainPlayer = players.find(p => !p.isAI);
  const totalScore = players.reduce((sum, p) => sum + p.score, 0);

  if (!mainPlayer) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="relative">
        {/* Stars/confetti for victory */}
        {isVictory && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(30)].map((_, i) => (
              <div
                key={i}
                className="absolute text-2xl animate-fall"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `-${Math.random() * 20}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${2 + Math.random() * 2}s`,
                }}
              >
                {['⭐', '🌟', '✨', '🎉', '🎊'][Math.floor(Math.random() * 5)]}
              </div>
            ))}
          </div>
        )}

        <div
          className={`relative p-8 rounded-3xl max-w-md w-full mx-4 text-center ${
            isVictory
              ? 'bg-gradient-to-br from-green-900 to-emerald-800 border-2 border-green-500'
              : 'bg-gradient-to-br from-red-900 to-rose-800 border-2 border-red-500'
          }`}
        >
          {/* Characters */}
          <div className="flex justify-center gap-4 mb-4">
            {players.map((player) => (
              <div key={player.id} className="relative">
                <AmongUsCharacter
                  color={player.color}
                  size={isVictory ? 100 : 80}
                  isAlive={isVictory || player.isAI}
                />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-black/70 px-2 py-0.5 rounded text-xs text-white whitespace-nowrap">
                  {player.name} {player.isAI ? '🤖' : ''}
                </div>
              </div>
            ))}
          </div>

          {/* Title */}
          <h1
            className={`text-4xl font-black mb-2 ${
              isVictory ? 'text-green-300' : 'text-red-300'
            }`}
          >
            {isVictory ? '🎉 VICTORY!' : '💀 EJECTED!'}
          </h1>

          {/* Subtitle */}
          <p className="text-white/80 text-lg mb-6">
            {isVictory
              ? 'Your crew escaped all the rooms!'
              : 'Too many wrong answers...'}
          </p>

          {/* Stats */}
          <div className="bg-black/30 rounded-xl p-4 mb-6">
            <div className="grid grid-cols-2 gap-4 text-white">
              <div>
                <p className="text-sm opacity-60">Total Score</p>
                <p className="text-2xl font-bold">{totalScore}</p>
              </div>
              <div>
                <p className="text-sm opacity-60">Rooms Cleared</p>
                <p className="text-2xl font-bold">
                  {isVictory ? 5 : currentRoomIndex} / 5
                </p>
              </div>
            </div>

            {/* Individual scores */}
            <div className="mt-4 pt-4 border-t border-white/20">
              <p className="text-sm opacity-60 mb-2">Player Scores</p>
              {players.map((player) => (
                <div key={player.id} className="flex justify-between text-sm">
                  <span className="flex items-center gap-1">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: player.color }}
                    />
                    {player.name} {player.isAI ? '🤖' : ''}
                  </span>
                  <span className="font-bold">{player.score}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Ejection animation message */}
          {!isVictory && (
            <div className="mb-6 p-4 bg-black/40 rounded-xl">
              <p className="text-red-200 animate-pulse">
                <span className="font-bold text-white">{mainPlayer.name}</span> was
                ejected.
              </p>
              <p className="text-sm text-red-300 mt-2">
                {currentRoomIndex === 0
                  ? 'The crew never made it past the first room.'
                  : `The crew made it through ${currentRoomIndex} room${currentRoomIndex > 1 ? 's' : ''}.`}
              </p>
            </div>
          )}

          {/* Play again button */}
          <button
            onClick={resetGame}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 hover:scale-105 active:scale-95 ${
              isVictory
                ? 'bg-green-500 hover:bg-green-400 text-green-900'
                : 'bg-red-500 hover:bg-red-400 text-red-900'
            }`}
          >
            🔄 Play Again
          </button>

          {/* Tip for defeated players */}
          {!isVictory && (
            <p className="mt-4 text-xs text-white/50">
              Tip: Explore carefully and use hints if you&apos;re stuck!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameOver;
