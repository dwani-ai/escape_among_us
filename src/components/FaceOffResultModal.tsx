'use client';

import React, { useEffect, useState } from 'react';
import AmongUsCharacter from './AmongUsCharacter';
import { PlayerColor } from '@/lib/types';

interface FaceOffResultModalProps {
  ejectedId: string;
  ejectedName: string;
  survivorId: string;
  survivorName: string;
  ejectedColor: PlayerColor;
  survivorColor: PlayerColor;
  currentPlayerId: string;
  reason: string;
  message: string;
  onClose: () => void;
}

export const FaceOffResultModal: React.FC<FaceOffResultModalProps> = ({
  ejectedId,
  ejectedName,
  survivorId,
  survivorName,
  ejectedColor,
  survivorColor,
  currentPlayerId,
  reason,
  message,
  onClose,
}) => {
  const [phase, setPhase] = useState<'reveal' | 'result'>('reveal');
  const isCurrentPlayerEjected = ejectedId === currentPlayerId;
  const isCurrentPlayerSurvivor = survivorId === currentPlayerId;

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase('result');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Auto-close after showing result
  useEffect(() => {
    if (phase === 'result') {
      const timer = setTimeout(onClose, 4000);
      return () => clearTimeout(timer);
    }
  }, [phase, onClose]);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 backdrop-blur-sm">
      <div className="relative max-w-lg w-full mx-4">
        {/* Dramatic background */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(50)].map((_, i) => (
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

        <div className="relative text-center">
          {phase === 'reveal' && (
            <div className="animate-scale-in">
              <div className="text-8xl mb-4 animate-bounce">⚔️</div>
              <h1 className="text-4xl font-black text-yellow-400 mb-4 animate-pulse">
                FACE-OFF COMPLETE!
              </h1>
              <div className="flex justify-center items-center gap-8 mt-8">
                {/* Ejected */}
                <div className="text-center opacity-50">
                  <AmongUsCharacter color={ejectedColor} size={80} isAlive={false} />
                  <p className="text-red-400 text-sm mt-2">{ejectedName}</p>
                  <p className="text-xs text-slate-500">Ejected</p>
                </div>

                <div className="text-4xl">💀</div>

                {/* Survivor */}
                <div className="text-center">
                  <div className="animate-bounce">
                    <AmongUsCharacter color={survivorColor} size={80} isAlive={true} />
                  </div>
                  <p className="text-green-400 text-sm mt-2">{survivorName}</p>
                  <p className="text-xs text-slate-400">Survives!</p>
                </div>
              </div>
            </div>
          )}

          {phase === 'result' && (
            <div className="animate-scale-in bg-slate-900/90 backdrop-blur rounded-2xl p-8 border-2 border-slate-700">
              {/* Result header */}
              <div className="text-6xl mb-4">
                {isCurrentPlayerEjected ? '💀' : isCurrentPlayerSurvivor ? '🎉' : '⚔️'}
              </div>

              <h1 className={`text-3xl font-black mb-4 ${
                isCurrentPlayerEjected ? 'text-red-400' : isCurrentPlayerSurvivor ? 'text-green-400' : 'text-yellow-400'
              }`}>
                {isCurrentPlayerEjected 
                  ? 'YOU WERE EJECTED!' 
                  : isCurrentPlayerSurvivor 
                  ? 'YOU SURVIVED!' 
                  : 'FACE-OFF RESULT'}
              </h1>

              {/* Who was ejected */}
              <div className="bg-slate-800/50 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-center gap-4">
                  <AmongUsCharacter color={ejectedColor} size={60} isAlive={false} />
                  <div className="text-left">
                    <p className="text-red-400 font-bold">{ejectedName}</p>
                    <p className="text-slate-400 text-sm">was ejected</p>
                  </div>
                </div>
              </div>

              {/* Reason */}
              <p className="text-white mb-6">{message}</p>

              {/* Explanation */}
              <div className="text-sm text-slate-400 mb-6">
                {reason === 'all_correct' ? (
                  <p>🎯 The challenged player answered all 3 questions correctly!</p>
                ) : (
                  <p>❌ The challenged player got a question wrong!</p>
                )}
              </div>

              {/* Continue button */}
              <button
                onClick={onClose}
                className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all"
              >
                Continue
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FaceOffResultModal;
