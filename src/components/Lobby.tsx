'use client';

import React, { useState, useEffect } from 'react';
import { PlayerColor } from '@/lib/types';
import { GameSession } from '@/lib/multiplayerTypes';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  Difficulty, 
  loadParentalSettings, 
  ParentalSettings,
  startSession 
} from '@/lib/gameSettings';
import AmongUsCharacter from './AmongUsCharacter';
import LanguageSelector from './LanguageSelector';
import Leaderboard from './Leaderboard';
import DifficultySelector from './DifficultySelector';
import ParentalControls from './ParentalControls';
import AchievementsGallery from './AchievementsGallery';
import SoundSettings from './SoundSettings';
import { checkDailyReward, PowerUpReward } from '@/lib/powerups';
import { getTotalAchievementPoints, getAchievementProgressPercent } from '@/lib/achievements';

export interface GameStartSettings {
  difficulty: Difficulty;
  practiceMode: boolean;
}

interface LobbyProps {
  isConnected: boolean;
  gameSession: GameSession | null;
  playerId: string | null;
  error: string | null;
  onCreateGame: (name: string, color: PlayerColor, settings: GameStartSettings) => void;
  onJoinGame: (code: string, name: string, color: PlayerColor) => void;
  onStartSinglePlayer: (name: string, color: PlayerColor, settings: GameStartSettings) => void;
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
  onStartSinglePlayer,
  onToggleReady,
  onStartGame,
  onLeaveGame,
}) => {
  const { t } = useLanguage();
  const [mode, setMode] = useState<'main' | 'single' | 'multi' | 'create' | 'join'>('main');
  const [playerName, setPlayerName] = useState('');
  const [selectedColor, setSelectedColor] = useState<PlayerColor>('red');
  const [gameCode, setGameCode] = useState('');
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showParentalControls, setShowParentalControls] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [dailyReward, setDailyReward] = useState<PowerUpReward | null>(null);
  const [achievementPoints, setAchievementPoints] = useState(0);
  const [achievementProgress, setAchievementProgress] = useState(0);
  
  // Game settings
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [practiceMode, setPracticeMode] = useState(false);
  const [parentalSettings, setParentalSettings] = useState<ParentalSettings | null>(null);

  // Load parental settings on mount
  useEffect(() => {
    setParentalSettings(loadParentalSettings());
  }, [showParentalControls]);

  // Check for daily reward and load achievement stats
  useEffect(() => {
    const reward = checkDailyReward();
    if (reward) {
      setDailyReward(reward);
    }
    setAchievementPoints(getTotalAchievementPoints());
    setAchievementProgress(getAchievementProgressPercent());
  }, []);

  // Apply parental restrictions
  useEffect(() => {
    if (parentalSettings) {
      // Force practice mode if set
      if (parentalSettings.practiceOnly) {
        setPracticeMode(true);
      }
      // Restrict max difficulty
      const difficultyOrder: Difficulty[] = ['easy', 'medium', 'hard'];
      const maxIndex = difficultyOrder.indexOf(parentalSettings.maxDifficulty);
      const currentIndex = difficultyOrder.indexOf(difficulty);
      if (currentIndex > maxIndex) {
        setDifficulty(parentalSettings.maxDifficulty);
      }
    }
  }, [parentalSettings, difficulty]);

  const isHost = gameSession?.hostId === playerId;
  const currentPlayer = gameSession?.players.find(p => p.id === playerId);
  const allReady = gameSession?.players.every(p => p.isReady) ?? false;
  const canStart = gameSession && gameSession.players.length >= gameSession.minPlayers && allReady;

  // Colors already taken in the session
  const takenColors = gameSession?.players.map(p => p.color) ?? [];

  const handleCreate = () => {
    if (playerName.trim()) {
      startSession();
      onCreateGame(playerName.trim(), selectedColor, { difficulty, practiceMode });
    }
  };

  const handleJoin = () => {
    if (playerName.trim() && gameCode.trim()) {
      startSession();
      onJoinGame(gameCode.trim(), playerName.trim(), selectedColor);
    }
  };

  const handleSinglePlayer = () => {
    if (playerName.trim()) {
      startSession();
      onStartSinglePlayer(playerName.trim(), selectedColor, { difficulty, practiceMode });
    }
  };

  // If in a game session, show lobby view
  if (gameSession) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-3 md:p-4">
        <div className="bg-slate-800/90 backdrop-blur-lg rounded-2xl md:rounded-3xl p-4 md:p-8 max-w-2xl w-full shadow-2xl border border-slate-700">
          {/* Game Code Display */}
          <div className="text-center mb-6 md:mb-8">
            <p className="text-slate-400 text-xs md:text-sm mb-2">{t.gameCode.toUpperCase()}</p>
            <div className="flex items-center justify-center gap-2">
              <h1 className="text-3xl md:text-5xl font-black text-yellow-400 tracking-[0.2em] md:tracking-[0.3em]">
                {gameSession.code}
              </h1>
              <button
                onClick={() => navigator.clipboard.writeText(gameSession.code)}
                className="p-2 bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-lg transition-colors text-lg"
                title="Copy code"
              >
                📋
              </button>
            </div>
            <p className="text-slate-500 text-xs md:text-sm mt-2">
              {t.shareCode}
            </p>
          </div>

          {/* Players Grid */}
          <div className="mb-6 md:mb-8">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <h2 className="text-white font-bold text-sm md:text-base">
                {t.players} ({gameSession.players.length}/{gameSession.maxPlayers})
              </h2>
              <span className="text-xs text-slate-500">
                {t.min}: {gameSession.minPlayers}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {/* Existing players */}
              {gameSession.players.map((player) => (
                <div
                  key={player.id}
                  className={`relative bg-slate-900/50 rounded-xl p-3 md:p-4 text-center ${
                    player.id === playerId ? 'ring-2 ring-yellow-400' : ''
                  }`}
                >
                  {player.id === gameSession.hostId && (
                    <span className="absolute top-2 right-2 text-yellow-400" title="Host">
                      👑
                    </span>
                  )}
                  <div className="flex justify-center mb-2">
                    <AmongUsCharacter color={player.color} size={50} />
                  </div>
                  <p className="text-white font-bold text-xs md:text-sm truncate">{player.name}</p>
                  <p className={`text-xs mt-1 ${player.isReady ? 'text-green-400' : 'text-slate-500'}`}>
                    {player.isReady ? `✓ ${t.ready}` : t.notReady}
                  </p>
                </div>
              ))}

              {/* Empty slots */}
              {[...Array(gameSession.maxPlayers - gameSession.players.length)].map((_, i) => (
                <div
                  key={`empty-${i}`}
                  className="bg-slate-900/30 rounded-xl p-3 md:p-4 text-center border-2 border-dashed border-slate-700"
                >
                  <div className="flex justify-center mb-2 opacity-30">
                    <AmongUsCharacter color="white" size={50} />
                  </div>
                  <p className="text-slate-600 text-xs md:text-sm">{t.waiting}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Ready / Start Buttons */}
          <div className="flex flex-col gap-3">
            <button
              onClick={onToggleReady}
              className={`w-full py-3 md:py-4 rounded-xl font-bold text-base md:text-lg transition-all duration-200 ${
                currentPlayer?.isReady
                  ? 'bg-green-600 hover:bg-green-500 text-white'
                  : 'bg-slate-700 hover:bg-slate-600 text-white'
              }`}
            >
              {currentPlayer?.isReady ? `✓ ${t.ready}!` : t.clickToReady}
            </button>

            {isHost && (
              <>
                <button
                  onClick={onStartGame}
                  disabled={!canStart}
                  className={`w-full py-3 md:py-4 rounded-xl font-bold text-base md:text-lg transition-all duration-200 ${
                    canStart
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white hover:scale-[1.02]'
                      : 'bg-slate-600 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  🚀 {t.startGame}
                </button>

                {!canStart && (
                  <p className="text-center text-xs text-slate-500">
                    {gameSession.players.length < gameSession.minPlayers
                      ? t.needPlayers.replace('{count}', String(gameSession.minPlayers))
                      : t.waitingForReady}
                  </p>
                )}
              </>
            )}

            <button
              onClick={onLeaveGame}
              className="w-full py-2 rounded-xl font-medium text-red-400 hover:bg-red-500/20 transition-colors text-sm"
            >
              {t.leaveGame}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main Start Screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Floating characters */}
        {colors.slice(0, 6).map((color, i) => (
          <div
            key={color}
            className="absolute animate-float opacity-20"
            style={{
              left: `${10 + i * 15}%`,
              top: `${15 + (i % 3) * 30}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${4 + i * 0.5}s`,
            }}
          >
            <AmongUsCharacter color={color} size={40} />
          </div>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Main Menu */}
        {mode === 'main' && (
          <div className="text-center">
            {/* Language Selector - Top Right */}
            <div className="absolute top-0 right-0 -mt-12">
              <LanguageSelector variant="compact" />
            </div>

            {/* Logo */}
            <div className="mb-8">
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <AmongUsCharacter color="red" size={120} />
                  <div className="absolute -top-2 -right-2 text-4xl animate-bounce">🔑</div>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 mb-2">
                {t.escape}
              </h1>
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-wider mb-2">
                {t.amongUs}
              </h2>
              <p className="text-slate-400 text-sm">
                {t.tagline}
              </p>
            </div>

            {/* Main Buttons */}
            <div className="space-y-4 mb-8">
              <button
                onClick={() => setMode('single')}
                className="w-full py-5 rounded-2xl font-bold text-xl bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-green-500/25"
              >
                <span className="mr-2">🎮</span>
                {t.singlePlayer}
              </button>
              
              <button
                onClick={() => setMode('multi')}
                disabled={!isConnected}
                className="w-full py-5 rounded-2xl font-bold text-xl bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-purple-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <span className="mr-2">👥</span>
                {t.multiplayer}
              </button>
            </div>

            {/* Connection status */}
            <div className={`flex items-center justify-center gap-2 text-sm ${
              isConnected ? 'text-green-400' : 'text-yellow-400'
            }`}>
              <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-yellow-400 animate-pulse'}`} />
              {isConnected ? t.online : t.connecting}
            </div>

            {/* Daily Reward Banner */}
            {dailyReward && (
              <div className="mt-4 p-3 bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border border-yellow-500/50 rounded-xl animate-bounce-in">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🎁</span>
                  <div>
                    <p className="text-yellow-400 font-bold text-sm">Daily Reward!</p>
                    <p className="text-white text-xs">You received: {dailyReward.type === 'shield' ? '🛡️ Shield' : dailyReward.type === 'freeHint' ? '💡 Free Hint' : '⏸️ Time Freeze'}</p>
                  </div>
                  <button 
                    onClick={() => setDailyReward(null)}
                    className="ml-auto text-slate-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}

            {/* Bottom buttons */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowLeaderboard(true)}
                className="py-3 rounded-xl font-bold text-sm bg-slate-800/80 hover:bg-slate-700/80 text-yellow-400 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] border border-slate-700"
              >
                <span className="mr-1">🏆</span>
                Leaderboard
              </button>
              <button
                onClick={() => setShowAchievements(true)}
                className="py-3 rounded-xl font-bold text-sm bg-slate-800/80 hover:bg-slate-700/80 text-purple-400 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] border border-slate-700"
              >
                <span className="mr-1">🏅</span>
                Achievements
                {achievementProgress > 0 && (
                  <span className="ml-1 text-xs text-slate-400">({achievementProgress}%)</span>
                )}
              </button>
            </div>

            {/* Settings row */}
            <div className="mt-3 flex gap-3 items-center justify-between">
              <SoundSettings compact />
              <button
                onClick={() => setShowParentalControls(true)}
                className="py-2 px-3 rounded-xl font-bold text-sm bg-slate-800/80 hover:bg-slate-700/80 text-slate-400 hover:text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] border border-slate-700"
                title="Parental Controls"
              >
                👨‍👩‍👧
              </button>
            </div>

            {/* Game features */}
            <div className="mt-6 grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-800/50 rounded-xl p-3">
                <div className="text-2xl mb-1">🏠</div>
                <div className="text-xs text-slate-400">{t.rooms}</div>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-3">
                <div className="text-2xl mb-1">❓</div>
                <div className="text-xs text-slate-400">{t.quizPuzzles}</div>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-3">
                <div className="text-2xl mb-1">⚔️</div>
                <div className="text-xs text-slate-400">{t.faceOffs}</div>
              </div>
            </div>
          </div>
        )}

        {/* Leaderboard Modal */}
        {showLeaderboard && (
          <Leaderboard onClose={() => setShowLeaderboard(false)} />
        )}

        {/* Parental Controls Modal */}
        {showParentalControls && (
          <ParentalControls onClose={() => setShowParentalControls(false)} />
        )}

        {/* Achievements Gallery Modal */}
        {showAchievements && (
          <AchievementsGallery onClose={() => setShowAchievements(false)} />
        )}

        {/* Single Player Setup */}
        {mode === 'single' && (
          <div className="bg-slate-800/90 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-slate-700">
            <button
              onClick={() => setMode('main')}
              className="text-slate-400 hover:text-white transition-colors text-sm mb-4 flex items-center gap-1"
            >
              ← {t.back}
            </button>

            <h2 className="text-2xl font-bold text-white text-center mb-6">{t.singlePlayerTitle}</h2>

            <div className="flex justify-center mb-6">
              <AmongUsCharacter color={selectedColor} size={100} />
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  {t.yourName}
                </label>
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder={t.enterName}
                  maxLength={10}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 text-lg"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  {t.chooseColor}
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`p-2 rounded-xl transition-all duration-200 ${
                        selectedColor === color
                          ? 'bg-slate-600 ring-2 ring-white scale-110'
                          : 'bg-slate-700 hover:bg-slate-600 active:scale-95'
                      }`}
                    >
                      <AmongUsCharacter color={color} size={32} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty & Practice Mode */}
              <div className="pt-2 border-t border-slate-700">
                <DifficultySelector
                  selected={difficulty}
                  onSelect={setDifficulty}
                  practiceMode={practiceMode}
                  onPracticeModeChange={(enabled) => {
                    if (parentalSettings?.practiceOnly) return; // Can't disable if forced
                    setPracticeMode(enabled);
                  }}
                  maxDifficulty={parentalSettings?.maxDifficulty || 'hard'}
                />
              </div>

              <button
                onClick={handleSinglePlayer}
                disabled={!playerName.trim()}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 mt-4 ${
                  playerName.trim()
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white hover:scale-[1.02] active:scale-[0.98]'
                    : 'bg-slate-600 text-slate-400 cursor-not-allowed'
                }`}
              >
                {practiceMode ? '📚' : '🚀'} {practiceMode ? t.startPractice || 'Start Practice' : t.startGame}
              </button>
            </div>
          </div>
        )}

        {/* Multiplayer Menu */}
        {mode === 'multi' && (
          <div className="bg-slate-800/90 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-slate-700">
            <button
              onClick={() => setMode('main')}
              className="text-slate-400 hover:text-white transition-colors text-sm mb-4 flex items-center gap-1"
            >
              ← {t.back}
            </button>

            <h2 className="text-2xl font-bold text-white text-center mb-2">{t.multiplayerTitle}</h2>
            <p className="text-slate-400 text-sm text-center mb-6">{t.multiplayerDesc}</p>

            {error && (
              <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            <div className="space-y-4">
              <button
                onClick={() => setMode('create')}
                className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span className="mr-2">✨</span>
                {t.createGame}
              </button>
              
              <button
                onClick={() => setMode('join')}
                className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span className="mr-2">🔗</span>
                {t.joinGame}
              </button>
            </div>

            <div className="mt-6 p-4 bg-slate-900/50 rounded-xl">
              <h3 className="text-white font-bold text-sm mb-2">{t.multiplayerFeatures}</h3>
              <ul className="text-slate-400 text-xs space-y-1">
                <li>• {t.feature1}</li>
                <li>• {t.feature2}</li>
                <li>• {t.feature3}</li>
                <li>• {t.feature4}</li>
              </ul>
            </div>
          </div>
        )}

        {/* Create Game Form */}
        {mode === 'create' && (
          <div className="bg-slate-800/90 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-slate-700">
            <button
              onClick={() => setMode('multi')}
              className="text-slate-400 hover:text-white transition-colors text-sm mb-4 flex items-center gap-1"
            >
              ← {t.back}
            </button>

            <h2 className="text-2xl font-bold text-white text-center mb-6">{t.createGame}</h2>

            <div className="flex justify-center mb-6">
              <AmongUsCharacter color={selectedColor} size={100} />
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  {t.yourName}
                </label>
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder={t.enterName}
                  maxLength={10}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  {t.chooseColor}
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`p-2 rounded-xl transition-all duration-200 ${
                        selectedColor === color
                          ? 'bg-slate-600 ring-2 ring-white scale-110'
                          : 'bg-slate-700 hover:bg-slate-600 active:scale-95'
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
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 mt-4 ${
                  playerName.trim() && isConnected
                    ? 'bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white hover:scale-[1.02] active:scale-[0.98]'
                    : 'bg-slate-600 text-slate-400 cursor-not-allowed'
                }`}
              >
                {t.createGameRoom}
              </button>
            </div>
          </div>
        )}

        {/* Join Game Form */}
        {mode === 'join' && (
          <div className="bg-slate-800/90 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-slate-700">
            <button
              onClick={() => setMode('multi')}
              className="text-slate-400 hover:text-white transition-colors text-sm mb-4 flex items-center gap-1"
            >
              ← {t.back}
            </button>

            <h2 className="text-2xl font-bold text-white text-center mb-6">{t.joinGame}</h2>

            <div className="flex justify-center mb-6">
              <AmongUsCharacter color={selectedColor} size={100} />
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  {t.gameCode}
                </label>
                <input
                  type="text"
                  value={gameCode}
                  onChange={(e) => setGameCode(e.target.value.toUpperCase())}
                  placeholder="ABCDEF"
                  maxLength={6}
                  className="w-full px-4 py-4 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-center text-3xl tracking-[0.4em] uppercase font-mono"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  {t.yourName}
                </label>
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder={t.enterName}
                  maxLength={10}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  {t.chooseColor}
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      disabled={takenColors.includes(color)}
                      className={`p-2 rounded-xl transition-all duration-200 ${
                        selectedColor === color
                          ? 'bg-slate-600 ring-2 ring-white scale-110'
                          : takenColors.includes(color)
                          ? 'bg-slate-800 opacity-30 cursor-not-allowed'
                          : 'bg-slate-700 hover:bg-slate-600 active:scale-95'
                      }`}
                    >
                      <AmongUsCharacter color={color} size={32} />
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleJoin}
                disabled={!playerName.trim() || gameCode.length !== 6 || !isConnected}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 mt-4 ${
                  playerName.trim() && gameCode.length === 6 && isConnected
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white hover:scale-[1.02] active:scale-[0.98]'
                    : 'bg-slate-600 text-slate-400 cursor-not-allowed'
                }`}
              >
                {t.joinGame}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Lobby;
