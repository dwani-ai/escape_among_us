'use client';

import React from 'react';
import { useVoice } from '@/hooks/useVoice';

interface VoiceButtonProps {
  text: string;
  className?: string;
}

export const VoiceButton: React.FC<VoiceButtonProps> = ({ text, className = '' }) => {
  const { speak, stop, isPlaying, isLoading } = useVoice();

  const handleClick = () => {
    if (isPlaying) {
      stop();
    } else {
      speak(text);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
        isPlaying
          ? 'bg-red-500 hover:bg-red-400 text-white'
          : 'bg-blue-500 hover:bg-blue-400 text-white'
      } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      title={isPlaying ? 'Stop voice' : 'Play voice hint'}
    >
      {isLoading ? (
        <span className="animate-spin">⏳</span>
      ) : isPlaying ? (
        <span>🔇</span>
      ) : (
        <span>🔊</span>
      )}
      <span className="text-sm font-medium">
        {isLoading ? 'Loading...' : isPlaying ? 'Stop' : 'Voice Hint'}
      </span>
    </button>
  );
};

export default VoiceButton;
