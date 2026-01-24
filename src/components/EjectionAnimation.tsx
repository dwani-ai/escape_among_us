'use client';

import React, { useEffect, useState } from 'react';
import { Player } from '@/lib/types';
import AmongUsCharacter from './AmongUsCharacter';

interface EjectionAnimationProps {
  player: Player;
  onComplete: () => void;
}

export const EjectionAnimation: React.FC<EjectionAnimationProps> = ({
  player,
  onComplete,
}) => {
  const [phase, setPhase] = useState<'flying' | 'text' | 'fade'>('flying');
  const [showText, setShowText] = useState(false);
  const [textIndex, setTextIndex] = useState(0);

  const ejectionTexts = [
    `${player.name} was ejected.`,
    `${player.name} was not the impostor.`,
    `${player.name} couldn't escape the room.`,
    `${player.name} failed the quiz.`,
  ];

  const selectedText = ejectionTexts[Math.floor(Math.random() * ejectionTexts.length)];

  useEffect(() => {
    // Phase 1: Flying animation (3 seconds)
    const flyTimer = setTimeout(() => {
      setPhase('text');
      setShowText(true);
    }, 3000);

    // Phase 2: Text display (3 seconds)
    const textTimer = setTimeout(() => {
      setPhase('fade');
    }, 6000);

    // Phase 3: Complete (1 second fade)
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 7000);

    return () => {
      clearTimeout(flyTimer);
      clearTimeout(textTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  // Typewriter effect for text
  useEffect(() => {
    if (showText && textIndex < selectedText.length) {
      const timer = setTimeout(() => {
        setTextIndex(textIndex + 1);
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [showText, textIndex, selectedText]);

  return (
    <div 
      className={`fixed inset-0 z-[100] bg-black transition-opacity duration-1000 ${
        phase === 'fade' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Space background with stars */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Static stars */}
        {[...Array(100)].map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.8 + 0.2,
              animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}

        {/* Moving stars for depth */}
        {[...Array(20)].map((_, i) => (
          <div
            key={`moving-star-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full animate-shooting-star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 50}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${1 + Math.random() * 2}s`,
            }}
          />
        ))}

        {/* Nebula effects */}
        <div 
          className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)',
            left: '10%',
            top: '20%',
          }}
        />
        <div 
          className="absolute w-64 h-64 rounded-full opacity-15 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #ec4899 0%, transparent 70%)',
            right: '15%',
            bottom: '30%',
          }}
        />
      </div>

      {/* Planet in the distance */}
      <div className="absolute bottom-10 left-10 w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-blue-900 opacity-30 blur-sm" />
      
      {/* Spaceship/Room in the distance (where they were ejected from) */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2">
        <div className="relative">
          <div className="w-24 h-16 bg-gradient-to-b from-slate-600 to-slate-800 rounded-lg opacity-60 animate-pulse" />
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-red-500 rounded-full animate-ping" />
          <p className="text-center text-xs text-white/40 mt-2">ESCAPE ROOM</p>
        </div>
      </div>

      {/* Ejected character */}
      <div 
        className={`absolute transition-all ${
          phase === 'flying' 
            ? 'animate-eject-character' 
            : 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'
        }`}
        style={{
          left: phase === 'flying' ? '50%' : undefined,
          top: phase === 'flying' ? '15%' : undefined,
        }}
      >
        <div className={`relative ${phase === 'flying' ? 'animate-tumble' : ''}`}>
          <AmongUsCharacter
            color={player.color}
            size={phase === 'flying' ? 100 : 150}
            isAlive={false}
          />
          
          {/* Ghost effect during flying */}
          {phase === 'flying' && (
            <>
              <div className="absolute inset-0 opacity-30 blur-sm animate-pulse">
                <AmongUsCharacter color={player.color} size={100} isAlive={false} />
              </div>
              {/* Trail effect */}
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="absolute opacity-20"
                  style={{
                    transform: `translateY(${-30 - i * 20}px) scale(${1 - i * 0.15})`,
                    filter: `blur(${i * 2}px)`,
                  }}
                >
                  <AmongUsCharacter color={player.color} size={100} isAlive={false} />
                </div>
              ))}
            </>
          )}
        </div>
      </div>

      {/* Ejection text */}
      {showText && (
        <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 text-center">
          <div className="bg-black/50 backdrop-blur-sm px-8 py-4 rounded-2xl">
            <p className="text-white text-3xl md:text-4xl font-bold tracking-wide">
              {selectedText.substring(0, textIndex)}
              <span className="animate-pulse">|</span>
            </p>
          </div>
          
          {/* Subtitle after main text */}
          {textIndex >= selectedText.length && (
            <p className="text-red-400 text-lg mt-4 animate-pulse">
              3 wrong answers... Game Over
            </p>
          )}
        </div>
      )}

      {/* Dramatic vignette effect */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, transparent 30%, rgba(0,0,0,0.8) 100%)',
        }}
      />

      {/* Emergency alert borders */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-1 bg-red-500 animate-pulse" />
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-red-500 animate-pulse" />
        <div className="absolute top-0 bottom-0 left-0 w-1 bg-red-500 animate-pulse" />
        <div className="absolute top-0 bottom-0 right-0 w-1 bg-red-500 animate-pulse" />
      </div>

      {/* Skip hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <p className="text-white/30 text-sm">Press any key to skip</p>
      </div>
    </div>
  );
};

export default EjectionAnimation;
