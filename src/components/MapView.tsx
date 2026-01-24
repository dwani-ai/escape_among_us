'use client';

import React, { useState } from 'react';
import { MultiplayerPlayer } from '@/lib/multiplayerTypes';
import { rooms } from '@/data/rooms';
import AmongUsCharacter from './AmongUsCharacter';

interface MapViewProps {
  players: MultiplayerPlayer[];
  currentPlayerId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export const MapView: React.FC<MapViewProps> = ({
  players,
  currentPlayerId,
  isOpen,
  onClose,
}) => {
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null);

  if (!isOpen) return null;

  // Group players by their current room
  const playersByRoom: Record<number, MultiplayerPlayer[]> = {};
  players.forEach(player => {
    const roomIdx = player.currentRoomIndex;
    if (!playersByRoom[roomIdx]) {
      playersByRoom[roomIdx] = [];
    }
    playersByRoom[roomIdx].push(player);
  });

  // Get finished players (room index >= 5)
  const finishedPlayers = players.filter(p => p.currentRoomIndex >= 5);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="relative bg-slate-900/95 rounded-2xl p-6 max-w-4xl w-full mx-4 shadow-2xl border border-slate-700 max-h-[90vh] overflow-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 bg-slate-700 hover:bg-slate-600 rounded-full flex items-center justify-center text-white font-bold text-xl transition-colors"
        >
          ×
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">🗺️ Game Map</h2>
          <p className="text-slate-400 text-sm">
            Track all players across rooms • {players.length} player{players.length !== 1 ? 's' : ''} in session
          </p>
        </div>

        {/* Map Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {rooms.map((room, index) => {
            const roomPlayers = playersByRoom[index] || [];
            const isCurrentPlayerHere = roomPlayers.some(p => p.id === currentPlayerId);

            return (
              <div
                key={room.id}
                onClick={() => setSelectedRoom(selectedRoom === index ? null : index)}
                className={`relative p-4 rounded-xl cursor-pointer transition-all duration-300 ${
                  isCurrentPlayerHere
                    ? 'ring-2 ring-yellow-400 bg-gradient-to-br ' + room.backgroundGradient
                    : 'bg-slate-800/50 hover:bg-slate-800'
                } ${selectedRoom === index ? 'scale-105 z-10' : ''}`}
              >
                {/* Room header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{room.icon}</span>
                    <div>
                      <h3 className="text-white font-bold text-sm">{room.name}</h3>
                      <p className="text-xs text-slate-400">Room {index + 1}</p>
                    </div>
                  </div>
                  <span className="bg-slate-700 px-2 py-1 rounded-full text-xs text-white">
                    {roomPlayers.length} 👤
                  </span>
                </div>

                {/* Players in room */}
                <div className="flex flex-wrap gap-2 min-h-[60px]">
                  {roomPlayers.length > 0 ? (
                    roomPlayers.map((player) => (
                      <div
                        key={player.id}
                        className={`relative group ${
                          player.id === currentPlayerId ? 'animate-pulse' : ''
                        }`}
                      >
                        <AmongUsCharacter
                          color={player.color}
                          size={40}
                          isAlive={player.isAlive}
                        />
                        {/* Player tooltip */}
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 hidden group-hover:block z-20">
                          <div className="bg-black px-2 py-1 rounded text-xs text-white whitespace-nowrap">
                            {player.name}
                            {player.id === currentPlayerId && ' (You)'}
                          </div>
                        </div>
                        {/* You indicator */}
                        {player.id === currentPlayerId && (
                          <span className="absolute -top-1 -right-1 text-xs">⭐</span>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-slate-600 text-xs">No players</p>
                  )}
                </div>

                {/* Room items progress (if expanded) */}
                {selectedRoom === index && (
                  <div className="mt-3 pt-3 border-t border-slate-700">
                    <p className="text-xs text-slate-400 mb-2">Items in this room:</p>
                    <div className="flex gap-2">
                      {room.items.map((item) => (
                        <span key={item.id} className="text-xl" title={item.name}>
                          {item.icon}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Finished players section */}
        {finishedPlayers.length > 0 && (
          <div className="mt-6 p-4 bg-green-900/30 rounded-xl border border-green-500/30">
            <h3 className="text-green-400 font-bold mb-3 flex items-center gap-2">
              🏆 Escaped!
            </h3>
            <div className="flex flex-wrap gap-4">
              {finishedPlayers.map((player) => (
                <div key={player.id} className="flex items-center gap-2 bg-green-900/50 px-3 py-2 rounded-lg">
                  <AmongUsCharacter color={player.color} size={30} />
                  <div>
                    <p className="text-white text-sm font-bold">{player.name}</p>
                    <p className="text-green-400 text-xs">Score: {player.score}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="text-yellow-400">⭐</span>
            <span>You</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-400/50 ring-2 ring-yellow-400" />
            <span>Your current room</span>
          </div>
          <div className="flex items-center gap-2">
            <span>💀</span>
            <span>Ejected player</span>
          </div>
        </div>

        {/* Player Leaderboard */}
        <div className="mt-6 p-4 bg-slate-800/50 rounded-xl">
          <h3 className="text-white font-bold mb-3">📊 Leaderboard</h3>
          <div className="space-y-2">
            {[...players]
              .sort((a, b) => b.score - a.score)
              .map((player, index) => (
                <div
                  key={player.id}
                  className={`flex items-center justify-between p-2 rounded-lg ${
                    player.id === currentPlayerId
                      ? 'bg-yellow-500/20'
                      : 'bg-slate-700/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : ''}
                    </span>
                    <AmongUsCharacter color={player.color} size={25} isAlive={player.isAlive} />
                    <span className="text-white text-sm">
                      {player.name}
                      {player.id === currentPlayerId && ' (You)'}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-yellow-400 font-bold">{player.score}</p>
                    <p className="text-xs text-slate-500">
                      Room {Math.min(player.currentRoomIndex + 1, 5)}/5
                      {player.currentRoomIndex >= 5 && ' ✓'}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapView;
