'use client';

import React from 'react';
import { Room as RoomType } from '@/lib/types';
import AmongUsCharacter from './AmongUsCharacter';
import { useGameStore } from '@/lib/gameStore';

interface RoomProps {
  room: RoomType;
  children?: React.ReactNode;
}

export const Room: React.FC<RoomProps> = ({ room, children }) => {
  const { player } = useGameStore();

  return (
    <div className={`relative w-full h-[500px] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br ${room.backgroundGradient}`}>
      {/* Room ceiling effect */}
      <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-black/30 to-transparent" />
      
      {/* Room floor effect */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/40 to-transparent" />
      
      {/* Grid floor pattern */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-40"
        style={{
          background: `
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          transform: 'perspective(500px) rotateX(60deg)',
          transformOrigin: 'bottom',
        }}
      />
      
      {/* Room decorations based on theme */}
      <RoomDecorations theme={room.theme} />
      
      {/* Room name banner */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
        <div 
          className="px-6 py-2 rounded-full text-white font-bold text-lg shadow-lg backdrop-blur-sm"
          style={{ backgroundColor: `${room.accentColor}CC` }}
        >
          <span className="mr-2">{room.icon}</span>
          {room.name}
        </div>
      </div>
      
      {/* Player character */}
      <div 
        className="absolute transition-all duration-300 z-20"
        style={{
          left: `${player.position.x}%`,
          top: `${player.position.y}%`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <AmongUsCharacter 
          color={player.color} 
          size={80} 
          isAlive={player.isAlive}
        />
      </div>
      
      {/* Content overlay */}
      <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
        <div className="pointer-events-auto">
          {children}
        </div>
      </div>
      
      {/* Ambient particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full opacity-30 animate-float"
            style={{
              backgroundColor: room.accentColor,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

const RoomDecorations: React.FC<{ theme: string }> = ({ theme }) => {
  switch (theme) {
    case 'seven-wonders':
      return (
        <>
          {/* Pyramids */}
          <div className="absolute bottom-32 left-10 w-0 h-0 border-l-[40px] border-r-[40px] border-b-[70px] border-l-transparent border-r-transparent border-b-amber-600/60" />
          <div className="absolute bottom-32 left-24 w-0 h-0 border-l-[30px] border-r-[30px] border-b-[50px] border-l-transparent border-r-transparent border-b-amber-500/50" />
          {/* Column */}
          <div className="absolute bottom-32 right-16 w-8 h-24 bg-stone-300/40 rounded-t-lg">
            <div className="w-12 h-3 bg-stone-300/40 absolute -top-1 -left-2 rounded" />
            <div className="w-12 h-3 bg-stone-300/40 absolute -bottom-1 -left-2 rounded" />
          </div>
        </>
      );
    case 'world-cup':
      return (
        <>
          {/* Goal posts */}
          <div className="absolute bottom-32 right-8 w-32 h-20 border-4 border-white/40 border-b-0 rounded-t-lg" />
          {/* Soccer ball */}
          <div className="absolute bottom-36 left-20 w-10 h-10 rounded-full bg-white/60 flex items-center justify-center text-2xl">
            ⚽
          </div>
          {/* Trophy */}
          <div className="absolute top-20 right-20 text-4xl animate-pulse">🏆</div>
        </>
      );
    case 'space-travel':
      return (
        <>
          {/* Stars */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 60}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
          {/* Planet */}
          <div className="absolute top-16 right-16 w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 to-red-600 opacity-60">
            <div className="absolute w-24 h-3 bg-orange-300/40 rounded-full top-1/2 -left-4 -translate-y-1/2 rotate-12" />
          </div>
          {/* Rocket */}
          <div className="absolute bottom-40 left-16 text-4xl transform -rotate-45">🚀</div>
        </>
      );
    case 'maths-logic':
      return (
        <>
          {/* Math symbols floating */}
          <div className="absolute top-20 left-20 text-4xl text-cyan-300/40 font-bold animate-float">π</div>
          <div className="absolute top-32 right-24 text-3xl text-cyan-300/40 font-bold animate-float" style={{ animationDelay: '1s' }}>∑</div>
          <div className="absolute bottom-40 left-32 text-3xl text-cyan-300/40 font-bold animate-float" style={{ animationDelay: '2s' }}>∞</div>
          {/* Calculator */}
          <div className="absolute bottom-36 right-20 w-12 h-16 bg-gray-700/50 rounded-lg flex items-center justify-center">
            <div className="text-2xl">🧮</div>
          </div>
        </>
      );
    case 'science-physics':
      return (
        <>
          {/* Atom */}
          <div className="absolute top-24 left-20 text-5xl animate-spin-slow opacity-40">⚛️</div>
          {/* Flask */}
          <div className="absolute bottom-36 right-16 text-4xl">🧪</div>
          {/* DNA */}
          <div className="absolute top-32 right-20 text-3xl animate-pulse">🧬</div>
          {/* Light bulb */}
          <div className="absolute bottom-40 left-24 text-3xl animate-pulse">💡</div>
        </>
      );
    default:
      return null;
  }
};

export default Room;
