'use client';

import React, { useEffect, useRef, useCallback } from 'react';
import { useGameStore, getItemNearPlayer } from '@/lib/gameStore';
import { rooms } from '@/data/rooms';
import { KeysPressed } from '@/lib/types';
import AmongUsCharacter from './AmongUsCharacter';
import InteractiveItemComponent from './InteractiveItem';
import ExitDoor from './ExitDoor';

export const GameCanvas: React.FC = () => {
  const keysPressed = useRef<KeysPressed>({ up: false, down: false, left: false, right: false });
  const gameLoopRef = useRef<number | null>(null);
  const aiUpdateRef = useRef<number | null>(null);

  const {
    players,
    currentRoomIndex,
    completedItems,
    movePlayer,
    interactWithItem,
    updateAIPlayer,
    gameMode,
    canExitRoom,
    setTransitioning,
    isGameOver,
  } = useGameStore();

  const currentRoom = rooms[currentRoomIndex];
  const mainPlayer = players.find(p => !p.isAI);
  const aiPlayer = players.find(p => p.isAI);

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameMode !== 'exploration') return;
      
      switch (e.key.toLowerCase()) {
        case 'w':
        case 'arrowup':
          keysPressed.current.up = true;
          break;
        case 's':
        case 'arrowdown':
          keysPressed.current.down = true;
          break;
        case 'a':
        case 'arrowleft':
          keysPressed.current.left = true;
          break;
        case 'd':
        case 'arrowright':
          keysPressed.current.right = true;
          break;
        case 'e':
        case ' ':
          // Interact with nearby item
          if (mainPlayer) {
            const nearbyItem = getItemNearPlayer(mainPlayer, currentRoom.items, completedItems);
            if (nearbyItem) {
              interactWithItem(nearbyItem);
            } else if (canExitRoom) {
              setTransitioning(true);
            }
          }
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.key.toLowerCase()) {
        case 'w':
        case 'arrowup':
          keysPressed.current.up = false;
          break;
        case 's':
        case 'arrowdown':
          keysPressed.current.down = false;
          break;
        case 'a':
        case 'arrowleft':
          keysPressed.current.left = false;
          break;
        case 'd':
        case 'arrowright':
          keysPressed.current.right = false;
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameMode, mainPlayer, currentRoom.items, completedItems, interactWithItem, canExitRoom, setTransitioning]);

  // Game loop for smooth movement
  useEffect(() => {
    if (isGameOver) return;

    const gameLoop = () => {
      if (gameMode !== 'exploration') {
        gameLoopRef.current = requestAnimationFrame(gameLoop);
        return;
      }

      const keys = keysPressed.current;
      let dx = 0;
      let dy = 0;

      if (keys.up) dy -= 1;
      if (keys.down) dy += 1;
      if (keys.left) dx -= 1;
      if (keys.right) dx += 1;

      // Normalize diagonal movement
      if (dx !== 0 && dy !== 0) {
        const len = Math.sqrt(dx * dx + dy * dy);
        dx /= len;
        dy /= len;
      }

      if (dx !== 0 || dy !== 0) {
        movePlayer('1', dx, dy);
      }

      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameMode, movePlayer, isGameOver]);

  // AI update loop (slower)
  useEffect(() => {
    if (isGameOver) return;

    const aiLoop = () => {
      if (gameMode === 'exploration') {
        updateAIPlayer();
      }
      aiUpdateRef.current = window.setTimeout(aiLoop, 100);
    };

    aiUpdateRef.current = window.setTimeout(aiLoop, 100);

    return () => {
      if (aiUpdateRef.current) {
        clearTimeout(aiUpdateRef.current);
      }
    };
  }, [gameMode, updateAIPlayer, isGameOver]);

  // Check for nearby items for the main player
  const nearbyItem = mainPlayer ? getItemNearPlayer(mainPlayer, currentRoom.items, completedItems) : null;

  return (
    <div 
      className={`relative w-full h-[600px] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br ${currentRoom.backgroundGradient}`}
      style={{ perspective: '1000px' }}
    >
      {/* 3D Room effect - ceiling */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/50 to-transparent z-10" />
      
      {/* Room walls - left */}
      <div 
        className="absolute top-0 left-0 w-16 h-full"
        style={{
          background: 'linear-gradient(90deg, rgba(0,0,0,0.5) 0%, transparent 100%)',
        }}
      />
      
      {/* Room walls - right */}
      <div 
        className="absolute top-0 right-0 w-16 h-full"
        style={{
          background: 'linear-gradient(-90deg, rgba(0,0,0,0.5) 0%, transparent 100%)',
        }}
      />

      {/* 3D Floor with grid */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-[70%]"
        style={{
          background: `
            linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.3) 100%),
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 49px,
              rgba(255,255,255,0.1) 49px,
              rgba(255,255,255,0.1) 50px
            ),
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 49px,
              rgba(255,255,255,0.1) 49px,
              rgba(255,255,255,0.1) 50px
            )
          `,
          transform: 'perspective(500px) rotateX(30deg)',
          transformOrigin: 'bottom center',
        }}
      />

      {/* Room name banner */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20">
        <div 
          className="px-6 py-2 rounded-full text-white font-bold text-lg shadow-lg backdrop-blur-sm"
          style={{ backgroundColor: `${currentRoom.accentColor}CC` }}
        >
          <span className="mr-2">{currentRoom.icon}</span>
          {currentRoom.name}
        </div>
      </div>

      {/* Interactive items */}
      {currentRoom.items.map((item) => (
        <InteractiveItemComponent
          key={item.id}
          item={item}
          isCompleted={completedItems.has(item.id)}
          isNearPlayer={nearbyItem?.id === item.id}
          onClick={() => {
            if (nearbyItem?.id === item.id) {
              interactWithItem(item);
            }
          }}
        />
      ))}

      {/* Exit door */}
      <ExitDoor
        position={currentRoom.exitDoor}
        isUnlocked={currentRoom.items.every(item => completedItems.has(item.id))}
        isPlayerNear={canExitRoom}
      />

      {/* AI Player */}
      {aiPlayer && aiPlayer.isAlive && (
        <div
          className="absolute transition-all duration-100 z-30"
          style={{
            left: `${aiPlayer.position.x}%`,
            top: `${aiPlayer.position.y}%`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div className="relative">
            <AmongUsCharacter
              color={aiPlayer.color}
              size={70}
              isAlive={aiPlayer.isAlive}
              isMoving={aiPlayer.isMoving}
              direction={aiPlayer.direction === 'left' ? 'left' : 'right'}
            />
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black/70 px-2 py-0.5 rounded text-xs text-white whitespace-nowrap">
              {aiPlayer.name} 🤖
            </div>
          </div>
        </div>
      )}

      {/* Main Player */}
      {mainPlayer && mainPlayer.isAlive && (
        <div
          className="absolute transition-all duration-75 z-30"
          style={{
            left: `${mainPlayer.position.x}%`,
            top: `${mainPlayer.position.y}%`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div className="relative">
            <AmongUsCharacter
              color={mainPlayer.color}
              size={70}
              isAlive={mainPlayer.isAlive}
              isMoving={keysPressed.current.up || keysPressed.current.down || keysPressed.current.left || keysPressed.current.right}
              direction={mainPlayer.direction === 'left' ? 'left' : 'right'}
            />
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black/70 px-2 py-0.5 rounded text-xs text-white whitespace-nowrap">
              {mainPlayer.name}
            </div>
          </div>
        </div>
      )}

      {/* Interaction prompt */}
      {nearbyItem && gameMode === 'exploration' && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-40">
          <div className="bg-black/80 backdrop-blur px-6 py-3 rounded-xl text-white text-center animate-bounce">
            <p className="font-bold">{nearbyItem.name}</p>
            <p className="text-sm text-gray-300">Press <kbd className="bg-white/20 px-2 py-0.5 rounded mx-1">E</kbd> or <kbd className="bg-white/20 px-2 py-0.5 rounded mx-1">Space</kbd> to interact</p>
          </div>
        </div>
      )}

      {/* Exit prompt */}
      {canExitRoom && !nearbyItem && gameMode === 'exploration' && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-40">
          <div className="bg-green-600/90 backdrop-blur px-6 py-3 rounded-xl text-white text-center animate-pulse">
            <p className="font-bold">🚪 Exit Unlocked!</p>
            <p className="text-sm">Press <kbd className="bg-white/20 px-2 py-0.5 rounded mx-1">E</kbd> to proceed to next room</p>
          </div>
        </div>
      )}

      {/* Controls hint */}
      <div className="absolute bottom-4 left-4 z-20">
        <div className="bg-black/60 backdrop-blur rounded-lg px-3 py-2 text-xs text-white/70">
          <div className="flex items-center gap-4">
            <div>
              <span className="text-white/50">Move:</span>
              <kbd className="bg-white/20 px-1.5 py-0.5 rounded mx-1">W</kbd>
              <kbd className="bg-white/20 px-1.5 py-0.5 rounded mx-1">A</kbd>
              <kbd className="bg-white/20 px-1.5 py-0.5 rounded mx-1">S</kbd>
              <kbd className="bg-white/20 px-1.5 py-0.5 rounded mx-1">D</kbd>
            </div>
            <div>
              <span className="text-white/50">Interact:</span>
              <kbd className="bg-white/20 px-1.5 py-0.5 rounded mx-1">E</kbd>
            </div>
          </div>
        </div>
      </div>

      {/* Ambient particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full opacity-20 animate-float"
            style={{
              backgroundColor: currentRoom.accentColor,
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

export default GameCanvas;
