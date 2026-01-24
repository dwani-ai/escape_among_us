'use client';

import React from 'react';
import AmongUsCharacter from './AmongUsCharacter';
import { PlayerColor } from '@/lib/types';
import { FaceOff } from '@/lib/multiplayerTypes';

interface FaceOffWaitingModalProps {
  faceOff: FaceOff;
  challengerColor: PlayerColor;
  challengedColor: PlayerColor;
  currentPlayerId: string;
}

export const FaceOffWaitingModal: React.FC<FaceOffWaitingModalProps> = ({
  faceOff,
  challengerColor,
  challengedColor,
  currentPlayerId,
}) => {
  const isChallenger = faceOff.challengerId === currentPlayerId;
  const isChallenged = faceOff.challengedId === currentPlayerId;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="relative max-w-md w-full mx-4 animate-scale-in">
        <div className="bg-gradient-to-br from-purple-900 via-slate-900 to-red-900 rounded-2xl p-6 shadow-2xl border-2 border-purple-500/50">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="text-5xl mb-3 animate-pulse">⚔️</div>
            <h2 className="text-2xl font-black text-yellow-400">FACE-OFF IN PROGRESS!</h2>
          </div>

          {/* VS Display */}
          <div className="flex justify-center items-center gap-6 mb-6">
            <div className="text-center">
              <div className={isChallenger ? 'ring-4 ring-yellow-400 rounded-full p-2' : ''}>
                <AmongUsCharacter color={challengerColor} size={70} isAlive={true} />
              </div>
              <p className="text-sm text-white mt-2 font-bold">{faceOff.challengerName}</p>
              <p className="text-xs text-red-400">Challenger</p>
              {isChallenger && <p className="text-xs text-yellow-400">(You)</p>}
            </div>

            <div className="text-3xl font-black text-yellow-400 animate-pulse">VS</div>

            <div className="text-center">
              <div className={isChallenged ? 'ring-4 ring-yellow-400 rounded-full p-2' : ''}>
                <AmongUsCharacter color={challengedColor} size={70} isAlive={true} />
              </div>
              <p className="text-sm text-white mt-2 font-bold">{faceOff.challengedName}</p>
              <p className="text-xs text-cyan-400">Challenged</p>
              {isChallenged && <p className="text-xs text-yellow-400">(You)</p>}
            </div>
          </div>

          {/* Progress */}
          <div className="bg-slate-800/50 rounded-xl p-4 mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-slate-400 text-sm">Question Progress</span>
              <span className="text-white font-bold">
                {faceOff.currentQuestionIndex + 1} / 3
              </span>
            </div>
            <div className="flex gap-2">
              {[0, 1, 2].map(i => (
                <div
                  key={i}
                  className={`flex-1 h-2 rounded-full ${
                    i < faceOff.currentQuestionIndex
                      ? 'bg-green-500'
                      : i === faceOff.currentQuestionIndex
                      ? 'bg-yellow-400 animate-pulse'
                      : 'bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Correct answers */}
          <div className="text-center">
            <p className="text-slate-400 text-sm">Correct Answers</p>
            <p className="text-3xl font-black text-green-400">{faceOff.correctAnswers}</p>
          </div>

          {/* Status message */}
          <div className="mt-4 text-center">
            {isChallenger ? (
              <div className="bg-red-500/20 rounded-lg p-3 border border-red-500/30">
                <p className="text-red-300 text-sm">
                  ⏳ Waiting for {faceOff.challengedName} to answer...
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  If they get all 3 right, you&apos;re ejected!
                </p>
              </div>
            ) : isChallenged ? (
              <div className="bg-cyan-500/20 rounded-lg p-3 border border-cyan-500/30">
                <p className="text-cyan-300 text-sm">
                  🎯 Answer correctly to survive!
                </p>
              </div>
            ) : (
              <div className="bg-slate-700/50 rounded-lg p-3">
                <p className="text-slate-300 text-sm">
                  👀 Watching the face-off...
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FaceOffWaitingModal;
