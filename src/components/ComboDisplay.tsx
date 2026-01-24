'use client';

import React, { useEffect, useState } from 'react';

interface ComboDisplayProps {
  streak: number;
  multiplier: number;
  show: boolean;
}

export const ComboDisplay: React.FC<ComboDisplayProps> = ({ streak, multiplier, show }) => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (show && streak > 0) {
      setAnimate(true);
      const timer = setTimeout(() => setAnimate(false), 500);
      return () => clearTimeout(timer);
    }
  }, [streak, show]);

  if (!show || streak < 2) return null;

  const getStreakColor = () => {
    if (streak >= 5) return 'from-purple-500 to-pink-500';
    if (streak >= 4) return 'from-red-500 to-orange-500';
    if (streak >= 3) return 'from-orange-500 to-yellow-500';
    return 'from-yellow-500 to-green-500';
  };

  const getStreakEmoji = () => {
    if (streak >= 5) return '🔥🔥🔥';
    if (streak >= 4) return '🔥🔥';
    if (streak >= 3) return '🔥';
    return '✨';
  };

  return (
    <div 
      className={`fixed top-1/4 left-1/2 -translate-x-1/2 z-50 pointer-events-none transition-all duration-300 ${
        animate ? 'scale-125' : 'scale-100'
      }`}
    >
      <div className={`bg-gradient-to-r ${getStreakColor()} px-6 py-3 rounded-2xl shadow-2xl`}>
        <div className="text-center">
          <div className="text-white font-black text-2xl md:text-3xl flex items-center justify-center gap-2">
            {getStreakEmoji()}
            <span>{streak}x COMBO!</span>
            {getStreakEmoji()}
          </div>
          <div className="text-white/80 text-sm font-bold">
            {multiplier}x Points Multiplier
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComboDisplay;
