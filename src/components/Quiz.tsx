'use client';

import React, { useState, useEffect } from 'react';
import { Question } from '@/lib/types';
import { useGameStore } from '@/lib/gameStore';

interface QuizProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
}

export const Quiz: React.FC<QuizProps> = ({ question, questionNumber, totalQuestions }) => {
  const { answerQuestion, showingHint, toggleHint, wrongAnswers, maxWrongAnswers } = useGameStore();
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Reset state when question changes
  useEffect(() => {
    setSelectedAnswer(null);
    setShowResult(false);
    setIsCorrect(false);
  }, [question.id]);

  const handleAnswer = (index: number) => {
    if (showResult) return;
    
    setSelectedAnswer(index);
    const correct = index === question.correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);

    // Delay before processing the answer
    setTimeout(() => {
      answerQuestion(index);
      setShowResult(false);
      setSelectedAnswer(null);
    }, 1500);
  };

  return (
    <div className="bg-slate-900/95 backdrop-blur-md rounded-2xl p-6 max-w-lg w-full shadow-2xl border border-slate-700">
      {/* Progress header */}
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm text-slate-400">
          Question {questionNumber} of {totalQuestions}
        </span>
        <div className="flex gap-1">
          {[...Array(maxWrongAnswers)].map((_, i) => (
            <div
              key={i}
              className={`w-6 h-6 rounded-full flex items-center justify-center text-sm ${
                i < wrongAnswers
                  ? 'bg-red-500 text-white'
                  : 'bg-slate-700 text-slate-400'
              }`}
            >
              {i < wrongAnswers ? '✗' : '♥'}
            </div>
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-slate-700 rounded-full mb-6 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-green-500 to-emerald-400 transition-all duration-500"
          style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
        />
      </div>

      {/* Question */}
      <h3 className="text-xl font-bold text-white mb-6">{question.question}</h3>

      {/* Options */}
      <div className="space-y-3 mb-6">
        {question.options.map((option, index) => {
          let buttonClass = 'bg-slate-800 hover:bg-slate-700 border-slate-600';
          
          if (showResult) {
            if (index === question.correctAnswer) {
              buttonClass = 'bg-green-600 border-green-500';
            } else if (index === selectedAnswer && !isCorrect) {
              buttonClass = 'bg-red-600 border-red-500 animate-shake';
            }
          } else if (selectedAnswer === index) {
            buttonClass = 'bg-blue-600 border-blue-500';
          }

          return (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={showResult}
              className={`w-full p-4 rounded-xl text-left text-white font-medium transition-all duration-200 border-2 ${buttonClass} ${
                !showResult ? 'hover:scale-[1.02] active:scale-[0.98]' : ''
              }`}
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-700 mr-3 text-sm">
                {String.fromCharCode(65 + index)}
              </span>
              {option}
            </button>
          );
        })}
      </div>

      {/* Result message */}
      {showResult && (
        <div
          className={`text-center py-3 rounded-lg mb-4 font-bold ${
            isCorrect
              ? 'bg-green-500/20 text-green-400'
              : 'bg-red-500/20 text-red-400'
          }`}
        >
          {isCorrect ? '✓ Correct! Well done!' : '✗ Wrong answer!'}
        </div>
      )}

      {/* Hint section */}
      <div className="border-t border-slate-700 pt-4">
        <button
          onClick={toggleHint}
          className="flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors"
        >
          <span className="text-xl">💡</span>
          <span className="text-sm font-medium">
            {showingHint ? 'Hide Hint' : 'Need a Hint?'} (-50 pts)
          </span>
        </button>
        
        {showingHint && (
          <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
            <p className="text-amber-200 text-sm">{question.hint}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
