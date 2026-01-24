'use client';

import React, { useState } from 'react';
import { PlayerColor } from '@/lib/types';
import AmongUsCharacter from './AmongUsCharacter';

interface StartScreenProps {
  onStart: (player1Name: string, player1Color: PlayerColor, player2Name: string, player2Color: PlayerColor) => void;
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
  const [player1Name, setPlayer1Name] = useState('');
  const [player1Color, setPlayer1Color] = useState<PlayerColor>('red');
  const [player2Name, setPlayer2Name] = useState('Crewmate');
  const [player2Color, setPlayer2Color] = useState<PlayerColor>('blue');

  const handleStart = () => {
    if (player1Name.trim()) {
      onStart(
        player1Name.trim(),
        player1Color,
        player2Name.trim() || 'Crewmate',
        player2Color
      );
    }
  };

  // Ensure players don't have the same color
  const handlePlayer1ColorChange = (color: PlayerColor) => {
    setPlayer1Color(color);
    if (color === player2Color) {
      const nextColor = colors.find(c => c !== color) || 'blue';
      setPlayer2Color(nextColor);
    }
  };

  const handlePlayer2ColorChange = (color: PlayerColor) => {
    if (color !== player1Color) {
      setPlayer2Color(color);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      {/* Floating characters in background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {colors.map((color, i) => (
          <div
            key={color}
            className="absolute animate-float opacity-15"
            style={{
              left: `${5 + (i % 5) * 20}%`,
              top: `${5 + Math.floor(i / 5) * 45}%`,
              animationDelay: `${i * 0.3}s`,
            }}
          >
            <AmongUsCharacter color={color} size={50} />
          </div>
        ))}
      </div>

      <div className="relative z-10 bg-slate-800/90 backdrop-blur-lg rounded-3xl p-8 max-w-xl w-full shadow-2xl border border-slate-700">
        {/* Title */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 mb-1">
            ESCAPE
          </h1>
          <h2 className="text-4xl font-black text-white tracking-wider">
            AMONG US
          </h2>
          <p className="text-slate-400 mt-2 text-sm">
            Explore rooms, solve puzzles, escape together!
          </p>
        </div>

        {/* Two player setup */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Player 1 */}
          <div className="bg-slate-900/50 rounded-xl p-4">
            <h3 className="text-white font-bold mb-3 flex items-center gap-2">
              <span className="bg-green-500 text-xs px-2 py-0.5 rounded">YOU</span>
              Player 1
            </h3>
            
            {/* Character preview */}
            <div className="flex justify-center mb-3">
              <AmongUsCharacter color={player1Color} size={80} />
            </div>

            {/* Name input */}
            <input
              type="text"
              value={player1Name}
              onChange={(e) => setPlayer1Name(e.target.value)}
              placeholder="Your name..."
              maxLength={10}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm mb-3"
            />

            {/* Color selection */}
            <div className="grid grid-cols-5 gap-1">
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => handlePlayer1ColorChange(color)}
                  className={`p-1 rounded transition-all duration-200 ${
                    player1Color === color
                      ? 'bg-slate-600 ring-2 ring-white scale-110'
                      : 'bg-slate-700 hover:bg-slate-600'
                  }`}
                >
                  <AmongUsCharacter color={color} size={28} />
                </button>
              ))}
            </div>
          </div>

          {/* Player 2 (AI) */}
          <div className="bg-slate-900/50 rounded-xl p-4">
            <h3 className="text-white font-bold mb-3 flex items-center gap-2">
              <span className="bg-blue-500 text-xs px-2 py-0.5 rounded">AI</span>
              Player 2 🤖
            </h3>
            
            {/* Character preview */}
            <div className="flex justify-center mb-3">
              <AmongUsCharacter color={player2Color} size={80} />
            </div>

            {/* Name input */}
            <input
              type="text"
              value={player2Name}
              onChange={(e) => setPlayer2Name(e.target.value)}
              placeholder="AI name..."
              maxLength={10}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm mb-3"
            />

            {/* Color selection */}
            <div className="grid grid-cols-5 gap-1">
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => handlePlayer2ColorChange(color)}
                  disabled={color === player1Color}
                  className={`p-1 rounded transition-all duration-200 ${
                    player2Color === color
                      ? 'bg-slate-600 ring-2 ring-white scale-110'
                      : color === player1Color
                      ? 'bg-slate-800 opacity-30 cursor-not-allowed'
                      : 'bg-slate-700 hover:bg-slate-600'
                  }`}
                >
                  <AmongUsCharacter color={color} size={28} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Game rules */}
        <div className="bg-slate-900/50 rounded-xl p-4 mb-6">
          <h3 className="font-bold text-white mb-2 text-sm">📋 How to Play</h3>
          <ul className="text-xs text-slate-300 space-y-1">
            <li>• Use <kbd className="bg-slate-700 px-1 rounded">W</kbd><kbd className="bg-slate-700 px-1 rounded">A</kbd><kbd className="bg-slate-700 px-1 rounded">S</kbd><kbd className="bg-slate-700 px-1 rounded">D</kbd> to move around the room</li>
            <li>• Walk to items and press <kbd className="bg-slate-700 px-1 rounded">E</kbd> to interact</li>
            <li>• Answer quiz questions to unlock items</li>
            <li>• Unlock all items to open the exit door</li>
            <li>• 3 wrong answers = EJECTED! 💀</li>
          </ul>
        </div>

        {/* Start button */}
        <button
          onClick={handleStart}
          disabled={!player1Name.trim()}
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 ${
            player1Name.trim()
              ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white shadow-lg hover:shadow-green-500/25 hover:scale-105 active:scale-95'
              : 'bg-slate-600 text-slate-400 cursor-not-allowed'
          }`}
        >
          🚀 Start Adventure
        </button>
      </div>
    </div>
  );
};

export default StartScreen;
