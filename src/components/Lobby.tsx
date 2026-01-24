'use client';

import React, { useState } from 'react';
import { PlayerColor } from '@/lib/types';
import { GameSession } from '@/lib/multiplayerTypes';
import AmongUsCharacter from './AmongUsCharacter';

interface LobbyProps {
  isConnected: boolean;
  gameSession: GameSession | null;
  playerId: string | null;
  error: string | null;
  onCreateGame: (name: string, color: PlayerColor) => void;
  onJoinGame: (code: string, name: string, color: PlayerColor) => void;
  onToggleReady: () => void;
  onStartGame: () => void;
  onLeaveGame: () => void;
}

const colors: PlayerColor[] = [
  'red', 'blue', 'green', 'pink', 'orange', 'yellow', 'cyan', 'purple', 'lime', 'white'
];

export const Lobby: React.FC<LobbyProps> = ({
  isConnected,
  gameSession,
  playerId,
  error,
  onCreateGame,
  onJoinGame,
  onToggleReady,
  onStartGame,
  onLeaveGame,
}) => {
  const [mode, setMode] = useState<'select' | 'create' | 'join'>('select');
  const [playerName, setPlayerName] = useState('');
  const [selectedColor, setSelectedColor] = useState<PlayerColor>('red');
  const [gameCode, setGameCode] = useState('');

  const isHost = gameSession?.hostId === playerId;
  const currentPlayer = gameSession?.players.find(p => p.id === playerId);
  const allReady = gameSession?.players.every(p => p.isReady) ?? false;
  const canStart = gameSession && gameSession.players.length >= gameSession.minPlayers && allReady;

  // Colors already taken in the session
  const takenColors = gameSession?.players.map(p => p.color) ?? [];

  const handleCreate = () => {
    if (playerName.trim()) {
      onCreateGame(playerName.trim(), selectedColor);
    }
  };

  const handleJoin = () => {
    if (playerName.trim() && gameCode.trim()) {
      onJoinGame(gameCode.trim(), playerName.trim(), selectedColor);
    }
  };

  // If in a game session, show lobby view
  if (gameSession) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-3 md:p-4">
        <div className="bg-slate-800/90 backdrop-blur-lg rounded-2xl md:rounded-3xl p-4 md:p-8 max-w-2xl w-full shadow-2xl border border-slate-700">
          {/* Game Code Display - Larger and more prominent on mobile */}
          <div className="text-center mb-6 md:mb-8">
            <p className="text-slate-400 text-xs md:text-sm mb-2">GAME CODE</p>
            <div className="flex items-center justify-center gap-2">
              <h1 className="text-3xl md:text-5xl font-black text-yellow-400 tracking-[0.2em] md:tracking-[0.3em]">
                {gameSession.code}
              </h1>
              <button
                onClick={() => navigator.clipboard.writeText(gameSession.code)}
                className="p-2 md:p-2 bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-lg transition-colors text-lg md:text-base"
                title="Copy code"
              >
                📋
              </button>
            </div>
            <p className="text-slate-500 text-xs md:text-sm mt-2">
              Share this code with friends!
            </p>
          </div>

          {/* Players Grid */}
          <div className="mb-6 md:mb-8">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <h2 className="text-white font-bold text-sm md:text-base">
                Players ({gameSession.players.length}/{gameSession.maxPlayers})
              </h2>
              <span className="text-xs text-slate-500">
                Min: {gameSession.minPlayers}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {/* Existing players */}
              {gameSession.players.map((player) => (
                <div
                  key={player.id}
                  className={`relative bg-slate-900/50 rounded-xl p-4 text-center ${
                    player.id === playerId ? 'ring-2 ring-yellow-400' : ''
                  }`}
                >
                  {player.id === gameSession.hostId && (
                    <span className="absolute top-2 right-2 text-yellow-400" title="Host">
                      👑
                    </span>
                  )}
                  <div className="flex justify-center mb-2">
                    <AmongUsCharacter color={player.color} size={60} />
                  </div>
                  <p className="text-white font-bold text-sm truncate">{player.name}</p>
                  <p className={`text-xs mt-1 ${player.isReady ? 'text-green-400' : 'text-slate-500'}`}>
                    {player.isReady ? '✓ Ready' : 'Not Ready'}
                  </p>
                </div>
              ))}

              {/* Empty slots */}
              {[...Array(gameSession.maxPlayers - gameSession.players.length)].map((_, i) => (
                <div
                  key={`empty-${i}`}
                  className="bg-slate-900/30 rounded-xl p-4 text-center border-2 border-dashed border-slate-700"
                >
                  <div className="flex justify-center mb-2 opacity-30">
                    <AmongUsCharacter color="white" size={60} />
                  </div>
                  <p className="text-slate-600 text-sm">Waiting...</p>
                </div>
              ))}
            </div>
          </div>

          {/* Ready / Start Buttons */}
          <div className="flex flex-col gap-4">
            {!isHost && (
              <button
                onClick={onToggleReady}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 ${
                  currentPlayer?.isReady
                    ? 'bg-green-600 hover:bg-green-500 text-white'
                    : 'bg-slate-700 hover:bg-slate-600 text-white'
                }`}
              >
                {currentPlayer?.isReady ? '✓ Ready!' : 'Click to Ready Up'}
              </button>
            )}

            {isHost && (
              <>
                <button
                  onClick={onToggleReady}
                  className={`w-full py-3 rounded-xl font-bold transition-all duration-200 ${
                    currentPlayer?.isReady
                      ? 'bg-green-600 hover:bg-green-500 text-white'
                      : 'bg-slate-700 hover:bg-slate-600 text-white'
                  }`}
                >
                  {currentPlayer?.isReady ? '✓ Ready!' : 'Click to Ready Up'}
                </button>

                <button
                  onClick={onStartGame}
                  disabled={!canStart}
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 ${
                    canStart
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white hover:scale-105'
                      : 'bg-slate-600 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  🚀 Start Game
                </button>

                {!canStart && (
                  <p className="text-center text-xs text-slate-500">
                    {gameSession.players.length < gameSession.minPlayers
                      ? `Need at least ${gameSession.minPlayers} player(s)`
                      : 'Waiting for all players to be ready'}
                  </p>
                )}
              </>
            )}

            <button
              onClick={onLeaveGame}
              className="w-full py-2 rounded-xl font-medium text-red-400 hover:bg-red-500/20 transition-colors"
            >
              Leave Game
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Mode selection / Create / Join screens
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      {/* Floating characters background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {colors.map((color, i) => (
          <div
            key={color}
            className="absolute animate-float opacity-15"
            style={{
              left: `${5 + (i % 5) * 20}%`,
              top: `${5 + Math.floor(i / 5) * 45}%`,
              animationDelay: `${i * 0.3}s`,
            }}
          >
            <AmongUsCharacter color={color} size={50} />
          </div>
        ))}
      </div>

      <div className="relative z-10 bg-slate-800/90 backdrop-blur-lg rounded-3xl p-8 max-w-md w-full shadow-2xl border border-slate-700">
        {/* Title */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 mb-1">
            ESCAPE
          </h1>
          <h2 className="text-4xl font-black text-white tracking-wider">
            AMONG US
          </h2>
          <p className="text-slate-400 mt-2 text-sm">
            Multiplayer Escape Room
          </p>
        </div>

        {/* Connection status */}
        <div className={`flex items-center justify-center gap-2 mb-6 text-sm ${
          isConnected ? 'text-green-400' : 'text-red-400'
        }`}>
          <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`} />
          {isConnected ? 'Connected to server' : 'Connecting...'}
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* Mode Selection */}
        {mode === 'select' && (
          <div className="space-y-4">
            <button
              onClick={() => setMode('create')}
              disabled={!isConnected}
              className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              🎮 Create Game
            </button>
            <button
              onClick={() => setMode('join')}
              disabled={!isConnected}
              className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              🔗 Join Game
            </button>
          </div>
        )}

        {/* Create Game Form */}
        {mode === 'create' && (
          <div className="space-y-4">
            <button
              onClick={() => setMode('select')}
              className="text-slate-400 hover:text-white transition-colors text-sm"
            >
              ← Back
            </button>

            <div className="flex justify-center mb-4">
              <AmongUsCharacter color={selectedColor} size={100} />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Your Name
              </label>
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Enter your name..."
                maxLength={10}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Choose Color
              </label>
              <div className="grid grid-cols-5 gap-2">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      selectedColor === color
                        ? 'bg-slate-600 ring-2 ring-white scale-110'
                        : 'bg-slate-700 hover:bg-slate-600'
                    }`}
                  >
                    <AmongUsCharacter color={color} size={32} />
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleCreate}
              disabled={!playerName.trim() || !isConnected}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 ${
                playerName.trim() && isConnected
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white hover:scale-105'
                  : 'bg-slate-600 text-slate-400 cursor-not-allowed'
              }`}
            >
              Create Game
            </button>
          </div>
        )}

        {/* Join Game Form */}
        {mode === 'join' && (
          <div className="space-y-4">
            <button
              onClick={() => setMode('select')}
              className="text-slate-400 hover:text-white transition-colors text-sm"
            >
              ← Back
            </button>

            <div className="flex justify-center mb-4">
              <AmongUsCharacter color={selectedColor} size={100} />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Game Code
              </label>
              <input
                type="text"
                value={gameCode}
                onChange={(e) => setGameCode(e.target.value.toUpperCase())}
                placeholder="Enter 6-letter code..."
                maxLength={6}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-center text-2xl tracking-[0.3em] uppercase"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Your Name
              </label>
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Enter your name..."
                maxLength={10}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Choose Color
              </label>
              <div className="grid grid-cols-5 gap-2">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    disabled={takenColors.includes(color)}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      selectedColor === color
                        ? 'bg-slate-600 ring-2 ring-white scale-110'
                        : takenColors.includes(color)
                        ? 'bg-slate-800 opacity-30 cursor-not-allowed'
                        : 'bg-slate-700 hover:bg-slate-600'
                    }`}
                  >
                    <AmongUsCharacter color={color} size={32} />
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleJoin}
              disabled={!playerName.trim() || !gameCode.trim() || !isConnected}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 ${
                playerName.trim() && gameCode.trim() && isConnected
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white hover:scale-105'
                  : 'bg-slate-600 text-slate-400 cursor-not-allowed'
              }`}
            >
              Join Game
            </button>
          </div>
        )}

        {/* Game info */}
        <div className="mt-6 pt-6 border-t border-slate-700">
          <p className="text-xs text-slate-500 text-center">
            1-4 players • 5 themed rooms • Random room order per player
          </p>
        </div>
      </div>
    </div>
  );
};

export default Lobby;
