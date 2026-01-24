'use client';

import React, { useState, useEffect } from 'react';
import {
  Achievement,
  achievements,
  loadAchievements,
  AchievementProgress,
  getTotalAchievementPoints,
  getAchievementProgressPercent,
} from '@/lib/achievements';

interface AchievementsGalleryProps {
  onClose: () => void;
}

export const AchievementsGallery: React.FC<AchievementsGalleryProps> = ({ onClose }) => {
  const [progress, setProgress] = useState<AchievementProgress | null>(null);
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked'>('all');
  const [category, setCategory] = useState<string>('all');

  useEffect(() => {
    setProgress(loadAchievements());
  }, []);

  const unlockedIds = progress?.unlockedAchievements.map(a => a.id) || [];
  const totalPoints = getTotalAchievementPoints();
  const progressPercent = getAchievementProgressPercent();

  const filteredAchievements = achievements.filter(a => {
    // Filter by unlock status
    const isUnlocked = unlockedIds.includes(a.id);
    if (filter === 'unlocked' && !isUnlocked) return false;
    if (filter === 'locked' && isUnlocked) return false;
    
    // Filter by category
    if (category !== 'all' && a.category !== category) return false;
    
    // Don't show secret achievements until unlocked
    if (a.secret && !isUnlocked) return false;
    
    return true;
  });

  const categories = [
    { id: 'all', name: 'All', icon: '🏆' },
    { id: 'gameplay', name: 'Gameplay', icon: '🎮' },
    { id: 'skill', name: 'Skill', icon: '⭐' },
    { id: 'exploration', name: 'Exploration', icon: '🗺️' },
    { id: 'social', name: 'Social', icon: '👥' },
  ];

  const categoryColors: Record<string, string> = {
    gameplay: 'border-green-500 bg-green-500/10',
    skill: 'border-purple-500 bg-purple-500/10',
    exploration: 'border-blue-500 bg-blue-500/10',
    social: 'border-orange-500 bg-orange-500/10',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
      <div className="bg-slate-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden border-2 border-slate-700 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🏆</span>
            <div>
              <h2 className="text-xl font-bold text-white">Achievements</h2>
              <p className="text-slate-400 text-sm">
                {unlockedIds.length}/{achievements.filter(a => !a.secret).length} unlocked
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700"
          >
            ✕
          </button>
        </div>

        {/* Stats bar */}
        <div className="p-4 bg-slate-800/50 border-b border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Progress</span>
            <span className="text-yellow-400 font-bold">{totalPoints} points</span>
          </div>
          <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-yellow-400 to-amber-500 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-right text-xs text-slate-500 mt-1">{progressPercent}% complete</p>
        </div>

        {/* Filters */}
        <div className="p-3 border-b border-slate-700 flex flex-wrap gap-2">
          {/* Status filter */}
          <div className="flex gap-1 bg-slate-800 rounded-lg p-1">
            {['all', 'unlocked', 'locked'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f as typeof filter)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                  filter === f
                    ? 'bg-cyan-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          
          {/* Category filter */}
          <div className="flex gap-1 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`px-2 py-1 rounded-md text-xs font-medium transition-colors flex items-center gap-1 ${
                  category === cat.id
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <span>{cat.icon}</span>
                <span className="hidden sm:inline">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Achievements grid */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredAchievements.map(achievement => {
              const isUnlocked = unlockedIds.includes(achievement.id);
              const unlockedData = progress?.unlockedAchievements.find(
                a => a.id === achievement.id
              );

              return (
                <div
                  key={achievement.id}
                  className={`relative p-4 rounded-xl border-2 transition-all ${
                    isUnlocked
                      ? categoryColors[achievement.category]
                      : 'border-slate-700 bg-slate-800/50 opacity-60'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Icon */}
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
                        isUnlocked
                          ? 'bg-gradient-to-br from-yellow-400 to-amber-500 shadow-lg'
                          : 'bg-slate-700'
                      }`}
                    >
                      {isUnlocked ? achievement.icon : '🔒'}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className={`font-bold text-sm truncate ${
                          isUnlocked ? 'text-white' : 'text-slate-400'
                        }`}>
                          {achievement.name}
                        </h3>
                        {achievement.secret && isUnlocked && (
                          <span className="text-xs bg-purple-500/20 text-purple-400 px-1.5 py-0.5 rounded">
                            Secret
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">
                        {achievement.description}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-yellow-400 font-medium">
                          +{achievement.points} pts
                        </span>
                        {isUnlocked && unlockedData && (
                          <span className="text-xs text-slate-500">
                            {new Date(unlockedData.unlockedAt).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Unlocked badge */}
                  {isUnlocked && (
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">
                      ✓
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {filteredAchievements.length === 0 && (
            <div className="text-center py-8 text-slate-400">
              <span className="text-4xl block mb-2">🔍</span>
              <p>No achievements found with these filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AchievementsGallery;
