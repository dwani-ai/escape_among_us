'use client';

import React, { useEffect } from 'react';
import { useGameStore } from '@/lib/gameStore';
import { rooms } from '@/data/rooms';
import AmongUsCharacter from './AmongUsCharacter';

export const TransitionScreen: React.FC = () => {
  const { currentRoomIndex, nextRoom, players } = useGameStore();
  const currentRoom = rooms[currentRoomIndex];
  const nextRoomData = rooms[currentRoomIndex + 1];
  const totalScore = players.reduce((sum, p) => sum + p.score, 0);

  useEffect(() => {
    const timer = setTimeout(() => {
      nextRoom();
    }, 3500);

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
          <p className="text-white/60">Total Score: {totalScore}</p>
        </div>

        {/* Characters walking animation */}
        <div className="relative h-32 mb-8 overflow-hidden">
          <div className="animate-walk-across flex gap-4">
            {players.map((player) => (
              <div key={player.id} className="relative">
                <AmongUsCharacter color={player.color} size={70} isMoving />
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-xs text-white/70 whitespace-nowrap">
                  {player.name}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Room transition indicator */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="text-center">
            <div className="text-5xl animate-pulse mb-2">
              {currentRoom?.icon}
            </div>
            <p className="text-sm text-white/50">{currentRoom?.name}</p>
          </div>
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 bg-white rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
          <div className="text-center">
            <div className="text-5xl animate-pulse mb-2">
              {nextRoomData?.icon}
            </div>
            <p className="text-sm text-white/50">{nextRoomData?.name}</p>
          </div>
        </div>

        {/* Next room info */}
        <div className="bg-white/10 backdrop-blur rounded-xl p-6 max-w-sm mx-auto">
          <p className="text-sm text-white/60 mb-2">Entering Room {currentRoomIndex + 2}</p>
          <h3 className="text-2xl font-bold text-white mb-2">
            {nextRoomData?.icon} {nextRoomData?.name}
          </h3>
          <p className="text-white/70 text-sm">{nextRoomData?.description}</p>
          <div className="mt-3 flex justify-center gap-2">
            {nextRoomData?.items.map((item) => (
              <span key={item.id} className="text-2xl" title={item.name}>
                {item.icon}
              </span>
            ))}
          </div>
        </div>

        {/* Loading indicator */}
        <div className="mt-6 flex justify-center">
          <div className="w-48 h-2 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 animate-loading-bar" />
          </div>
        </div>

        <p className="mt-4 text-white/40 text-sm">Preparing next challenge...</p>
      </div>
    </div>
  );
};

export default TransitionScreen;
