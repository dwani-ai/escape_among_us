'use client';

import React from 'react';
import { useGameStore } from '@/lib/gameStore';
import { rooms } from '@/data/rooms';
import AmongUsCharacter from './AmongUsCharacter';

export const HUD: React.FC = () => {
  const { player, score, wrongAnswers, maxWrongAnswers, currentRoomIndex } = useGameStore();

  return (
    <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
      {/* Player info */}
      <div className="flex items-center gap-3 bg-slate-800/80 backdrop-blur rounded-full pl-2 pr-4 py-2">
        <AmongUsCharacter color={player.color} size={40} />
        <div>
          <p className="font-bold text-white text-sm">{player.name}</p>
          <p className="text-xs text-slate-400">Score: {score}</p>
        </div>
      </div>

      {/* Room progress */}
      <div className="flex items-center gap-2 bg-slate-800/80 backdrop-blur rounded-full px-4 py-2">
        {rooms.map((room, index) => (
          <div
            key={room.id}
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all ${
              index < currentRoomIndex
                ? 'bg-green-500 text-white'
                : index === currentRoomIndex
                ? 'bg-purple-500 text-white ring-2 ring-white'
                : 'bg-slate-600 text-slate-400'
            }`}
            title={room.name}
          >
            {index < currentRoomIndex ? '✓' : room.icon}
          </div>
        ))}
      </div>

      {/* Lives */}
      <div className="flex items-center gap-2 bg-slate-800/80 backdrop-blur rounded-full px-4 py-2">
        <span className="text-sm text-slate-400">Lives:</span>
        <div className="flex gap-1">
          {[...Array(maxWrongAnswers)].map((_, i) => (
            <span
              key={i}
              className={`text-xl transition-all ${
                i < maxWrongAnswers - wrongAnswers
                  ? 'text-red-500'
                  : 'text-slate-600'
              }`}
            >
              {i < maxWrongAnswers - wrongAnswers ? '❤️' : '🖤'}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HUD;
