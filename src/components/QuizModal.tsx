'use client';

import React, { useState, useEffect } from 'react';
import { useGameStore } from '@/lib/gameStore';
import VoiceButton from './VoiceButton';

export const QuizModal: React.FC = () => {
  const {
    activeQuestion,
    activeItem,
    answerQuestion,
    closeQuiz,
    showingHint,
    toggleHint,
    wrongAnswers,
    maxWrongAnswers,
  } = useGameStore();

  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showStrikeAnimation, setShowStrikeAnimation] = useState(false);
  const [strikeCount, setStrikeCount] = useState(wrongAnswers);

  // Reset state when question changes
  useEffect(() => {
    setSelectedAnswer(null);
    setShowResult(false);
    setIsCorrect(false);
    setShowStrikeAnimation(false);
    setStrikeCount(wrongAnswers);
  }, [activeQuestion?.id, wrongAnswers]);

  if (!activeQuestion || !activeItem) return null;

  const handleAnswer = (index: number) => {
    if (showResult) return;

    setSelectedAnswer(index);
    const correct = index === activeQuestion.correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);

    if (!correct) {
      // Show strike animation
      setShowStrikeAnimation(true);
      setStrikeCount(wrongAnswers + 1);
    }

    // Delay before processing
    setTimeout(() => {
      answerQuestion(index);
    }, correct ? 1500 : 2500); // Longer delay for wrong answers to show strike
  };

  const remainingLives = maxWrongAnswers - strikeCount;
  const isLastLife = remainingLives === 0;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm ${showStrikeAnimation && !isCorrect ? 'animate-warning-flash' : ''}`}>
      <div className={`relative max-w-lg w-full mx-4 ${showStrikeAnimation && !isCorrect ? 'animate-wrong-answer' : 'animate-scale-in'}`}>
        {/* Close button */}
        <button
          onClick={closeQuiz}
          className="absolute -top-4 -right-4 w-10 h-10 bg-red-500 hover:bg-red-400 rounded-full flex items-center justify-center text-white font-bold text-xl transition-colors z-10"
        >
          ×
        </button>

        <div className="bg-slate-900/95 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-slate-700">
          {/* Item info */}
          <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-700">
            <span className="text-4xl">{activeItem.icon}</span>
            <div>
              <h3 className="text-lg font-bold text-white">{activeItem.name}</h3>
              <p className="text-sm text-slate-400">{activeItem.description}</p>
            </div>
          </div>

          {/* Lives indicator - Enhanced with strike animation */}
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm text-slate-400">Answer the question:</span>
            <div className="flex gap-2 items-center">
              <span className="text-xs text-slate-500">LIVES:</span>
              <div className="flex gap-1">
                {[...Array(maxWrongAnswers)].map((_, i) => {
                  const isStruck = i < strikeCount;
                  const isNewStrike = showStrikeAnimation && i === strikeCount - 1;
                  
                  return (
                    <div
                      key={i}
                      className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isStruck
                          ? 'bg-red-500/20'
                          : 'bg-slate-700'
                      } ${isNewStrike ? 'animate-strike-pulse' : ''}`}
                    >
                      <span 
                        className={`text-xl transition-all ${
                          isNewStrike ? 'animate-heart-break' : ''
                        }`}
                      >
                        {isStruck ? '💔' : '❤️'}
                      </span>
                      {isStruck && (
                        <span className="absolute inset-0 flex items-center justify-center text-red-500 font-bold text-lg">
                          ✗
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Strike warning banner */}
          {showStrikeAnimation && !isCorrect && (
            <div className={`mb-4 p-3 rounded-lg text-center ${
              isLastLife 
                ? 'bg-red-600 animate-pulse' 
                : 'bg-red-500/30'
            }`}>
              <p className={`font-bold ${isLastLife ? 'text-white text-xl' : 'text-red-300'}`}>
                {isLastLife ? (
                  <>
                    ⚠️ FINAL STRIKE! EJECTING... ⚠️
                  </>
                ) : (
                  <>
                    ❌ STRIKE {strikeCount}! {maxWrongAnswers - strikeCount} {maxWrongAnswers - strikeCount === 1 ? 'life' : 'lives'} remaining!
                  </>
                )}
              </p>
            </div>
          )}

          {/* Voice button */}
          {activeQuestion.voiceScript && (
            <div className="mb-4">
              <VoiceButton text={activeQuestion.voiceScript} />
            </div>
          )}

          {/* Question */}
          <h3 className="text-xl font-bold text-white mb-6">
            {activeQuestion.question}
          </h3>

          {/* Options */}
          <div className="space-y-3 mb-6">
            {activeQuestion.options.map((option, index) => {
              let buttonClass =
                'bg-slate-800 hover:bg-slate-700 border-slate-600';

              if (showResult) {
                if (index === activeQuestion.correctAnswer) {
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
              {isCorrect ? (
                '✓ Correct! Item unlocked!'
              ) : isLastLife ? (
                <span className="animate-pulse">💀 EJECTION IN PROGRESS...</span>
              ) : (
                '✗ Wrong answer! Try again...'
              )}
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
                <p className="text-amber-200 text-sm">{activeQuestion.hint}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Ejection warning overlay */}
      {isLastLife && showStrikeAnimation && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-red-900/30 animate-pulse" />
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-red-600 px-6 py-2 rounded-full">
            <p className="text-white font-bold animate-pulse">⚠️ EMERGENCY ⚠️</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizModal;
