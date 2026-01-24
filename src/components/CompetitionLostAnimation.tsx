'use client';

import React, { useEffect, useState } from 'react';
import { PlayerColor } from '@/lib/types';
import AmongUsCharacter from './AmongUsCharacter';

interface CompetitionLostAnimationProps {
  playerName: string;
  playerColor: PlayerColor;
  winnerName: string;
  onComplete: () => void;
}

export const CompetitionLostAnimation: React.FC<CompetitionLostAnimationProps> = ({
  playerName,
  playerColor,
  winnerName,
  onComplete,
}) => {
  const [phase, setPhase] = useState<'reveal' | 'eject' | 'fade'>('reveal');

  useEffect(() => {
    // Phase 1: Reveal (2 seconds)
    const revealTimer = setTimeout(() => {
      setPhase('eject');
    }, 2000);

    // Phase 2: Eject animation (3 seconds)
    const ejectTimer = setTimeout(() => {
      setPhase('fade');
    }, 5000);

    // Phase 3: Complete
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 6000);

    return () => {
      clearTimeout(revealTimer);
      clearTimeout(ejectTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  // Allow skip with any key
  useEffect(() => {
    const handleKeyPress = () => {
      onComplete();
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-black transition-opacity duration-1000 ${
        phase === 'fade' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Space background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(80)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.8 + 0.2,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Red warning overlay */}
      <div className="absolute inset-0 bg-red-900/30 animate-pulse" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center">
        {/* Phase 1: Reveal who won */}
        {phase === 'reveal' && (
          <div className="animate-scale-in">
            <div className="text-6xl mb-4">⚡</div>
            <h1 className="text-4xl md:text-5xl font-black text-yellow-400 mb-4 animate-pulse">
              TOO SLOW!
            </h1>
            <p className="text-xl text-white mb-8">
              <span className="text-green-400 font-bold">{winnerName}</span> completed the room first!
            </p>
            <div className="flex justify-center gap-8 items-end">
              {/* Winner (small, in background) */}
              <div className="opacity-50 transform scale-75">
                <p className="text-green-400 text-sm mb-2">🏆 Winner</p>
                <div className="text-center">
                  <span className="text-4xl">🏃</span>
                </div>
                <p className="text-green-400 text-xs mt-2">{winnerName}</p>
              </div>
              
              {/* You (being ejected) */}
              <div className="animate-shake">
                <p className="text-red-400 text-sm mb-2">💀 Ejected</p>
                <AmongUsCharacter color={playerColor} size={120} isAlive={false} />
                <p className="text-red-400 text-xs mt-2">{playerName} (You)</p>
              </div>
            </div>
          </div>
        )}

        {/* Phase 2: Ejection */}
        {phase === 'eject' && (
          <div className="relative">
            {/* Ejected character flying */}
            <div className="animate-eject-character">
              <div className="animate-tumble">
                <AmongUsCharacter color={playerColor} size={100} isAlive={false} />
              </div>
            </div>

            {/* Text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-40">
              <div className="bg-black/70 backdrop-blur px-8 py-4 rounded-2xl">
                <p className="text-white text-2xl md:text-3xl font-bold">
                  {playerName} was ejected.
                </p>
                <p className="text-red-400 text-lg mt-2">
                  {winnerName} won the room race!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Warning borders */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-2 bg-red-500 animate-pulse" />
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-red-500 animate-pulse" />
          <div className="absolute top-0 bottom-0 left-0 w-2 bg-red-500 animate-pulse" />
          <div className="absolute top-0 bottom-0 right-0 w-2 bg-red-500 animate-pulse" />
        </div>
      </div>

      {/* Skip hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <p className="text-white/30 text-sm">Press any key to continue</p>
      </div>
    </div>
  );
};

export default CompetitionLostAnimation;
