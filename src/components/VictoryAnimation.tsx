'use client';

import React, { useEffect, useState } from 'react';
import { Player } from '@/lib/types';

interface VictoryAnimationProps {
  players: Player[];
  onComplete: () => void;
}

// Dancing Among Us Character Component
const DancingCharacter: React.FC<{
  player: Player;
  danceType: number;
  delay: number;
}> = ({ player, danceType, delay }) => {
  const colorMap: Record<string, { body: string; shadow: string }> = {
    red: { body: '#C51111', shadow: '#7A0A0A' },
    blue: { body: '#132ED1', shadow: '#0B1A7A' },
    green: { body: '#127F2D', shadow: '#0A4D1A' },
    pink: { body: '#ED54BA', shadow: '#AB3A86' },
    orange: { body: '#EF7D0D', shadow: '#B35F0A' },
    yellow: { body: '#F5F557', shadow: '#C3C321' },
    cyan: { body: '#38FEDC', shadow: '#24B3A3' },
    purple: { body: '#6B31BC', shadow: '#47208A' },
    lime: { body: '#50EF39', shadow: '#35A825' },
    white: { body: '#D7E1F1', shadow: '#9BA4B0' },
  };

  const colors = colorMap[player.color] || colorMap.red;

  // Different dance animation classes
  const danceClasses = [
    'animate-dance-floss',
    'animate-dance-orange-justice',
    'animate-dance-default',
    'animate-dance-take-the-l',
  ];

  const danceClass = danceClasses[danceType % danceClasses.length];

  return (
    <div
      className={`relative ${danceClass}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Character shadow on floor */}
      <div
        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-black/30 rounded-full blur-sm animate-dance-shadow"
        style={{ animationDelay: `${delay}ms` }}
      />

      <svg width="80" height="100" viewBox="0 0 100 120" className="drop-shadow-lg">
        {/* Backpack */}
        <rect
          x="70"
          y="35"
          width="18"
          height="35"
          rx="8"
          fill={colors.shadow}
        />

        {/* Main body */}
        <path
          d="M 20 95 L 20 45 Q 20 10, 50 10 Q 80 10, 80 45 L 80 95 Q 75 95, 70 85 L 70 95 Q 50 100, 30 95 L 30 85 Q 25 95, 20 95"
          fill={colors.body}
        />

        {/* Body shadow */}
        <path
          d="M 20 95 L 20 45 Q 20 10, 35 10 L 35 95 Q 27 95, 20 95"
          fill={colors.shadow}
          opacity="0.3"
        />

        {/* Visor */}
        <ellipse cx="40" cy="40" rx="18" ry="20" fill="#1A9CDB" />
        <ellipse cx="35" cy="35" rx="6" ry="8" fill="white" opacity="0.4" />

        {/* Left arm - animated */}
        <g className="origin-top-left animate-arm-left" style={{ animationDelay: `${delay}ms` }}>
          <rect x="5" y="45" width="12" height="30" rx="6" fill={colors.body} />
          <rect x="5" y="45" width="6" height="30" rx="3" fill={colors.shadow} opacity="0.3" />
        </g>

        {/* Right arm - animated */}
        <g className="origin-top-right animate-arm-right" style={{ animationDelay: `${delay}ms` }}>
          <rect x="83" y="45" width="12" height="30" rx="6" fill={colors.body} />
        </g>

        {/* Left leg */}
        <rect x="25" y="90" width="18" height="20" rx="8" fill={colors.body} className="animate-leg-left" style={{ animationDelay: `${delay}ms` }} />
        
        {/* Right leg */}
        <rect x="57" y="90" width="18" height="20" rx="8" fill={colors.body} className="animate-leg-right" style={{ animationDelay: `${delay}ms` }} />
      </svg>

      {/* Player name */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
        <span className="bg-black/70 px-2 py-1 rounded text-white text-xs font-bold">
          {player.name} {player.isAI ? '🤖' : ''}
        </span>
      </div>

      {/* Celebration emojis floating up */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
        {['🎉', '⭐', '🏆', '✨'][danceType % 4].split('').map((emoji, i) => (
          <span
            key={i}
            className="absolute text-2xl animate-float-up"
            style={{
              left: `${(i - 1) * 20}px`,
              animationDelay: `${delay + i * 300}ms`,
            }}
          >
            {emoji}
          </span>
        ))}
      </div>
    </div>
  );
};

export const VictoryAnimation: React.FC<VictoryAnimationProps> = ({
  players,
  onComplete,
}) => {
  const [phase, setPhase] = useState<'intro' | 'dance' | 'stats'>('intro');
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    // Phase 1: Intro (1.5 seconds)
    const introTimer = setTimeout(() => {
      setPhase('dance');
      setShowConfetti(true);
    }, 1500);

    // Phase 2: Dance (6 seconds)
    const danceTimer = setTimeout(() => {
      setPhase('stats');
    }, 7500);

    // Complete after stats
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 12000);

    return () => {
      clearTimeout(introTimer);
      clearTimeout(danceTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const totalScore = players.reduce((sum, p) => sum + p.score, 0);

  return (
    <div className="fixed inset-0 z-[100] bg-gradient-to-b from-indigo-900 via-purple-900 to-black overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        {/* Spotlight effects */}
        <div className="absolute top-0 left-1/4 w-32 h-[150%] bg-gradient-to-b from-yellow-400/30 to-transparent rotate-12 animate-spotlight-1" />
        <div className="absolute top-0 right-1/4 w-32 h-[150%] bg-gradient-to-b from-pink-400/30 to-transparent -rotate-12 animate-spotlight-2" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-[150%] bg-gradient-to-b from-cyan-400/20 to-transparent animate-spotlight-3" />

        {/* Disco ball effect */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-300 to-gray-500 animate-spin-slow relative">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-white rounded-full"
                style={{
                  top: `${50 + 40 * Math.sin((i * Math.PI * 2) / 12)}%`,
                  left: `${50 + 40 * Math.cos((i * Math.PI * 2) / 12)}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              />
            ))}
          </div>
          <div className="absolute top-0 left-1/2 w-1 h-10 bg-gray-400 -translate-x-1/2 -translate-y-full" />
        </div>

        {/* Stars */}
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute text-yellow-400 animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 40}%`,
              fontSize: `${Math.random() * 10 + 10}px`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          >
            ✦
          </div>
        ))}
      </div>

      {/* Confetti */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(100)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-5%',
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            >
              <div
                className="w-3 h-3 rounded-sm"
                style={{
                  backgroundColor: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3', '#F38181', '#AA96DA', '#FCBAD3'][
                    Math.floor(Math.random() * 7)
                  ],
                  transform: `rotate(${Math.random() * 360}deg)`,
                }}
              />
            </div>
          ))}
        </div>
      )}

      {/* Main content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center">
        {/* Victory text - Intro phase */}
        {phase === 'intro' && (
          <div className="text-center animate-zoom-in">
            <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 animate-pulse">
              VICTORY
            </h1>
            <p className="text-2xl md:text-3xl text-white mt-4 animate-bounce">
              🏆 ROYALE 🏆
            </p>
          </div>
        )}

        {/* Dancing characters - Dance phase */}
        {phase === 'dance' && (
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-black text-yellow-400 mb-12 animate-pulse drop-shadow-lg">
              🎊 WINNERS! 🎊
            </h2>

            {/* Stage/Platform */}
            <div className="relative">
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[400px] h-8 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 rounded-full blur-sm" />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[350px] h-4 bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-400 rounded-full" />

              {/* Dancing characters */}
              <div className="flex items-end justify-center gap-12 mb-8">
                {players.map((player, index) => (
                  <DancingCharacter
                    key={player.id}
                    player={player}
                    danceType={index}
                    delay={index * 200}
                  />
                ))}
              </div>
            </div>

            {/* Music visualization bars */}
            <div className="flex justify-center gap-1 mt-8">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 bg-gradient-to-t from-green-400 to-cyan-400 rounded-full animate-music-bar"
                  style={{
                    animationDelay: `${i * 50}ms`,
                    height: '40px',
                  }}
                />
              ))}
            </div>

            <p className="text-white/70 text-sm mt-6">🎵 *Imagine epic victory music playing* 🎵</p>
          </div>
        )}

        {/* Stats - Stats phase */}
        {phase === 'stats' && (
          <div className="text-center animate-scale-in">
            <h2 className="text-4xl font-black text-yellow-400 mb-8">
              🏆 FINAL RESULTS 🏆
            </h2>

            <div className="bg-black/50 backdrop-blur-lg rounded-2xl p-8 max-w-md mx-auto border border-yellow-500/30">
              {/* Total score */}
              <div className="mb-6 pb-6 border-b border-white/20">
                <p className="text-white/60 text-sm">TOTAL SCORE</p>
                <p className="text-5xl font-black text-yellow-400">{totalScore}</p>
              </div>

              {/* Player scores */}
              <div className="space-y-4">
                {players
                  .sort((a, b) => b.score - a.score)
                  .map((player, index) => (
                    <div
                      key={player.id}
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        index === 0 ? 'bg-yellow-500/20' : 'bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">
                          {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                        </span>
                        <div className="text-left">
                          <p className="font-bold text-white">
                            {player.name} {player.isAI ? '🤖' : ''}
                          </p>
                          <p className="text-xs text-white/50">
                            {index === 0 ? 'MVP!' : 'Great job!'}
                          </p>
                        </div>
                      </div>
                      <p className="text-xl font-bold text-yellow-400">
                        {player.score}
                      </p>
                    </div>
                  ))}
              </div>

              {/* Stats summary */}
              <div className="mt-6 pt-6 border-t border-white/20 grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-white/60 text-xs">ROOMS CLEARED</p>
                  <p className="text-2xl font-bold text-green-400">5/5</p>
                </div>
                <div>
                  <p className="text-white/60 text-xs">STATUS</p>
                  <p className="text-2xl font-bold text-green-400">ESCAPED!</p>
                </div>
              </div>
            </div>

            <button
              onClick={onComplete}
              className="mt-8 px-8 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full text-white font-bold text-lg hover:scale-105 transition-transform"
            >
              🎮 Play Again
            </button>
          </div>
        )}
      </div>

      {/* Skip hint */}
      {phase !== 'stats' && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <p className="text-white/30 text-sm">Press any key to skip</p>
        </div>
      )}
    </div>
  );
};

export default VictoryAnimation;
