'use client';

import React, { useState } from 'react';
import { FaceOffQuestion } from '@/lib/multiplayerTypes';

interface FaceOffSelectModalProps {
  availableQuestions: FaceOffQuestion[];
  targetName: string;
  onSelectQuestions: (questionIds: string[]) => void;
  onCancel: () => void;
}

export const FaceOffSelectModal: React.FC<FaceOffSelectModalProps> = ({
  availableQuestions,
  targetName,
  onSelectQuestions,
  onCancel,
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleQuestion = (id: string) => {
    setSelectedIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(qId => qId !== id);
      }
      if (prev.length >= 3) {
        return prev; // Already selected 3
      }
      return [...prev, id];
    });
  };

  const handleSubmit = () => {
    if (selectedIds.length === 3) {
      onSelectQuestions(selectedIds);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="relative max-w-2xl w-full mx-4 animate-scale-in">
        <div className="bg-gradient-to-br from-red-900 via-slate-900 to-orange-900 rounded-2xl p-6 shadow-2xl border-2 border-red-500/50">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="text-6xl mb-3">⚔️</div>
            <h2 className="text-3xl font-black text-red-400 mb-2">FACE-OFF CHALLENGE!</h2>
            <p className="text-white">
              Select <span className="text-yellow-400 font-bold">3 questions</span> to challenge{' '}
              <span className="text-cyan-400 font-bold">{targetName}</span>
            </p>
            <p className="text-sm text-slate-400 mt-2">
              ⚠️ If they answer all 3 correctly, YOU will be ejected!
            </p>
          </div>

          {/* Selection counter */}
          <div className="flex justify-center gap-3 mb-6">
            {[1, 2, 3].map(num => (
              <div
                key={num}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
                  selectedIds.length >= num
                    ? 'bg-red-500 text-white scale-110'
                    : 'bg-slate-700 text-slate-500'
                }`}
              >
                {num}
              </div>
            ))}
          </div>

          {/* Questions list */}
          <div className="max-h-[400px] overflow-y-auto space-y-2 mb-6 pr-2">
            {availableQuestions.map((q, index) => {
              const isSelected = selectedIds.includes(q.id);
              const selectionNumber = selectedIds.indexOf(q.id) + 1;
              
              return (
                <button
                  key={q.id}
                  onClick={() => toggleQuestion(q.id)}
                  className={`w-full p-4 rounded-xl text-left transition-all duration-200 border-2 ${
                    isSelected
                      ? 'bg-red-500/30 border-red-500 scale-[1.02]'
                      : 'bg-slate-800/50 border-slate-700 hover:border-slate-500 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                        isSelected
                          ? 'bg-red-500 text-white'
                          : 'bg-slate-700 text-slate-400'
                      }`}
                    >
                      {isSelected ? selectionNumber : index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium">{q.question}</p>
                      <p className="text-xs text-slate-500 mt-1">
                        Answer: {q.answer ? '✅ YES' : '❌ NO'}
                      </p>
                    </div>
                    {isSelected && (
                      <div className="text-2xl">✓</div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <button
              onClick={onCancel}
              className="flex-1 py-3 rounded-xl font-bold text-slate-400 bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={selectedIds.length !== 3}
              className={`flex-1 py-3 rounded-xl font-bold text-white transition-all ${
                selectedIds.length === 3
                  ? 'bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 animate-pulse'
                  : 'bg-slate-700 text-slate-500 cursor-not-allowed'
              }`}
            >
              {selectedIds.length === 3 ? '⚔️ START FACE-OFF!' : `Select ${3 - selectedIds.length} more`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FaceOffSelectModal;
