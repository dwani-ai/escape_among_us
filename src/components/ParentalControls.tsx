'use client';

import React, { useState, useEffect } from 'react';
import { 
  ParentalSettings, 
  defaultParentalSettings, 
  loadParentalSettings, 
  saveParentalSettings,
  roomCategories,
  Difficulty,
  loadAllProgress,
  PlayerProgress,
} from '@/lib/gameSettings';

interface ParentalControlsProps {
  onClose: () => void;
}

const PIN_CODE = '1234'; // Simple PIN - in real app would be configurable

export const ParentalControls: React.FC<ParentalControlsProps> = ({ onClose }) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [settings, setSettings] = useState<ParentalSettings>(defaultParentalSettings);
  const [activeTab, setActiveTab] = useState<'settings' | 'progress'>('settings');
  const [allProgress, setAllProgress] = useState<Record<string, PlayerProgress>>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSettings(loadParentalSettings());
    setAllProgress(loadAllProgress());
  }, []);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === PIN_CODE) {
      setIsUnlocked(true);
      setPinError(false);
    } else {
      setPinError(true);
      setPin('');
    }
  };

  const handleSave = () => {
    saveParentalSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggleCategory = (categoryId: string) => {
    setSettings(prev => ({
      ...prev,
      enabledCategories: prev.enabledCategories.includes(categoryId)
        ? prev.enabledCategories.filter(c => c !== categoryId)
        : [...prev.enabledCategories, categoryId],
    }));
  };

  const timeLimitOptions = [
    { value: 0, label: 'No Limit' },
    { value: 15, label: '15 minutes' },
    { value: 30, label: '30 minutes' },
    { value: 45, label: '45 minutes' },
    { value: 60, label: '1 hour' },
    { value: 90, label: '1.5 hours' },
    { value: 120, label: '2 hours' },
  ];

  const difficultyOptions: { value: Difficulty; label: string }[] = [
    { value: 'easy', label: '🌟 Easy Only' },
    { value: 'medium', label: '⭐ Up to Medium' },
    { value: 'hard', label: '🔥 All Difficulties' },
  ];

  // PIN Entry Screen
  if (!isUnlocked) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
        <div className="bg-slate-900 rounded-2xl p-6 max-w-sm w-full border-2 border-slate-700">
          <div className="text-center mb-6">
            <span className="text-4xl mb-2 block">🔒</span>
            <h2 className="text-xl font-bold text-white">Parental Controls</h2>
            <p className="text-slate-400 text-sm mt-1">Enter PIN to access settings</p>
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <div>
              <input
                type="password"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={4}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter 4-digit PIN"
                className={`w-full px-4 py-3 text-center text-2xl tracking-widest bg-slate-800 border-2 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                  pinError ? 'border-red-500' : 'border-slate-600'
                }`}
              />
              {pinError && (
                <p className="text-red-400 text-sm text-center mt-2">
                  Incorrect PIN. Please try again.
                </p>
              )}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-3 bg-slate-700 text-white rounded-xl hover:bg-slate-600 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={pin.length !== 4}
                className="flex-1 px-4 py-3 bg-cyan-600 text-white rounded-xl hover:bg-cyan-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Unlock
              </button>
            </div>
          </form>

          <p className="text-slate-500 text-xs text-center mt-4">
            Default PIN: 1234
          </p>
        </div>
      </div>
    );
  }

  // Main Settings Screen
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
      <div className="bg-slate-900 rounded-2xl max-w-lg w-full border-2 border-slate-700 max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">👨‍👩‍👧</span>
            <h2 className="text-xl font-bold text-white">Parental Controls</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700"
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-700">
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              activeTab === 'settings'
                ? 'text-cyan-400 border-b-2 border-cyan-400'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            ⚙️ Settings
          </button>
          <button
            onClick={() => setActiveTab('progress')}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              activeTab === 'progress'
                ? 'text-cyan-400 border-b-2 border-cyan-400'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            📊 Progress
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {activeTab === 'settings' ? (
            <div className="space-y-6">
              {/* Session Time Limit */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  ⏰ Session Time Limit
                </label>
                <select
                  value={settings.sessionTimeLimitMinutes}
                  onChange={(e) => setSettings(prev => ({ 
                    ...prev, 
                    sessionTimeLimitMinutes: parseInt(e.target.value) 
                  }))}
                  className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                  {timeLimitOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                <p className="text-slate-500 text-xs mt-1">
                  Game will pause when time limit is reached
                </p>
              </div>

              {/* Max Difficulty */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  🎯 Maximum Difficulty
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {difficultyOptions.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => setSettings(prev => ({ ...prev, maxDifficulty: opt.value }))}
                      className={`px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                        settings.maxDifficulty === opt.value
                          ? 'bg-cyan-600 text-white'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Force Practice Mode */}
              <div className="flex items-center justify-between p-3 rounded-xl border border-slate-600 bg-slate-800/50">
                <div>
                  <div className="font-medium text-white text-sm">📚 Practice Mode Only</div>
                  <div className="text-xs text-slate-400">Always play in learning mode</div>
                </div>
                <button
                  onClick={() => setSettings(prev => ({ ...prev, practiceOnly: !prev.practiceOnly }))}
                  className={`relative w-14 h-7 rounded-full transition-colors duration-200 ${
                    settings.practiceOnly ? 'bg-cyan-500' : 'bg-slate-600'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
                      settings.practiceOnly ? 'translate-x-8' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Question Categories */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  📂 Enabled Question Categories
                </label>
                <div className="space-y-2">
                  {roomCategories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => toggleCategory(cat.id)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all ${
                        settings.enabledCategories.includes(cat.id)
                          ? 'border-green-500/50 bg-green-500/10'
                          : 'border-slate-600 bg-slate-800/50'
                      }`}
                    >
                      <span className="text-xl">{cat.emoji}</span>
                      <span className={`flex-1 text-left text-sm ${
                        settings.enabledCategories.includes(cat.id) ? 'text-white' : 'text-slate-400'
                      }`}>
                        {cat.name}
                      </span>
                      <span className={`text-lg ${
                        settings.enabledCategories.includes(cat.id) ? 'text-green-400' : 'text-slate-600'
                      }`}>
                        {settings.enabledCategories.includes(cat.id) ? '✓' : '○'}
                      </span>
                    </button>
                  ))}
                </div>
                {settings.enabledCategories.length === 0 && (
                  <p className="text-amber-400 text-xs mt-2">
                    ⚠️ At least one category must be enabled
                  </p>
                )}
              </div>
            </div>
          ) : (
            // Progress Tab
            <div className="space-y-4">
              {Object.keys(allProgress).length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  <span className="text-4xl block mb-2">📊</span>
                  <p>No game progress recorded yet</p>
                  <p className="text-sm mt-1">Play some games to see stats here!</p>
                </div>
              ) : (
                Object.values(allProgress).map(progress => (
                  <div key={progress.playerId} className="p-4 rounded-xl border border-slate-700 bg-slate-800/50">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white font-bold">
                        {progress.playerId.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-medium text-white">{progress.playerId}</div>
                        <div className="text-xs text-slate-400">
                          Last played: {progress.lastPlayed ? new Date(progress.lastPlayed).toLocaleDateString() : 'Never'}
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="p-2 rounded-lg bg-slate-900/50">
                        <div className="text-lg font-bold text-cyan-400">{progress.totalGamesPlayed}</div>
                        <div className="text-xs text-slate-400">Games</div>
                      </div>
                      <div className="p-2 rounded-lg bg-slate-900/50">
                        <div className="text-lg font-bold text-green-400">
                          {progress.totalQuestionsAnswered > 0 
                            ? Math.round((progress.totalCorrectAnswers / progress.totalQuestionsAnswered) * 100) 
                            : 0}%
                        </div>
                        <div className="text-xs text-slate-400">Accuracy</div>
                      </div>
                      <div className="p-2 rounded-lg bg-slate-900/50">
                        <div className="text-lg font-bold text-yellow-400">{progress.escapeCount}</div>
                        <div className="text-xs text-slate-400">Escapes</div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {activeTab === 'settings' && (
          <div className="p-4 border-t border-slate-700 flex gap-2">
            <button
              onClick={() => {
                setSettings(defaultParentalSettings);
              }}
              className="px-4 py-2 bg-slate-700 text-white rounded-xl hover:bg-slate-600 transition-colors text-sm"
            >
              Reset Defaults
            </button>
            <button
              onClick={handleSave}
              className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all ${
                saved
                  ? 'bg-green-600 text-white'
                  : 'bg-cyan-600 text-white hover:bg-cyan-500'
              }`}
            >
              {saved ? '✓ Saved!' : 'Save Changes'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ParentalControls;
