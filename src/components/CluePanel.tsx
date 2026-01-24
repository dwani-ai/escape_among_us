'use client';

import React, { useState } from 'react';
import { Room } from '@/lib/types';

interface CluePanelProps {
  room: Room;
}

export const CluePanel: React.FC<CluePanelProps> = ({ room }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [revealedClues, setRevealedClues] = useState<number[]>([]);

  const revealClue = (index: number) => {
    if (!revealedClues.includes(index)) {
      setRevealedClues([...revealedClues, index]);
    }
  };

  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-40">
      {/* Toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-amber-900 font-bold px-4 py-2 rounded-r-xl transition-all duration-300 shadow-lg ${
          isOpen ? 'translate-x-64' : ''
        }`}
      >
        <span className="text-xl">🔍</span>
        <span className="text-sm">Clues</span>
      </button>

      {/* Clue panel */}
      <div
        className={`absolute left-0 top-0 w-64 bg-slate-800/95 backdrop-blur-md rounded-xl shadow-2xl border border-slate-700 transition-all duration-300 ${
          isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full pointer-events-none'
        }`}
      >
        <div className="p-4">
          <h3 className="font-bold text-white mb-3 flex items-center gap-2">
            <span>🔍</span> Room Clues
          </h3>
          
          <div className="space-y-2">
            {room.clues.map((clue, index) => (
              <div key={index} className="relative">
                {revealedClues.includes(index) ? (
                  <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                    <p className="text-amber-200 text-sm">{clue}</p>
                  </div>
                ) : (
                  <button
                    onClick={() => revealClue(index)}
                    className="w-full p-3 bg-slate-700 hover:bg-slate-600 rounded-lg text-left transition-colors"
                  >
                    <p className="text-slate-400 text-sm">
                      🔒 Clue #{index + 1} - Click to reveal
                    </p>
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-700">
            <p className="text-xs text-slate-500">
              💡 Clues provide helpful context about the room&apos;s theme.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CluePanel;
