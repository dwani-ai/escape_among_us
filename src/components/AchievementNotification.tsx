'use client';

import React, { useEffect, useState } from 'react';
import { Achievement } from '@/lib/achievements';

interface AchievementNotificationProps {
  achievement: Achievement | null;
  onClose: () => void;
}

export const AchievementNotification: React.FC<AchievementNotificationProps> = ({
  achievement,
  onClose,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    if (achievement) {
      setIsVisible(true);
      setIsLeaving(false);

      const timer = setTimeout(() => {
        setIsLeaving(true);
        setTimeout(() => {
          setIsVisible(false);
          onClose();
        }, 500);
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [achievement, onClose]);

  if (!isVisible || !achievement) return null;

  const categoryColors = {
    gameplay: 'from-green-500 to-emerald-600',
    skill: 'from-purple-500 to-pink-600',
    exploration: 'from-blue-500 to-cyan-600',
    social: 'from-orange-500 to-yellow-600',
  };

  return (
    <div
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 ${
        isLeaving ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
      }`}
    >
      <div className={`bg-gradient-to-r ${categoryColors[achievement.category]} p-1 rounded-2xl shadow-2xl animate-bounce-in`}>
        <div className="bg-slate-900/90 backdrop-blur-md rounded-xl p-4 flex items-center gap-4">
          {/* Icon */}
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center text-4xl shadow-lg animate-pulse">
            {achievement.icon}
          </div>

          {/* Content */}
          <div className="flex-1">
            <div className="text-yellow-400 text-xs font-bold uppercase tracking-wider mb-1">
              🏆 Achievement Unlocked!
            </div>
            <div className="text-white font-bold text-lg">{achievement.name}</div>
            <div className="text-slate-300 text-sm">{achievement.description}</div>
            <div className="text-yellow-400 text-xs mt-1 font-medium">
              +{achievement.points} points
            </div>
          </div>

          {/* Close button */}
          <button
            onClick={() => {
              setIsLeaving(true);
              setTimeout(onClose, 500);
            }}
            className="text-slate-400 hover:text-white p-2"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-ping"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
              animationDelay: `${i * 0.1}s`,
              animationDuration: '1s',
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default AchievementNotification;
