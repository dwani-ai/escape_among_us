'use client';

import React from 'react';
import { Difficulty, difficultyPresets } from '@/lib/gameSettings';
import { useLanguage } from '@/contexts/LanguageContext';

interface DifficultySelectorProps {
  selected: Difficulty;
  onSelect: (difficulty: Difficulty) => void;
  practiceMode: boolean;
  onPracticeModeChange: (enabled: boolean) => void;
  maxDifficulty?: Difficulty;
}

const difficultyOrder: Difficulty[] = ['easy', 'medium', 'hard'];

export const DifficultySelector: React.FC<DifficultySelectorProps> = ({
  selected,
  onSelect,
  practiceMode,
  onPracticeModeChange,
  maxDifficulty = 'hard',
}) => {
  const { t } = useLanguage();
  
  const maxIndex = difficultyOrder.indexOf(maxDifficulty);
  const availableDifficulties = difficultyOrder.slice(0, maxIndex + 1);

  return (
    <div className="space-y-4">
      {/* Difficulty selection */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          {t.selectDifficulty || 'Select Difficulty'}
        </label>
        <div className="grid grid-cols-3 gap-2">
          {availableDifficulties.map((diff) => {
            const preset = difficultyPresets[diff];
            const isSelected = selected === diff;
            
            return (
              <button
                key={diff}
                onClick={() => onSelect(diff)}
                className={`relative p-3 rounded-xl border-2 transition-all duration-200 ${
                  isSelected
                    ? diff === 'easy'
                      ? 'border-green-500 bg-green-500/20 shadow-lg shadow-green-500/20'
                      : diff === 'medium'
                      ? 'border-yellow-500 bg-yellow-500/20 shadow-lg shadow-yellow-500/20'
                      : 'border-red-500 bg-red-500/20 shadow-lg shadow-red-500/20'
                    : 'border-slate-600 bg-slate-800/50 hover:border-slate-500'
                }`}
              >
                <div className="text-2xl mb-1">{preset.emoji}</div>
                <div className={`font-bold text-sm ${
                  isSelected 
                    ? diff === 'easy' ? 'text-green-400' 
                      : diff === 'medium' ? 'text-yellow-400' 
                      : 'text-red-400'
                    : 'text-white'
                }`}>
                  {preset.name}
                </div>
                <div className="text-xs text-slate-400">{preset.ageRange}</div>
                {isSelected && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center">
                    <span className="text-green-500 text-xs">✓</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Difficulty details */}
      <div className={`p-3 rounded-xl border ${
        selected === 'easy' 
          ? 'border-green-500/30 bg-green-500/10' 
          : selected === 'medium' 
          ? 'border-yellow-500/30 bg-yellow-500/10'
          : 'border-red-500/30 bg-red-500/10'
      }`}>
        <p className="text-slate-300 text-sm mb-2">
          {difficultyPresets[selected].description}
        </p>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="px-2 py-1 bg-slate-700/50 rounded-full text-slate-300">
            {difficultyPresets[selected].timerSeconds === 0 
              ? '⏱️ No Timer' 
              : `⏱️ ${difficultyPresets[selected].timerSeconds}s Timer`}
          </span>
          <span className="px-2 py-1 bg-slate-700/50 rounded-full text-slate-300">
            ❤️ {difficultyPresets[selected].maxLives} Lives
          </span>
          <span className="px-2 py-1 bg-slate-700/50 rounded-full text-slate-300">
            💡 {difficultyPresets[selected].hintPenalty === 0 ? 'Free Hints' : `-${difficultyPresets[selected].hintPenalty} pts`}
          </span>
          {difficultyPresets[selected].comboEnabled && (
            <span className="px-2 py-1 bg-slate-700/50 rounded-full text-slate-300">
              🔥 Combo System
            </span>
          )}
        </div>
      </div>

      {/* Practice mode toggle */}
      <div className="flex items-center justify-between p-3 rounded-xl border border-slate-600 bg-slate-800/50">
        <div className="flex items-center gap-3">
          <span className="text-2xl">📚</span>
          <div>
            <div className="font-medium text-white text-sm">
              {t.practiceMode || 'Practice Mode'}
            </div>
            <div className="text-xs text-slate-400">
              {t.practiceModeDesc || 'Learn without losing lives'}
            </div>
          </div>
        </div>
        <button
          onClick={() => onPracticeModeChange(!practiceMode)}
          className={`relative w-14 h-7 rounded-full transition-colors duration-200 ${
            practiceMode ? 'bg-cyan-500' : 'bg-slate-600'
          }`}
        >
          <div
            className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
              practiceMode ? 'translate-x-8' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      {/* Practice mode info */}
      {practiceMode && (
        <div className="p-3 rounded-xl border border-cyan-500/30 bg-cyan-500/10">
          <div className="flex items-start gap-2">
            <span className="text-lg">ℹ️</span>
            <div className="text-sm text-cyan-300">
              <p className="font-medium mb-1">Practice Mode Active</p>
              <ul className="text-xs text-cyan-400 space-y-1 list-disc list-inside">
                <li>No lives lost - keep trying!</li>
                <li>See correct answers when wrong</li>
                <li>No time pressure</li>
                <li>Free hints anytime</li>
                <li>Score won&apos;t be saved to leaderboard</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DifficultySelector;
