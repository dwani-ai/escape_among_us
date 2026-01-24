'use client';

import React, { useCallback, useEffect, useState, useRef } from 'react';

interface MobileControlsProps {
  onMove: (direction: { up: boolean; down: boolean; left: boolean; right: boolean }) => void;
  onInteract: () => void;
  canInteract: boolean;
  interactLabel?: string;
  disabled?: boolean;
}

export const MobileControls: React.FC<MobileControlsProps> = ({
  onMove,
  onInteract,
  canInteract,
  interactLabel = 'INTERACT',
  disabled = false,
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [activeDirections, setActiveDirections] = useState({
    up: false,
    down: false,
    left: false,
    right: false,
  });
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      const isSmallScreen = window.innerWidth <= 1024;
      setIsMobile(isTouchDevice && isSmallScreen);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Continuous movement while button is held
  useEffect(() => {
    if (!disabled) {
      onMove(activeDirections);
    }
  }, [activeDirections, onMove, disabled]);

  const handleDirectionStart = useCallback((direction: 'up' | 'down' | 'left' | 'right', e: React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled) return;
    setActiveDirections(prev => ({ ...prev, [direction]: true }));
  }, [disabled]);

  const handleDirectionEnd = useCallback((direction: 'up' | 'down' | 'left' | 'right', e: React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveDirections(prev => ({ ...prev, [direction]: false }));
  }, []);

  const handleAllEnd = useCallback(() => {
    setActiveDirections({ up: false, down: false, left: false, right: false });
  }, []);

  const handleInteract = useCallback((e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled && canInteract) {
      onInteract();
    }
  }, [disabled, canInteract, onInteract]);

  if (!isMobile) return null;

  const DPadButton = ({ 
    direction, 
    icon, 
    position 
  }: { 
    direction: 'up' | 'down' | 'left' | 'right'; 
    icon: string; 
    position: string;
  }) => (
    <button
      className={`absolute ${position} w-14 h-14 rounded-2xl flex items-center justify-center text-3xl font-bold select-none transition-all duration-75 ${
        activeDirections[direction]
          ? 'bg-white text-slate-900 scale-110 shadow-lg shadow-white/30'
          : 'bg-slate-800/90 text-white/80 border-2 border-slate-600'
      } ${disabled ? 'opacity-40' : 'active:scale-95'}`}
      onTouchStart={(e) => handleDirectionStart(direction, e)}
      onTouchEnd={(e) => handleDirectionEnd(direction, e)}
      onTouchCancel={handleAllEnd}
      disabled={disabled}
    >
      {icon}
    </button>
  );

  return (
    <>
      {/* Semi-transparent overlay at bottom for controls area */}
      <div className="fixed bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none z-40" />
      
      {/* Controls container */}
      <div className="fixed bottom-0 left-0 right-0 z-50 pb-safe px-4 pb-6">
        <div className="flex justify-between items-end max-w-md mx-auto">
          
          {/* D-Pad - Joystick style */}
          <div 
            className="relative w-40 h-40 select-none touch-none"
            onTouchEnd={handleAllEnd}
            onTouchCancel={handleAllEnd}
          >
            {/* Background circle */}
            <div className="absolute inset-4 rounded-full bg-slate-900/80 border-4 border-slate-700" />
            
            {/* Direction buttons */}
            <DPadButton direction="up" icon="↑" position="top-0 left-1/2 -translate-x-1/2" />
            <DPadButton direction="down" icon="↓" position="bottom-0 left-1/2 -translate-x-1/2" />
            <DPadButton direction="left" icon="←" position="left-0 top-1/2 -translate-y-1/2" />
            <DPadButton direction="right" icon="→" position="right-0 top-1/2 -translate-y-1/2" />
            
            {/* Center dot */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-700 border-2 border-slate-600" />
          </div>

          {/* Action Button */}
          <div className="flex flex-col items-center gap-3">
            <button
              className={`w-24 h-24 rounded-full flex flex-col items-center justify-center font-bold select-none transition-all duration-100 shadow-xl ${
                disabled
                  ? 'bg-slate-700 text-slate-500'
                  : canInteract
                  ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white active:scale-90 active:from-yellow-300 active:to-orange-400 animate-pulse shadow-orange-500/50'
                  : 'bg-slate-700/90 text-slate-400 border-2 border-slate-600'
              }`}
              onTouchStart={handleInteract}
              onClick={handleInteract}
              disabled={disabled || !canInteract}
            >
              <span className="text-3xl mb-1">{canInteract ? '👆' : '🔒'}</span>
              <span className="text-[10px] uppercase tracking-wide">
                {canInteract ? interactLabel : 'Walk to item'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileControls;
