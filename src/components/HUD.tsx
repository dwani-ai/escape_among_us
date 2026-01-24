'use client';

import React from 'react';
import { useGameStore } from '@/lib/gameStore';
import { rooms } from '@/data/rooms';
import AmongUsCharacter from './AmongUsCharacter';

export const HUD: React.FC = () => {
  const { players, wrongAnswers, maxWrongAnswers, currentRoomIndex, completedItems } = useGameStore();
  const currentRoom = rooms[currentRoomIndex];
  const totalItems = currentRoom.items.length;
  const completedCount = currentRoom.items.filter(item => completedItems.has(item.id)).length;

  return (
    <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
      {/* Players info */}
      <div className="flex gap-2">
        {players.map((player) => (
          <div
            key={player.id}
            className={`flex items-center gap-2 bg-slate-800/80 backdrop-blur rounded-full pl-2 pr-4 py-2 ${
              !player.isAlive ? 'opacity-50' : ''
            }`}
          >
            <AmongUsCharacter color={player.color} size={35} isAlive={player.isAlive} />
            <div>
              <p className="font-bold text-white text-sm flex items-center gap-1">
                {player.name}
                {player.isAI && <span className="text-xs text-blue-400">🤖</span>}
              </p>
              <p className="text-xs text-slate-400">Score: {player.score}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Room progress */}
      <div className="flex items-center gap-2 bg-slate-800/80 backdrop-blur rounded-full px-4 py-2">
        <span className="text-xs text-slate-400 mr-2">Rooms:</span>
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

      {/* Current room items progress */}
      <div className="flex items-center gap-2 bg-slate-800/80 backdrop-blur rounded-full px-4 py-2">
        <span className="text-xs text-slate-400">Items:</span>
        <div className="flex gap-1">
          {currentRoom.items.map((item) => (
            <div
              key={item.id}
              className={`w-6 h-6 rounded flex items-center justify-center text-sm transition-all ${
                completedItems.has(item.id)
                  ? 'bg-green-500/80'
                  : 'bg-slate-700'
              }`}
              title={item.name}
            >
              {completedItems.has(item.id) ? '✓' : item.icon}
            </div>
          ))}
        </div>
        <span className="text-white text-sm font-bold ml-1">
          {completedCount}/{totalItems}
        </span>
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
