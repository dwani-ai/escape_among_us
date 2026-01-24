'use client';

import React from 'react';
import { useSound } from '@/lib/sounds';

interface SoundSettingsProps {
  compact?: boolean;
}

export const SoundSettings: React.FC<SoundSettingsProps> = ({ compact = false }) => {
  const { soundEnabled, musicEnabled, toggleSound, toggleMusic, playSound } = useSound();

  const handleToggleSound = () => {
    toggleSound();
    if (!soundEnabled) {
      // Play a sound to confirm it's enabled
      setTimeout(() => playSound('click'), 100);
    }
  };

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <button
          onClick={handleToggleSound}
          className={`p-2 rounded-lg transition-colors ${
            soundEnabled 
              ? 'bg-green-500/20 text-green-400' 
              : 'bg-slate-700 text-slate-500'
          }`}
          title={soundEnabled ? 'Sound On' : 'Sound Off'}
        >
          {soundEnabled ? '🔊' : '🔇'}
        </button>
        <button
          onClick={toggleMusic}
          className={`p-2 rounded-lg transition-colors ${
            musicEnabled 
              ? 'bg-purple-500/20 text-purple-400' 
              : 'bg-slate-700 text-slate-500'
          }`}
          title={musicEnabled ? 'Music On' : 'Music Off'}
        >
          {musicEnabled ? '🎵' : '🎵'}
          {!musicEnabled && <span className="absolute text-xs">✕</span>}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between p-3 rounded-xl border border-slate-600 bg-slate-800/50">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{soundEnabled ? '🔊' : '🔇'}</span>
          <div>
            <div className="font-medium text-white text-sm">Sound Effects</div>
            <div className="text-xs text-slate-400">Quiz sounds, combos, notifications</div>
          </div>
        </div>
        <button
          onClick={handleToggleSound}
          className={`relative w-14 h-7 rounded-full transition-colors duration-200 ${
            soundEnabled ? 'bg-green-500' : 'bg-slate-600'
          }`}
        >
          <div
            className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
              soundEnabled ? 'translate-x-8' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      <div className="flex items-center justify-between p-3 rounded-xl border border-slate-600 bg-slate-800/50">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🎵</span>
          <div>
            <div className="font-medium text-white text-sm">Background Music</div>
            <div className="text-xs text-slate-400">Ambient sounds per room theme</div>
          </div>
        </div>
        <button
          onClick={toggleMusic}
          className={`relative w-14 h-7 rounded-full transition-colors duration-200 ${
            musicEnabled ? 'bg-purple-500' : 'bg-slate-600'
          }`}
        >
          <div
            className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
              musicEnabled ? 'translate-x-8' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
    </div>
  );
};

export default SoundSettings;
