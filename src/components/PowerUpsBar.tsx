'use client';

import React, { useState, useEffect } from 'react';
import { PowerUpType, powerUps, loadPowerUps, usePowerUp } from '@/lib/powerups';
import { useSound } from '@/lib/sounds';

interface PowerUpsBarProps {
  onUsePowerUp: (type: PowerUpType) => boolean; // Returns true if power-up was used successfully
  disabled?: boolean;
  activeEffects?: PowerUpType[];
}

export const PowerUpsBar: React.FC<PowerUpsBarProps> = ({
  onUsePowerUp,
  disabled = false,
  activeEffects = [],
}) => {
  const [playerPowerUps, setPlayerPowerUps] = useState<Record<string, number>>({});
  const [animatingPowerUp, setAnimatingPowerUp] = useState<PowerUpType | null>(null);
  const { playSound } = useSound();

  useEffect(() => {
    setPlayerPowerUps(loadPowerUps());
  }, []);

  const handleUsePowerUp = (type: PowerUpType) => {
    if (disabled || (playerPowerUps[type] || 0) <= 0) return;

    // Try to use the power-up in the game
    const success = onUsePowerUp(type);
    
    if (success) {
      // Consume the power-up
      usePowerUp(type);
      setPlayerPowerUps(prev => ({
        ...prev,
        [type]: (prev[type] || 0) - 1,
      }));
      
      // Play sound and animate
      playSound('powerUp');
      setAnimatingPowerUp(type);
      setTimeout(() => setAnimatingPowerUp(null), 500);
    }
  };

  const availablePowerUps = Object.values(powerUps).filter(
    pu => (playerPowerUps[pu.type] || 0) > 0
  );

  if (availablePowerUps.length === 0) {
    return null;
  }

  return (
    <div className="flex items-center gap-2 p-2 bg-slate-800/80 rounded-xl border border-slate-700">
      <span className="text-xs text-slate-400 font-medium px-1">Power-ups:</span>
      <div className="flex gap-1">
        {availablePowerUps.map(pu => {
          const count = playerPowerUps[pu.type] || 0;
          const isActive = activeEffects.includes(pu.type);
          const isAnimating = animatingPowerUp === pu.type;

          return (
            <button
              key={pu.type}
              onClick={() => handleUsePowerUp(pu.type)}
              disabled={disabled || count <= 0}
              className={`relative p-2 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-br from-yellow-400 to-amber-500 scale-110 shadow-lg shadow-yellow-500/50'
                  : count > 0
                  ? 'bg-slate-700 hover:bg-slate-600 hover:scale-105'
                  : 'bg-slate-800 opacity-50 cursor-not-allowed'
              } ${isAnimating ? 'animate-bounce' : ''}`}
              title={`${pu.name}: ${pu.description}`}
              style={{ borderColor: isActive ? pu.color : 'transparent', borderWidth: '2px' }}
            >
              <span className="text-xl">{pu.icon}</span>
              {count > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs font-bold flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// Compact version for mobile
export const PowerUpsBarMobile: React.FC<PowerUpsBarProps> = ({
  onUsePowerUp,
  disabled = false,
  activeEffects = [],
}) => {
  const [playerPowerUps, setPlayerPowerUps] = useState<Record<string, number>>({});
  const [expanded, setExpanded] = useState(false);
  const { playSound } = useSound();

  useEffect(() => {
    setPlayerPowerUps(loadPowerUps());
  }, []);

  const handleUsePowerUp = (type: PowerUpType) => {
    if (disabled || (playerPowerUps[type] || 0) <= 0) return;

    const success = onUsePowerUp(type);
    
    if (success) {
      usePowerUp(type);
      setPlayerPowerUps(prev => ({
        ...prev,
        [type]: (prev[type] || 0) - 1,
      }));
      playSound('powerUp');
      setExpanded(false);
    }
  };

  const totalPowerUps = Object.values(playerPowerUps).reduce((sum, count) => sum + count, 0);

  if (totalPowerUps === 0) {
    return null;
  }

  return (
    <div className="relative">
      <button
        onClick={() => setExpanded(!expanded)}
        className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full shadow-lg"
      >
        <span className="text-xl">⚡</span>
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-400 rounded-full text-slate-900 text-xs font-bold flex items-center justify-center">
          {totalPowerUps}
        </span>
      </button>

      {expanded && (
        <div className="absolute bottom-full left-0 mb-2 bg-slate-800/95 backdrop-blur-md rounded-xl p-2 border border-slate-700 shadow-xl">
          <div className="grid grid-cols-3 gap-2 min-w-[180px]">
            {Object.values(powerUps).map(pu => {
              const count = playerPowerUps[pu.type] || 0;
              const isActive = activeEffects.includes(pu.type);

              return (
                <button
                  key={pu.type}
                  onClick={() => handleUsePowerUp(pu.type)}
                  disabled={disabled || count <= 0}
                  className={`relative p-3 rounded-lg flex flex-col items-center gap-1 transition-all ${
                    isActive
                      ? 'bg-gradient-to-br from-yellow-400 to-amber-500'
                      : count > 0
                      ? 'bg-slate-700 hover:bg-slate-600'
                      : 'bg-slate-800/50 opacity-40'
                  }`}
                >
                  <span className="text-2xl">{pu.icon}</span>
                  <span className="text-[10px] text-slate-300 text-center leading-tight">{pu.name}</span>
                  {count > 0 && (
                    <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full text-white text-[10px] font-bold flex items-center justify-center">
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default PowerUpsBar;
