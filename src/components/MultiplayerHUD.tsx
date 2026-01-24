'use client';

import React, { useState } from 'react';
import { MultiplayerPlayer, ChatMessage } from '@/lib/multiplayerTypes';
import { rooms } from '@/data/rooms';
import AmongUsCharacter from './AmongUsCharacter';
import MapView from './MapView';

interface MultiplayerHUDProps {
  players: MultiplayerPlayer[];
  currentPlayerId: string | null;
  currentRoomIndex: number;
  completedItems: string[];
  wrongAnswers: number;
  maxWrongAnswers: number;
  gameCode: string;
  chatMessages: ChatMessage[];
  onSendMessage: (message: string) => void;
}

export const MultiplayerHUD: React.FC<MultiplayerHUDProps> = ({
  players,
  currentPlayerId,
  currentRoomIndex,
  completedItems,
  wrongAnswers,
  maxWrongAnswers,
  gameCode,
  chatMessages,
  onSendMessage,
}) => {
  const [showMap, setShowMap] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState('');

  const currentPlayer = players.find(p => p.id === currentPlayerId);
  const currentRoom = rooms[currentRoomIndex];
  const totalItems = currentRoom?.items.length || 0;
  const completedCount = completedItems.length;

  const handleSendMessage = () => {
    if (chatInput.trim()) {
      onSendMessage(chatInput.trim());
      setChatInput('');
    }
  };

  return (
    <>
      <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
        {/* Current player info */}
        {currentPlayer && (
          <div className="flex items-center gap-2 bg-slate-800/80 backdrop-blur rounded-full pl-2 pr-4 py-2">
            <AmongUsCharacter color={currentPlayer.color} size={35} isAlive={currentPlayer.isAlive} />
            <div>
              <p className="font-bold text-white text-sm">{currentPlayer.name}</p>
              <p className="text-xs text-slate-400">Score: {currentPlayer.score}</p>
            </div>
          </div>
        )}

        {/* Game code */}
        <div className="flex items-center gap-2 bg-yellow-500/20 backdrop-blur rounded-full px-4 py-2">
          <span className="text-xs text-yellow-400">CODE:</span>
          <span className="font-bold text-yellow-400 tracking-wider">{gameCode}</span>
        </div>

        {/* Other players mini-view */}
        <div className="flex items-center gap-2 bg-slate-800/80 backdrop-blur rounded-full px-4 py-2">
          <span className="text-xs text-slate-400">Players:</span>
          <div className="flex -space-x-2">
            {players.slice(0, 4).map((player) => (
              <div
                key={player.id}
                className={`relative ${player.id === currentPlayerId ? 'ring-2 ring-yellow-400 rounded-full' : ''}`}
                title={`${player.name} - Room ${Math.min(player.currentRoomIndex + 1, 5)}`}
              >
                <AmongUsCharacter color={player.color} size={28} isAlive={player.isAlive} />
              </div>
            ))}
          </div>
          <button
            onClick={() => setShowMap(true)}
            className="ml-2 px-2 py-1 bg-slate-700 hover:bg-slate-600 rounded text-xs text-white transition-colors"
          >
            🗺️ Map
          </button>
        </div>

        {/* Room progress */}
        <div className="flex items-center gap-2 bg-slate-800/80 backdrop-blur rounded-full px-4 py-2">
          <span className="text-xs text-slate-400">Room:</span>
          <span className="text-white font-bold">{currentRoomIndex + 1}/5</span>
          <span className="text-lg">{currentRoom?.icon}</span>
        </div>

        {/* Items progress */}
        <div className="flex items-center gap-2 bg-slate-800/80 backdrop-blur rounded-full px-4 py-2">
          <span className="text-xs text-slate-400">Items:</span>
          <div className="flex gap-1">
            {currentRoom?.items.map((item) => (
              <div
                key={item.id}
                className={`w-5 h-5 rounded flex items-center justify-center text-xs ${
                  completedItems.includes(item.id)
                    ? 'bg-green-500/80'
                    : 'bg-slate-700'
                }`}
              >
                {completedItems.includes(item.id) ? '✓' : item.icon}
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
                className={`text-lg ${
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

        {/* Chat toggle */}
        <button
          onClick={() => setShowChat(!showChat)}
          className="flex items-center gap-2 bg-slate-800/80 backdrop-blur rounded-full px-4 py-2 hover:bg-slate-700 transition-colors"
        >
          <span>💬</span>
          {chatMessages.length > 0 && (
            <span className="w-2 h-2 bg-red-500 rounded-full" />
          )}
        </button>
      </div>

      {/* Chat Panel */}
      {showChat && (
        <div className="fixed right-4 top-20 w-80 bg-slate-900/95 backdrop-blur rounded-xl shadow-2xl border border-slate-700 z-40">
          <div className="flex items-center justify-between p-3 border-b border-slate-700">
            <h3 className="text-white font-bold">💬 Chat</h3>
            <button
              onClick={() => setShowChat(false)}
              className="text-slate-400 hover:text-white"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="h-64 overflow-y-auto p-3 space-y-2">
            {chatMessages.length === 0 ? (
              <p className="text-slate-500 text-sm text-center">No messages yet</p>
            ) : (
              chatMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`${
                    msg.playerId === currentPlayerId
                      ? 'text-right'
                      : 'text-left'
                  }`}
                >
                  <div
                    className={`inline-block px-3 py-2 rounded-lg max-w-[80%] ${
                      msg.playerId === currentPlayerId
                        ? 'bg-blue-600'
                        : 'bg-slate-700'
                    }`}
                  >
                    <p className="text-xs text-slate-300 mb-1">
                      {msg.playerName}
                    </p>
                    <p className="text-white text-sm">{msg.message}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-slate-700">
            <div className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type a message..."
                className="flex-1 px-3 py-2 bg-slate-700 rounded-lg text-white text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleSendMessage}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-white text-sm transition-colors"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Map View Modal */}
      <MapView
        players={players}
        currentPlayerId={currentPlayerId}
        isOpen={showMap}
        onClose={() => setShowMap(false)}
      />
    </>
  );
};

export default MultiplayerHUD;
