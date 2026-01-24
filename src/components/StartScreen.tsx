'use client';

import React, { useState } from 'react';
import { PlayerColor } from '@/lib/types';
import AmongUsCharacter from './AmongUsCharacter';

interface StartScreenProps {
  onStart: (playerName: string, color: PlayerColor) => void;
}

const colors: PlayerColor[] = [
  'red', 'blue', 'green', 'pink', 'orange', 'yellow', 'cyan', 'purple', 'lime', 'white'
];

const colorDisplayNames: Record<PlayerColor, string> = {
  red: 'Red',
  blue: 'Blue',
  green: 'Green',
  pink: 'Pink',
  orange: 'Orange',
  yellow: 'Yellow',
  cyan: 'Cyan',
  purple: 'Purple',
  lime: 'Lime',
  white: 'White',
};

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  const [playerName, setPlayerName] = useState('');
  const [selectedColor, setSelectedColor] = useState<PlayerColor>('red');

  const handleStart = () => {
    if (playerName.trim()) {
      onStart(playerName.trim(), selectedColor);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      {/* Floating characters in background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {colors.map((color, i) => (
          <div
            key={color}
            className="absolute animate-float opacity-20"
            style={{
              left: `${10 + (i % 5) * 20}%`,
              top: `${10 + Math.floor(i / 5) * 40}%`,
              animationDelay: `${i * 0.3}s`,
            }}
          >
            <AmongUsCharacter color={color} size={60} />
          </div>
        ))}
      </div>

      <div className="relative z-10 bg-slate-800/90 backdrop-blur-lg rounded-3xl p-8 max-w-md w-full shadow-2xl border border-slate-700">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 mb-2">
            ESCAPE
          </h1>
          <h2 className="text-5xl font-black text-white tracking-wider">
            AMONG US
          </h2>
          <p className="text-slate-400 mt-3">
            Solve puzzles. Escape rooms. Don&apos;t get ejected!
          </p>
        </div>

        {/* Character preview */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <AmongUsCharacter color={selectedColor} size={120} />
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-slate-900 px-3 py-1 rounded-full text-sm text-white">
              {colorDisplayNames[selectedColor]}
            </div>
          </div>
        </div>

        {/* Name input */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Your Name
          </label>
          <input
            type="text"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            placeholder="Enter your name..."
            maxLength={12}
            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
          />
        </div>

        {/* Color selection */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Choose Your Color
          </label>
          <div className="grid grid-cols-5 gap-2">
            {colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  selectedColor === color
                    ? 'bg-slate-600 ring-2 ring-white scale-110'
                    : 'bg-slate-700 hover:bg-slate-600'
                }`}
              >
                <AmongUsCharacter color={color} size={40} />
              </button>
            ))}
          </div>
        </div>

        {/* Game rules */}
        <div className="bg-slate-900/50 rounded-xl p-4 mb-6">
          <h3 className="font-bold text-white mb-2">📋 How to Play</h3>
          <ul className="text-sm text-slate-300 space-y-1">
            <li>• Answer quiz questions to escape each room</li>
            <li>• 5 themed rooms to conquer</li>
            <li>• 3 wrong answers = EJECTED! 💀</li>
            <li>• Use hints if stuck (-50 points)</li>
          </ul>
        </div>

        {/* Start button */}
        <button
          onClick={handleStart}
          disabled={!playerName.trim()}
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 ${
            playerName.trim()
              ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white shadow-lg hover:shadow-green-500/25 hover:scale-105 active:scale-95'
              : 'bg-slate-600 text-slate-400 cursor-not-allowed'
          }`}
        >
          🚀 Start Game
        </button>
      </div>
    </div>
  );
};

export default StartScreen;
