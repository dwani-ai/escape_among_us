'use client';

import React from 'react';
import { MultiplayerPlayer } from '@/lib/multiplayerTypes';
import { rooms } from '@/data/rooms';
import { formatTime } from '@/lib/leaderboard';
import AmongUsCharacter from './AmongUsCharacter';

interface MobileHUDProps {
  players: MultiplayerPlayer[];
  currentPlayerId: string | null;
  currentRoomIndex: number;
  actualRoomIndex: number;
  completedItems: string[];
  wrongAnswers: number;
  maxWrongAnswers: number;
  gameCode: string;
  score: number;
  elapsedTime?: number;
  onOpenMap?: () => void;
}

export const MobileHUD: React.FC<MobileHUDProps> = ({
  players,
  currentPlayerId,
  currentRoomIndex,
  actualRoomIndex,
  completedItems,
  wrongAnswers,
  maxWrongAnswers,
  gameCode,
  score,
  elapsedTime = 0,
  onOpenMap,
}) => {
  const currentPlayer = players.find(p => p.id === currentPlayerId);
  const currentRoom = rooms[actualRoomIndex];
  const totalItems = currentRoom?.items.length || 0;
  const completedCount = completedItems.length;
  const livesLeft = maxWrongAnswers - wrongAnswers;

  // Find competitors in same room
  const competitors = players.filter(p => {
    if (p.id === currentPlayerId || !p.isAlive) return false;
    const playerActualRoom = p.roomOrder?.[p.currentRoomIndex] ?? p.currentRoomIndex;
    return playerActualRoom === actualRoomIndex;
  });

  return (
    <div className="w-full">
      {/* Top bar - Room info and lives */}
      <div className="flex items-center justify-between gap-2 mb-2">
        {/* Room name */}
        <div 
          className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl text-white font-bold text-sm truncate"
          style={{ backgroundColor: `${currentRoom?.accentColor}CC` }}
        >
          <span className="text-lg">{currentRoom?.icon}</span>
          <span className="truncate">{currentRoom?.name}</span>
        </div>

        {/* Lives */}
        <div className="flex items-center gap-1 bg-slate-800/90 rounded-xl px-3 py-2">
          {[...Array(maxWrongAnswers)].map((_, i) => (
            <span 
              key={i} 
              className={`text-lg transition-all ${
                i < livesLeft ? 'scale-100' : 'scale-75 opacity-40'
              }`}
            >
              {i < livesLeft ? '❤️' : '🖤'}
            </span>
          ))}
        </div>
      </div>

      {/* Progress bar and score */}
      <div className="flex items-center gap-3">
        {/* Item progress */}
        <div className="flex-1 bg-slate-800/90 rounded-xl px-3 py-2">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-slate-400">Items</span>
            <span className="text-xs font-bold text-white">{completedCount}/{totalItems}</span>
          </div>
          <div className="flex gap-1">
            {currentRoom?.items.map((item, i) => (
              <div
                key={item.id}
                className={`flex-1 h-2 rounded-full transition-all ${
                  completedItems.includes(item.id)
                    ? 'bg-green-500'
                    : 'bg-slate-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Score */}
        <div className="bg-yellow-500/20 rounded-xl px-2 py-2 text-center min-w-[55px]">
          <div className="text-xs text-yellow-400">Score</div>
          <div className="text-sm font-bold text-yellow-400">{score}</div>
        </div>

        {/* Time */}
        <div className="bg-cyan-500/20 rounded-xl px-2 py-2 text-center min-w-[55px]">
          <div className="text-xs text-cyan-400">Time</div>
          <div className="text-sm font-bold text-cyan-400 font-mono">{formatTime(elapsedTime)}</div>
        </div>

        {/* Room progress */}
        <div className="bg-slate-800/90 rounded-xl px-2 py-2 text-center min-w-[50px]">
          <div className="text-xs text-slate-400">Room</div>
          <div className="text-sm font-bold text-white">{currentRoomIndex + 1}/5</div>
        </div>
      </div>

      {/* Competitor warning */}
      {competitors.length > 0 && (
        <div className="mt-2 p-2 bg-red-500/30 border border-red-500/50 rounded-xl animate-pulse">
          <div className="flex items-center justify-center gap-2">
            <span className="text-red-400 font-bold text-sm">⚔️ {competitors.length} competitor{competitors.length > 1 ? 's' : ''} in room!</span>
            <div className="flex -space-x-2">
              {competitors.slice(0, 3).map(p => (
                <div key={p.id} className="w-6 h-6">
                  <AmongUsCharacter color={p.color} size={24} isAlive={true} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileHUD;
