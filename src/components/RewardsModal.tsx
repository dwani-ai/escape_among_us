'use client';

import React, { useEffect, useState } from 'react';
import { PowerUpReward, powerUps } from '@/lib/powerups';
import { useSound } from '@/lib/sounds';

interface RewardsModalProps {
  rewards: PowerUpReward[];
  onClose: () => void;
}

export const RewardsModal: React.FC<RewardsModalProps> = ({ rewards, onClose }) => {
  const [visibleRewards, setVisibleRewards] = useState<number>(0);
  const [isClosing, setIsClosing] = useState(false);
  const { playSound } = useSound();

  useEffect(() => {
    if (rewards.length === 0) {
      onClose();
      return;
    }

    // Reveal rewards one by one
    const interval = setInterval(() => {
      setVisibleRewards(prev => {
        if (prev < rewards.length) {
          playSound('powerUp');
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 600);

    return () => clearInterval(interval);
  }, [rewards, onClose, playSound]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(onClose, 300);
  };

  if (rewards.length === 0) return null;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 transition-opacity duration-300 ${
      isClosing ? 'opacity-0' : 'opacity-100'
    }`}>
      <div className={`bg-gradient-to-b from-slate-800 to-slate-900 rounded-2xl p-6 max-w-sm w-full border-2 border-yellow-500/50 shadow-2xl shadow-yellow-500/20 transition-transform duration-300 ${
        isClosing ? 'scale-95' : 'scale-100'
      }`}>
        {/* Header */}
        <div className="text-center mb-6">
          <div className="text-5xl mb-2 animate-bounce">🎁</div>
          <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-500">
            Rewards Earned!
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Power-ups added to your inventory
          </p>
        </div>

        {/* Rewards list */}
        <div className="space-y-3 mb-6">
          {rewards.map((reward, index) => {
            const pu = powerUps[reward.type];
            const isVisible = index < visibleRewards;

            return (
              <div
                key={`${reward.type}-${index}`}
                className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-500 ${
                  isVisible
                    ? 'bg-slate-700/50 border-slate-600 opacity-100 translate-x-0'
                    : 'bg-slate-800/50 border-transparent opacity-0 -translate-x-4'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-all duration-300 ${
                    isVisible ? 'scale-100 animate-bounce-in' : 'scale-0'
                  }`}
                  style={{ backgroundColor: `${pu.color}30` }}
                >
                  {pu.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white">{pu.name}</span>
                    <span className="text-xs font-bold text-yellow-400 bg-yellow-400/20 px-1.5 py-0.5 rounded">
                      x{reward.count}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 truncate">{reward.reason}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Close button */}
        <button
          onClick={handleClose}
          disabled={visibleRewards < rewards.length}
          className={`w-full py-3 rounded-xl font-bold text-lg transition-all ${
            visibleRewards >= rewards.length
              ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-slate-900 hover:scale-[1.02] active:scale-[0.98]'
              : 'bg-slate-700 text-slate-400 cursor-not-allowed'
          }`}
        >
          {visibleRewards >= rewards.length ? 'Awesome! 🎉' : 'Collecting...'}
        </button>
      </div>
    </div>
  );
};

export default RewardsModal;
