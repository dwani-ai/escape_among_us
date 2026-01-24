'use client';

import React, { useState, useEffect } from 'react';
import { LeaderboardEntry, getLeaderboard, formatTime, clearLeaderboard } from '@/lib/leaderboard';
import { useLanguage } from '@/contexts/LanguageContext';
import AmongUsCharacter from './AmongUsCharacter';
import { PlayerColor } from '@/lib/types';

interface LeaderboardProps {
  onClose: () => void;
  highlightEntryId?: string;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ onClose, highlightEntryId }) => {
  const { t } = useLanguage();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [filter, setFilter] = useState<'all' | 'escaped' | 'ejected'>('all');

  useEffect(() => {
    setEntries(getLeaderboard());
  }, []);

  const filteredEntries = entries.filter(entry => {
    if (filter === 'escaped') return entry.escaped;
    if (filter === 'ejected') return !entry.escaped;
    return true;
  });

  const handleClear = () => {
    if (confirm('Are you sure you want to clear all leaderboard data?')) {
      clearLeaderboard();
      setEntries([]);
    }
  };

  const getMedalEmoji = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-slate-800/95 backdrop-blur-lg rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl border border-slate-700">
        {/* Header */}
        <div className="p-4 md:p-6 border-b border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl md:text-3xl font-black text-white flex items-center gap-2">
              🏆 Leaderboard
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-white"
            >
              ✕
            </button>
          </div>
          
          {/* Filter tabs */}
          <div className="flex gap-2">
            {(['all', 'escaped', 'ejected'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                  filter === f
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-700 text-slate-400 hover:bg-slate-600 hover:text-white'
                }`}
              >
                {f === 'all' ? 'All' : f === 'escaped' ? '🚀 Escaped' : '💀 Ejected'}
              </button>
            ))}
          </div>
        </div>

        {/* Leaderboard entries */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          {filteredEntries.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📋</div>
              <p className="text-slate-400">No entries yet. Play a game to get on the leaderboard!</p>
            </div>
          ) : (
            <div className="space-y-2">
              {/* Header row */}
              <div className="grid grid-cols-12 gap-2 px-3 py-2 text-xs text-slate-500 font-medium uppercase">
                <div className="col-span-1">#</div>
                <div className="col-span-4">Player</div>
                <div className="col-span-2 text-right">{t.score}</div>
                <div className="col-span-2 text-right">Time</div>
                <div className="col-span-2 text-right">{t.room}</div>
                <div className="col-span-1 text-center">Status</div>
              </div>
              
              {/* Entries */}
              {filteredEntries.map((entry, index) => {
                const isHighlighted = entry.id === highlightEntryId;
                const rank = index + 1;
                
                return (
                  <div
                    key={entry.id}
                    className={`grid grid-cols-12 gap-2 items-center px-3 py-3 rounded-xl transition-all ${
                      isHighlighted
                        ? 'bg-yellow-500/20 border-2 border-yellow-500 animate-pulse'
                        : rank <= 3
                        ? 'bg-slate-700/50'
                        : 'bg-slate-800/50 hover:bg-slate-700/50'
                    }`}
                  >
                    {/* Rank */}
                    <div className="col-span-1">
                      <span className={`font-bold ${rank <= 3 ? 'text-xl' : 'text-slate-400 text-sm'}`}>
                        {getMedalEmoji(rank)}
                      </span>
                    </div>
                    
                    {/* Player */}
                    <div className="col-span-4 flex items-center gap-2">
                      <div className="w-8 h-8 flex-shrink-0">
                        <AmongUsCharacter color={entry.color as PlayerColor} size={32} isAlive={entry.escaped} />
                      </div>
                      <span className="font-bold text-white truncate text-sm md:text-base">
                        {entry.name}
                      </span>
                    </div>
                    
                    {/* Score */}
                    <div className="col-span-2 text-right">
                      <span className="font-bold text-yellow-400">{entry.score}</span>
                    </div>
                    
                    {/* Time */}
                    <div className="col-span-2 text-right">
                      <span className="text-slate-300 font-mono text-sm">
                        {formatTime(entry.timeSeconds)}
                      </span>
                    </div>
                    
                    {/* Rooms */}
                    <div className="col-span-2 text-right">
                      <span className="text-slate-400 text-sm">
                        {entry.roomsCompleted}/5
                      </span>
                    </div>
                    
                    {/* Status */}
                    <div className="col-span-1 text-center">
                      <span className="text-lg" title={entry.escaped ? 'Escaped' : 'Ejected'}>
                        {entry.escaped ? '🚀' : '💀'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-700 flex justify-between items-center">
          <span className="text-slate-500 text-sm">
            {filteredEntries.length} entries
          </span>
          <div className="flex gap-2">
            {entries.length > 0 && (
              <button
                onClick={handleClear}
                className="px-4 py-2 text-sm text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
              >
                Clear All
              </button>
            )}
            <button
              onClick={onClose}
              className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
