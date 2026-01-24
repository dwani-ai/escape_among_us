'use client';

import React from 'react';
import { InteractiveItem as InteractiveItemType } from '@/lib/types';

interface InteractiveItemProps {
  item: InteractiveItemType;
  isCompleted: boolean;
  isNearPlayer: boolean;
  onClick: () => void;
}

export const InteractiveItemComponent: React.FC<InteractiveItemProps> = ({
  item,
  isCompleted,
  isNearPlayer,
  onClick,
}) => {
  return (
    <div
      className={`absolute cursor-pointer transition-all duration-300 ${
        isCompleted ? 'opacity-40 grayscale' : 'hover:scale-110'
      }`}
      style={{
        left: `${item.position.x}%`,
        top: `${item.position.y}%`,
        width: `${item.size.width}%`,
        height: `${item.size.height}%`,
        transform: 'translate(-50%, -50%)',
        zIndex: 15,
      }}
      onClick={onClick}
    >
      {/* Glow effect */}
      {!isCompleted && (
        <div
          className={`absolute inset-0 rounded-full blur-xl transition-opacity duration-500 ${
            isNearPlayer ? 'opacity-80 animate-pulse' : 'opacity-40'
          }`}
          style={{
            backgroundColor: item.glowColor,
            transform: 'scale(1.5)',
          }}
        />
      )}

      {/* Item container */}
      <div
        className={`relative w-full h-full flex items-center justify-center rounded-xl transition-all duration-300 ${
          isNearPlayer && !isCompleted
            ? 'ring-4 ring-white ring-opacity-80 scale-110'
            : ''
        } ${isCompleted ? '' : 'hover:ring-2 hover:ring-white hover:ring-opacity-50'}`}
        style={{
          background: isCompleted
            ? 'rgba(0,0,0,0.3)'
            : `radial-gradient(circle, ${item.glowColor}40 0%, transparent 70%)`,
        }}
      >
        {/* Icon */}
        <span
          className={`text-4xl md:text-5xl drop-shadow-lg transition-transform duration-300 ${
            !isCompleted && isNearPlayer ? 'animate-bounce' : ''
          } ${isCompleted ? 'opacity-50' : ''}`}
        >
          {item.icon}
        </span>

        {/* Completed checkmark */}
        {isCompleted && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-green-500 rounded-full p-2">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>
        )}

        {/* Sparkle effect for active items */}
        {!isCompleted && isNearPlayer && (
          <>
            <div
              className="absolute w-2 h-2 bg-white rounded-full animate-ping"
              style={{ top: '10%', left: '20%' }}
            />
            <div
              className="absolute w-2 h-2 bg-white rounded-full animate-ping"
              style={{ top: '30%', right: '15%', animationDelay: '0.2s' }}
            />
            <div
              className="absolute w-2 h-2 bg-white rounded-full animate-ping"
              style={{ bottom: '20%', left: '30%', animationDelay: '0.4s' }}
            />
          </>
        )}
      </div>

      {/* Item name tooltip */}
      {isNearPlayer && !isCompleted && (
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <div className="bg-black/80 px-3 py-1 rounded-full text-white text-xs font-medium">
            {item.name}
          </div>
        </div>
      )}
    </div>
  );
};

export default InteractiveItemComponent;
