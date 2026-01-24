'use client';

import React, { useCallback, useEffect, useState } from 'react';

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
  interactLabel = 'USE',
  disabled = false,
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [activeDir, setActiveDir] = useState<string | null>(null);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      const isSmallScreen = window.innerWidth <= 1024;
      setIsMobile(isTouchDevice || isSmallScreen);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Send movement when direction changes
  useEffect(() => {
    if (disabled) {
      onMove({ up: false, down: false, left: false, right: false });
      return;
    }
    
    onMove({
      up: activeDir === 'up',
      down: activeDir === 'down',
      left: activeDir === 'left',
      right: activeDir === 'right',
    });
  }, [activeDir, onMove, disabled]);

  const handleTouchStart = useCallback((dir: string) => (e: React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      setActiveDir(dir);
    }
  }, [disabled]);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveDir(null);
  }, []);

  const handleInteract = useCallback((e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled && canInteract) {
      onInteract();
    }
  }, [disabled, canInteract, onInteract]);

  if (!isMobile) return null;

  const btnBase = "w-16 h-16 rounded-xl flex items-center justify-center text-2xl font-bold select-none touch-none";
  const btnActive = "bg-white text-black scale-105";
  const btnInactive = "bg-black/70 text-white border-2 border-white/30";

  return (
    <div className="w-full bg-slate-900/95 border-t-2 border-slate-700 py-4 px-4">
      <div className="flex justify-between items-center max-w-lg mx-auto">
        
        {/* D-Pad - Simple cross layout */}
        <div className="relative w-[140px] h-[140px]">
          {/* Up */}
          <button
            className={`${btnBase} absolute top-0 left-1/2 -translate-x-1/2 ${activeDir === 'up' ? btnActive : btnInactive}`}
            onTouchStart={handleTouchStart('up')}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
          >
            ▲
          </button>
          
          {/* Down */}
          <button
            className={`${btnBase} absolute bottom-0 left-1/2 -translate-x-1/2 ${activeDir === 'down' ? btnActive : btnInactive}`}
            onTouchStart={handleTouchStart('down')}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
          >
            ▼
          </button>
          
          {/* Left */}
          <button
            className={`${btnBase} absolute left-0 top-1/2 -translate-y-1/2 ${activeDir === 'left' ? btnActive : btnInactive}`}
            onTouchStart={handleTouchStart('left')}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
          >
            ◀
          </button>
          
          {/* Right */}
          <button
            className={`${btnBase} absolute right-0 top-1/2 -translate-y-1/2 ${activeDir === 'right' ? btnActive : btnInactive}`}
            onTouchStart={handleTouchStart('right')}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
          >
            ▶
          </button>
          
          {/* Center */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-800 border-2 border-slate-600" />
        </div>

        {/* Action Button */}
        <button
          className={`w-28 h-28 rounded-full flex flex-col items-center justify-center font-bold select-none touch-none transition-transform ${
            disabled
              ? 'bg-slate-700 text-slate-500'
              : canInteract
              ? 'bg-gradient-to-br from-green-400 to-green-600 text-white active:scale-95 shadow-lg shadow-green-500/50'
              : 'bg-slate-800 text-slate-500 border-2 border-slate-600'
          }`}
          onTouchStart={handleInteract}
          onTouchEnd={(e) => e.preventDefault()}
          disabled={disabled || !canInteract}
        >
          <span className="text-4xl">{canInteract ? '👆' : '🚶'}</span>
          <span className="text-xs mt-1 uppercase tracking-wide">
            {canInteract ? interactLabel : 'Move'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default MobileControls;
