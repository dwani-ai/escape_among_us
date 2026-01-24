'use client';

import React, { useEffect, useState } from 'react';

interface PointsPopupProps {
  points: number;
  bonusText?: string;
  show: boolean;
  isPositive?: boolean;
}

export const PointsPopup: React.FC<PointsPopupProps> = ({ 
  points, 
  bonusText, 
  show,
  isPositive = true 
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setVisible(true);
      const timer = setTimeout(() => setVisible(false), 1500);
      return () => clearTimeout(timer);
    }
  }, [show, points]);

  if (!visible) return null;

  return (
    <div className="fixed top-1/3 left-1/2 -translate-x-1/2 z-50 pointer-events-none animate-points-float">
      <div className={`text-center ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
        <div className="text-4xl md:text-5xl font-black drop-shadow-lg">
          {isPositive ? '+' : ''}{points}
        </div>
        {bonusText && (
          <div className="text-sm md:text-base font-bold text-yellow-400 mt-1">
            {bonusText}
          </div>
        )}
      </div>
    </div>
  );
};

export default PointsPopup;
