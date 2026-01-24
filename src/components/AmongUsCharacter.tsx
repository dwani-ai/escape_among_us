'use client';

import React from 'react';
import { PlayerColor } from '@/lib/types';

interface AmongUsCharacterProps {
  color: PlayerColor;
  size?: number;
  isAlive?: boolean;
  isMoving?: boolean;
  direction?: 'left' | 'right';
  className?: string;
}

const colorMap: Record<PlayerColor, { body: string; shadow: string; visor: string }> = {
  red: { body: '#C51111', shadow: '#7A0A0A', visor: '#1A9CDB' },
  blue: { body: '#132ED1', shadow: '#0B1A7A', visor: '#1A9CDB' },
  green: { body: '#127F2D', shadow: '#0A4D1A', visor: '#1A9CDB' },
  pink: { body: '#ED54BA', shadow: '#AB3A86', visor: '#1A9CDB' },
  orange: { body: '#EF7D0D', shadow: '#B35F0A', visor: '#1A9CDB' },
  yellow: { body: '#F5F557', shadow: '#C3C321', visor: '#1A9CDB' },
  cyan: { body: '#38FEDC', shadow: '#24B3A3', visor: '#1A9CDB' },
  purple: { body: '#6B31BC', shadow: '#47208A', visor: '#1A9CDB' },
  lime: { body: '#50EF39', shadow: '#35A825', visor: '#1A9CDB' },
  white: { body: '#D7E1F1', shadow: '#9BA4B0', visor: '#1A9CDB' },
};

export const AmongUsCharacter: React.FC<AmongUsCharacterProps> = ({
  color,
  size = 100,
  isAlive = true,
  isMoving = false,
  direction = 'right',
  className = '',
}) => {
  const colors = colorMap[color];
  const scale = size / 100;

  if (!isAlive) {
    // Dead character (ghost)
    return (
      <svg
        width={size}
        height={size * 1.2}
        viewBox="0 0 100 120"
        className={`${className} ${isMoving ? 'animate-bounce' : ''}`}
        style={{ transform: direction === 'left' ? 'scaleX(-1)' : 'none' }}
      >
        {/* Ghost body */}
        <ellipse
          cx="50"
          cy="50"
          rx="35"
          ry="40"
          fill={colors.body}
          opacity="0.5"
        />
        {/* Ghost wavy bottom */}
        <path
          d="M 15 50 Q 22 90, 30 70 Q 38 90, 50 70 Q 62 90, 70 70 Q 78 90, 85 50"
          fill={colors.body}
          opacity="0.5"
        />
        {/* Eyes */}
        <ellipse cx="40" cy="45" rx="8" ry="10" fill="white" />
        <ellipse cx="60" cy="45" rx="8" ry="10" fill="white" />
        <ellipse cx="42" cy="47" rx="4" ry="5" fill="black" />
        <ellipse cx="62" cy="47" rx="4" ry="5" fill="black" />
        {/* X mark */}
        <text x="50" y="100" textAnchor="middle" fill="red" fontSize="24" fontWeight="bold">
          ✗
        </text>
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size * 1.2}
      viewBox="0 0 100 120"
      className={`${className} ${isMoving ? 'animate-walk' : ''} transition-transform duration-200`}
      style={{ transform: direction === 'left' ? 'scaleX(-1)' : 'none' }}
    >
      {/* Drop shadow */}
      <ellipse
        cx="50"
        cy="115"
        rx="30"
        ry="5"
        fill="rgba(0,0,0,0.3)"
      />
      
      {/* Backpack */}
      <rect
        x="70"
        y="35"
        width="18"
        height="35"
        rx="8"
        fill={colors.shadow}
      />
      
      {/* Main body */}
      <path
        d="M 20 95 L 20 45 Q 20 10, 50 10 Q 80 10, 80 45 L 80 95 Q 75 95, 70 85 L 70 95 Q 50 100, 30 95 L 30 85 Q 25 95, 20 95"
        fill={colors.body}
      />
      
      {/* Body shadow (left side) */}
      <path
        d="M 20 95 L 20 45 Q 20 10, 35 10 L 35 95 Q 27 95, 20 95"
        fill={colors.shadow}
        opacity="0.3"
      />
      
      {/* Visor (helmet glass) */}
      <ellipse
        cx="40"
        cy="40"
        rx="18"
        ry="20"
        fill={colors.visor}
      />
      
      {/* Visor shine */}
      <ellipse
        cx="35"
        cy="35"
        rx="6"
        ry="8"
        fill="white"
        opacity="0.4"
      />
      
      {/* Legs */}
      <rect
        x="25"
        y="90"
        width="18"
        height="20"
        rx="8"
        fill={colors.body}
      />
      <rect
        x="57"
        y="90"
        width="18"
        height="20"
        rx="8"
        fill={colors.body}
      />
      
      {/* Leg shadows */}
      <rect
        x="25"
        y="90"
        width="8"
        height="20"
        rx="4"
        fill={colors.shadow}
        opacity="0.3"
      />
      <rect
        x="57"
        y="90"
        width="8"
        height="20"
        rx="4"
        fill={colors.shadow}
        opacity="0.3"
      />
    </svg>
  );
};

export default AmongUsCharacter;
