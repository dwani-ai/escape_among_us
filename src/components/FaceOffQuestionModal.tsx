'use client';

import React, { useState, useEffect } from 'react';
import AmongUsCharacter from './AmongUsCharacter';
import { PlayerColor } from '@/lib/types';

interface FaceOffQuestionModalProps {
  question: { id: string; question: string; category: string };
  questionNumber: number;
  totalQuestions: number;
  correctSoFar: number;
  challengerName: string;
  challengerColor: PlayerColor;
  lastResult?: { correct: boolean; correctAnswer: boolean } | null;
  onAnswer: (answer: boolean) => void;
}

export const FaceOffQuestionModal: React.FC<FaceOffQuestionModalProps> = ({
  question,
  questionNumber,
  totalQuestions,
  correctSoFar,
  challengerName,
  challengerColor,
  lastResult,
  onAnswer,
}) => {
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [timeLeft, setTimeLeft] = useState(15); // 15 seconds per question

  // Timer countdown
  useEffect(() => {
    if (answered || showResult) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          // Auto-answer wrong if time runs out
          handleAnswer(false); // Default to No, likely wrong
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [answered, showResult]);

  // Show last result briefly
  useEffect(() => {
    if (lastResult) {
      setShowResult(true);
      setAnswered(true);
      const timer = setTimeout(() => {
        setShowResult(false);
        setAnswered(false);
        setSelectedAnswer(null);
        setTimeLeft(15);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [lastResult]);

  const handleAnswer = (answer: boolean) => {
    if (answered) return;
    setSelectedAnswer(answer);
    setAnswered(true);
    onAnswer(answer);
  };

  const getTimerColor = () => {
    if (timeLeft <= 5) return 'text-red-500';
    if (timeLeft <= 10) return 'text-yellow-400';
    return 'text-green-400';
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm">
      <div className="relative max-w-xl w-full mx-4 animate-scale-in">
        {/* VS Banner */}
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 text-center">
          <div className="flex items-center gap-4">
            <div className="text-center">
              <AmongUsCharacter color={challengerColor} size={50} isAlive={true} />
              <p className="text-xs text-red-400 mt-1">{challengerName}</p>
            </div>
            <div className="text-4xl font-black text-yellow-400 animate-pulse">VS</div>
            <div className="text-center">
              <div className="text-4xl">🎯</div>
              <p className="text-xs text-cyan-400 mt-1">You</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-900 via-slate-900 to-blue-900 rounded-2xl p-6 shadow-2xl border-2 border-purple-500/50 mt-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm text-slate-400">Question</p>
              <p className="text-2xl font-black text-white">
                {questionNumber} <span className="text-slate-500">/ {totalQuestions}</span>
              </p>
            </div>

            {/* Timer */}
            <div className={`text-4xl font-black ${getTimerColor()} tabular-nums`}>
              {timeLeft}s
            </div>

            <div className="text-right">
              <p className="text-sm text-slate-400">Correct</p>
              <p className="text-2xl font-black text-green-400">{correctSoFar}</p>
            </div>
          </div>

          {/* Progress dots */}
          <div className="flex justify-center gap-3 mb-6">
            {[1, 2, 3].map(num => (
              <div
                key={num}
                className={`w-4 h-4 rounded-full transition-all ${
                  num < questionNumber
                    ? 'bg-green-500' // Answered (correct if we got here)
                    : num === questionNumber
                    ? 'bg-yellow-400 animate-pulse scale-125'
                    : 'bg-slate-700'
                }`}
              />
            ))}
          </div>

          {/* Result overlay */}
          {showResult && lastResult && (
            <div className={`absolute inset-0 flex items-center justify-center rounded-2xl z-10 ${
              lastResult.correct ? 'bg-green-500/30' : 'bg-red-500/30'
            }`}>
              <div className="text-center">
                <div className="text-6xl mb-2">
                  {lastResult.correct ? '✅' : '❌'}
                </div>
                <p className="text-2xl font-bold text-white">
                  {lastResult.correct ? 'CORRECT!' : 'WRONG!'}
                </p>
                <p className="text-sm text-slate-300">
                  Answer was: {lastResult.correctAnswer ? 'YES' : 'NO'}
                </p>
              </div>
            </div>
          )}

          {/* Question */}
          <div className="bg-slate-800/50 rounded-xl p-6 mb-6">
            <p className="text-xl md:text-2xl font-bold text-white text-center leading-relaxed">
              {question.question}
            </p>
          </div>

          {/* Stakes reminder */}
          <div className="text-center mb-6 p-3 bg-red-500/20 rounded-lg border border-red-500/30">
            <p className="text-sm text-red-300">
              ⚠️ Answer all 3 correctly to eject <span className="font-bold">{challengerName}</span>!
            </p>
            <p className="text-xs text-slate-400 mt-1">
              One wrong answer and YOU get ejected!
            </p>
          </div>

          {/* Answer buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => handleAnswer(true)}
              disabled={answered}
              className={`py-6 rounded-xl font-black text-2xl transition-all duration-200 ${
                answered && selectedAnswer === true
                  ? 'bg-yellow-500 text-black scale-105'
                  : answered
                  ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white hover:scale-105 active:scale-95'
              }`}
            >
              ✓ YES
            </button>
            <button
              onClick={() => handleAnswer(false)}
              disabled={answered}
              className={`py-6 rounded-xl font-black text-2xl transition-all duration-200 ${
                answered && selectedAnswer === false
                  ? 'bg-yellow-500 text-black scale-105'
                  : answered
                  ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white hover:scale-105 active:scale-95'
              }`}
            >
              ✗ NO
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FaceOffQuestionModal;
