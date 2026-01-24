'use client';

import React from 'react';

interface ExitDoorProps {
  position: { x: number; y: number };
  isUnlocked: boolean;
  isPlayerNear: boolean;
}

export const ExitDoor: React.FC<ExitDoorProps> = ({
  position,
  isUnlocked,
  isPlayerNear,
}) => {
  return (
    <div
      className="absolute transition-all duration-500 z-10"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {/* Door frame */}
      <div
        className={`relative w-16 h-24 rounded-t-xl transition-all duration-500 ${
          isUnlocked
            ? 'bg-gradient-to-b from-green-700 to-green-900'
            : 'bg-gradient-to-b from-gray-700 to-gray-900'
        }`}
        style={{
          boxShadow: isUnlocked
            ? '0 0 30px rgba(34, 197, 94, 0.5)'
            : '0 0 10px rgba(0, 0, 0, 0.5)',
        }}
      >
        {/* Door panels */}
        <div className="absolute inset-2 grid grid-rows-2 gap-1">
          <div
            className={`rounded-t transition-colors ${
              isUnlocked ? 'bg-green-600/50' : 'bg-gray-600/50'
            }`}
          />
          <div
            className={`rounded-b transition-colors ${
              isUnlocked ? 'bg-green-600/50' : 'bg-gray-600/50'
            }`}
          />
        </div>

        {/* Door handle */}
        <div
          className={`absolute right-2 top-1/2 w-2 h-4 rounded-full transition-colors ${
            isUnlocked ? 'bg-yellow-400' : 'bg-gray-500'
          }`}
        />

        {/* Lock/Unlock indicator */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="text-2xl">
            {isUnlocked ? '🔓' : '🔒'}
          </span>
        </div>

        {/* Glow effect when near and unlocked */}
        {isUnlocked && isPlayerNear && (
          <div className="absolute inset-0 rounded-t-xl animate-pulse">
            <div className="absolute inset-0 bg-green-400/30 rounded-t-xl blur-md" />
          </div>
        )}

        {/* "EXIT" text */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <div
            className={`px-2 py-0.5 rounded text-xs font-bold transition-colors ${
              isUnlocked
                ? 'bg-green-500 text-white'
                : 'bg-gray-700 text-gray-400'
            }`}
          >
            EXIT
          </div>
        </div>

        {/* Arrow indicator when ready */}
        {isUnlocked && isPlayerNear && (
          <div className="absolute -right-8 top-1/2 -translate-y-1/2 animate-bounce">
            <span className="text-2xl">➡️</span>
          </div>
        )}
      </div>

      {/* Floor shadow */}
      <div
        className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-3 rounded-full transition-colors ${
          isUnlocked ? 'bg-green-900/50' : 'bg-black/30'
        }`}
        style={{ filter: 'blur(4px)' }}
      />
    </div>
  );
};

export default ExitDoor;
