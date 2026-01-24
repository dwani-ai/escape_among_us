'use client';

import React, { useEffect } from 'react';
import { useGameStore } from '@/lib/gameStore';
import { rooms } from '@/data/rooms';
import AmongUsCharacter from './AmongUsCharacter';

export const TransitionScreen: React.FC = () => {
  const { currentRoomIndex, nextRoom, player, score } = useGameStore();
  const nextRoomData = rooms[currentRoomIndex + 1];

  useEffect(() => {
    const timer = setTimeout(() => {
      nextRoom();
    }, 3000);

    return () => clearTimeout(timer);
  }, [nextRoom]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      {/* Moving stars background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-move-star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${1 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center">
        {/* Success message */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-green-400 mb-2">
            ✓ Room Cleared!
          </h2>
          <p className="text-white/60">Score: {score}</p>
        </div>

        {/* Character walking animation */}
        <div className="relative h-32 mb-8">
          <div className="animate-walk-across">
            <AmongUsCharacter color={player.color} size={80} isMoving />
          </div>
        </div>

        {/* Arrow animation */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="text-4xl animate-pulse">
            {rooms[currentRoomIndex]?.icon}
          </div>
          <div className="flex gap-1">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 bg-white rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
          <div className="text-4xl animate-pulse">{nextRoomData?.icon}</div>
        </div>

        {/* Next room info */}
        <div className="bg-white/10 backdrop-blur rounded-xl p-6 max-w-sm">
          <p className="text-sm text-white/60 mb-2">Next Room</p>
          <h3 className="text-2xl font-bold text-white mb-2">
            {nextRoomData?.icon} {nextRoomData?.name}
          </h3>
          <p className="text-white/70 text-sm">{nextRoomData?.description}</p>
        </div>

        {/* Loading indicator */}
        <div className="mt-6 flex justify-center">
          <div className="w-48 h-2 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 animate-loading-bar" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransitionScreen;
