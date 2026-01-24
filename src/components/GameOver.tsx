'use client';

import React from 'react';
import { useGameStore } from '@/lib/gameStore';
import AmongUsCharacter from './AmongUsCharacter';

export const GameOver: React.FC = () => {
  const { isVictory, score, player, resetGame, currentRoomIndex } = useGameStore();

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
          {/* Character */}
          <div className="flex justify-center mb-4">
            <AmongUsCharacter
              color={player.color}
              size={120}
              isAlive={isVictory}
            />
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
              ? 'You escaped all the rooms!'
              : 'Too many wrong answers...'}
          </p>

          {/* Stats */}
          <div className="bg-black/30 rounded-xl p-4 mb-6">
            <div className="grid grid-cols-2 gap-4 text-white">
              <div>
                <p className="text-sm opacity-60">Final Score</p>
                <p className="text-2xl font-bold">{score}</p>
              </div>
              <div>
                <p className="text-sm opacity-60">Rooms Cleared</p>
                <p className="text-2xl font-bold">
                  {isVictory ? 5 : currentRoomIndex} / 5
                </p>
              </div>
            </div>
          </div>

          {/* Ejection animation message */}
          {!isVictory && (
            <div className="mb-6 p-4 bg-black/40 rounded-xl">
              <p className="text-red-200 animate-pulse">
                <span className="font-bold text-white">{player.name}</span> was
                ejected.
              </p>
              <p className="text-sm text-red-300 mt-2">
                {currentRoomIndex === 0
                  ? 'They never made it past the first room.'
                  : `They made it through ${currentRoomIndex} room${currentRoomIndex > 1 ? 's' : ''}.`}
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
              Tip: Use hints if you&apos;re stuck. They only cost 50 points!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameOver;
