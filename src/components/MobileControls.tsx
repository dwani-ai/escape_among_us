'use client';

import React, { useCallback, useEffect, useState } from 'react';

interface MobileControlsProps {
  onMove: (direction: { up: boolean; down: boolean; left: boolean; right: boolean }) => void;
  onInteract: () => void;
  disabled?: boolean;
}

export const MobileControls: React.FC<MobileControlsProps> = ({
  onMove,
  onInteract,
  disabled = false,
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [activeDirections, setActiveDirections] = useState({
    up: false,
    down: false,
    left: false,
    right: false,
  });

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      const isSmallScreen = window.innerWidth <= 768;
      setIsMobile(isTouchDevice || isSmallScreen);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Send movement updates
  useEffect(() => {
    if (!disabled) {
      onMove(activeDirections);
    }
  }, [activeDirections, onMove, disabled]);

  const handleDirectionStart = useCallback((direction: 'up' | 'down' | 'left' | 'right') => {
    if (disabled) return;
    setActiveDirections(prev => ({ ...prev, [direction]: true }));
  }, [disabled]);

  const handleDirectionEnd = useCallback((direction: 'up' | 'down' | 'left' | 'right') => {
    setActiveDirections(prev => ({ ...prev, [direction]: false }));
  }, []);

  const handleAllDirectionsEnd = useCallback(() => {
    setActiveDirections({ up: false, down: false, left: false, right: false });
  }, []);

  // Prevent default touch behavior to avoid scrolling
  const preventScroll = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
  }, []);

  if (!isMobile) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[45] pointer-events-none pb-4 px-4">
      <div className="flex justify-between items-end max-w-lg mx-auto">
        {/* D-Pad */}
        <div 
          className="pointer-events-auto select-none"
          onTouchEnd={handleAllDirectionsEnd}
          onTouchCancel={handleAllDirectionsEnd}
        >
          <div className="relative w-36 h-36">
            {/* Up */}
            <button
              className={`absolute top-0 left-1/2 -translate-x-1/2 w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-all ${
                activeDirections.up
                  ? 'bg-white/40 scale-110'
                  : 'bg-black/50 backdrop-blur'
              } ${disabled ? 'opacity-50' : ''}`}
              onTouchStart={(e) => { preventScroll(e); handleDirectionStart('up'); }}
              onTouchEnd={() => handleDirectionEnd('up')}
              disabled={disabled}
            >
              ▲
            </button>

            {/* Down */}
            <button
              className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-all ${
                activeDirections.down
                  ? 'bg-white/40 scale-110'
                  : 'bg-black/50 backdrop-blur'
              } ${disabled ? 'opacity-50' : ''}`}
              onTouchStart={(e) => { preventScroll(e); handleDirectionStart('down'); }}
              onTouchEnd={() => handleDirectionEnd('down')}
              disabled={disabled}
            >
              ▼
            </button>

            {/* Left */}
            <button
              className={`absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-all ${
                activeDirections.left
                  ? 'bg-white/40 scale-110'
                  : 'bg-black/50 backdrop-blur'
              } ${disabled ? 'opacity-50' : ''}`}
              onTouchStart={(e) => { preventScroll(e); handleDirectionStart('left'); }}
              onTouchEnd={() => handleDirectionEnd('left')}
              disabled={disabled}
            >
              ◀
            </button>

            {/* Right */}
            <button
              className={`absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-all ${
                activeDirections.right
                  ? 'bg-white/40 scale-110'
                  : 'bg-black/50 backdrop-blur'
              } ${disabled ? 'opacity-50' : ''}`}
              onTouchStart={(e) => { preventScroll(e); handleDirectionStart('right'); }}
              onTouchEnd={() => handleDirectionEnd('right')}
              disabled={disabled}
            >
              ▶
            </button>

            {/* Center indicator */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/30 backdrop-blur border-2 border-white/20" />
          </div>
        </div>

        {/* Action Button */}
        <div className="pointer-events-auto select-none">
          <button
            className={`w-20 h-20 rounded-full flex flex-col items-center justify-center text-white font-bold transition-all ${
              disabled
                ? 'bg-slate-600/50 opacity-50'
                : 'bg-gradient-to-br from-yellow-500 to-orange-600 active:scale-95 active:from-yellow-400 active:to-orange-500 shadow-lg shadow-orange-500/30'
            }`}
            onTouchStart={preventScroll}
            onClick={onInteract}
            disabled={disabled}
          >
            <span className="text-2xl">👆</span>
            <span className="text-xs mt-1">INTERACT</span>
          </button>
        </div>
      </div>

      {/* Movement indicator text */}
      <div className="text-center mt-2 text-white/50 text-xs">
        Use D-pad to move • Tap button to interact
      </div>
    </div>
  );
};

export default MobileControls;
