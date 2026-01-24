'use client';

import React, { useEffect, useState, useCallback } from 'react';

interface QuestionTimerProps {
  duration: number; // in seconds
  isActive: boolean;
  onTimeUp: () => void;
  isPaused?: boolean;
}

export const QuestionTimer: React.FC<QuestionTimerProps> = ({ 
  duration, 
  isActive, 
  onTimeUp,
  isPaused = false 
}) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [startTime, setStartTime] = useState<number | null>(null);

  // Reset timer when question changes
  useEffect(() => {
    if (isActive) {
      setTimeLeft(duration);
      setStartTime(Date.now());
    }
  }, [isActive, duration]);

  // Countdown logic
  useEffect(() => {
    if (!isActive || isPaused || !startTime) return;

    const interval = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000;
      const remaining = Math.max(0, duration - elapsed);
      setTimeLeft(remaining);

      if (remaining <= 0) {
        clearInterval(interval);
        onTimeUp();
      }
    }, 50); // Update frequently for smooth animation

    return () => clearInterval(interval);
  }, [isActive, isPaused, startTime, duration, onTimeUp]);

  if (!isActive) return null;

  const percentage = (timeLeft / duration) * 100;
  const isLow = timeLeft <= 5;
  const isCritical = timeLeft <= 3;

  const getBarColor = () => {
    if (isCritical) return 'bg-red-500';
    if (isLow) return 'bg-orange-500';
    if (percentage < 50) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getGlowColor = () => {
    if (isCritical) return 'shadow-red-500/50';
    if (isLow) return 'shadow-orange-500/50';
    return '';
  };

  return (
    <div className="w-full">
      {/* Timer bar */}
      <div className={`relative h-2 bg-slate-700 rounded-full overflow-hidden ${isCritical ? 'animate-pulse' : ''}`}>
        <div
          className={`absolute left-0 top-0 h-full ${getBarColor()} transition-all duration-100 rounded-full ${getGlowColor()} ${isCritical ? 'shadow-lg' : ''}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      
      {/* Time display */}
      <div className={`flex justify-between items-center mt-1 ${isCritical ? 'animate-pulse' : ''}`}>
        <span className={`text-xs font-mono font-bold ${
          isCritical ? 'text-red-400' : isLow ? 'text-orange-400' : 'text-slate-400'
        }`}>
          {isCritical && '⚠️ '}
          {Math.ceil(timeLeft)}s
        </span>
        {timeLeft > 10 && (
          <span className="text-xs text-green-400">
            +{Math.floor(timeLeft * 5)} speed bonus
          </span>
        )}
      </div>
    </div>
  );
};

export default QuestionTimer;
