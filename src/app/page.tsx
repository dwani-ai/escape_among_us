'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useSocket } from '@/hooks/useSocket';
import { rooms } from '@/data/rooms';
import { PlayerColor, InteractiveItem, Question } from '@/lib/types';
import Lobby from '@/components/Lobby';
import MultiplayerHUD from '@/components/MultiplayerHUD';
import AmongUsCharacter from '@/components/AmongUsCharacter';
import InteractiveItemComponent from '@/components/InteractiveItem';
import ExitDoor from '@/components/ExitDoor';
import EjectionAnimation from '@/components/EjectionAnimation';
import VictoryAnimation from '@/components/VictoryAnimation';
import CompetitionLostAnimation from '@/components/CompetitionLostAnimation';
import CluePanel from '@/components/CluePanel';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [localPosition, setLocalPosition] = useState({ x: 15, y: 70 });
  const [localDirection, setLocalDirection] = useState<'left' | 'right'>('right');
  const [completedItems, setCompletedItems] = useState<string[]>([]);
  const [wrongAnswers, setWrongAnswers] = useState(0);
  const [score, setScore] = useState(0);
  const [currentRoomIndex, setCurrentRoomIndex] = useState(0);
  const [activeQuestion, setActiveQuestion] = useState<Question | null>(null);
  const [activeItem, setActiveItem] = useState<InteractiveItem | null>(null);
  const [showingHint, setShowingHint] = useState(false);
  const [isEjecting, setIsEjecting] = useState(false);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const [isCompetitionLost, setIsCompetitionLost] = useState(false);
  const [competitionWinner, setCompetitionWinner] = useState<string>('');
  const [isFinished, setIsFinished] = useState(false);
  const [nearbyItem, setNearbyItem] = useState<InteractiveItem | null>(null);
  const [canExit, setCanExit] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const keysPressed = useRef({ up: false, down: false, left: false, right: false });
  const gameLoopRef = useRef<number | null>(null);

  const {
    isConnected,
    gameSession,
    playerId,
    error,
    chatMessages,
    competitionLost,
    createGame,
    joinGame,
    toggleReady,
    startGame,
    sendMovement,
    sendItemCompleted,
    sendWrongAnswer,
    sendRoomCompleted,
    sendChatMessage,
    leaveGame,
    clearCompetitionLost,
  } = useSocket();

  // Hydration fix
  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle competition lost event
  useEffect(() => {
    if (competitionLost) {
      setIsCompetitionLost(true);
      setCompetitionWinner(competitionLost.winnerName);
      clearCompetitionLost();
    }
  }, [competitionLost, clearCompetitionLost]);

  // Get current player and room data
  const currentPlayer = gameSession?.players.find(p => p.id === playerId);
  const roomOrder = currentPlayer?.roomOrder ?? [0, 1, 2, 3, 4];
  const actualRoomIndex = roomOrder[currentRoomIndex] ?? currentRoomIndex;
  const currentRoom = rooms[actualRoomIndex];
  const maxWrongAnswers = 3;

  // Find players in the same actual room (competitors)
  const playersInSameRoom = gameSession?.players.filter(p => {
    if (p.id === playerId || !p.isAlive) return false;
    const playerActualRoom = p.roomOrder?.[p.currentRoomIndex] ?? p.currentRoomIndex;
    return playerActualRoom === actualRoomIndex && p.currentRoomIndex === currentRoomIndex;
  }) ?? [];

  // Keyboard controls
  useEffect(() => {
    if (!gameSession || gameSession.status !== 'playing' || activeQuestion || isEjecting || isCelebrating || isFinished || isCompetitionLost) {
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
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
          if (nearbyItem) {
            handleInteract(nearbyItem);
          } else if (canExit) {
            handleExitRoom();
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
  }, [gameSession, activeQuestion, nearbyItem, canExit, isEjecting, isCelebrating, isFinished, isCompetitionLost]);

  // Game loop
  useEffect(() => {
    if (!gameSession || gameSession.status !== 'playing' || activeQuestion || isEjecting || isCelebrating || isFinished || isCompetitionLost) {
      return;
    }

    const MOVE_SPEED = 1.5;

    const gameLoop = () => {
      const keys = keysPressed.current;
      let dx = 0;
      let dy = 0;

      if (keys.up) dy -= 1;
      if (keys.down) dy += 1;
      if (keys.left) dx -= 1;
      if (keys.right) dx += 1;

      if (dx !== 0 || dy !== 0) {
        // Normalize diagonal movement
        if (dx !== 0 && dy !== 0) {
          const len = Math.sqrt(dx * dx + dy * dy);
          dx /= len;
          dy /= len;
        }

        setLocalPosition(prev => {
          const newX = Math.max(5, Math.min(95, prev.x + dx * MOVE_SPEED));
          const newY = Math.max(15, Math.min(85, prev.y + dy * MOVE_SPEED));
          
          // Send to server
          const newDir = dx > 0 ? 'right' : dx < 0 ? 'left' : localDirection;
          if (newDir !== localDirection) setLocalDirection(newDir as 'left' | 'right');
          sendMovement({ x: newX, y: newY }, newDir);

          return { x: newX, y: newY };
        });
      }

      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameSession, sendMovement, localDirection, activeQuestion, isEjecting, isCelebrating, isFinished, isCompetitionLost]);

  // Check for nearby items and exit
  useEffect(() => {
    if (!currentRoom || activeQuestion) return;

    const INTERACTION_DISTANCE = 12;

    // Check items
    let foundItem: InteractiveItem | null = null;
    for (const item of currentRoom.items) {
      if (completedItems.includes(item.id)) continue;
      
      const dist = Math.sqrt(
        Math.pow(localPosition.x - item.position.x, 2) +
        Math.pow(localPosition.y - item.position.y, 2)
      );
      
      if (dist < INTERACTION_DISTANCE) {
        foundItem = item;
        break;
      }
    }
    setNearbyItem(foundItem);

    // Check exit
    const allCompleted = currentRoom.items.every(item => completedItems.includes(item.id));
    const exitDoor = currentRoom.exitDoor;
    const distToExit = Math.sqrt(
      Math.pow(localPosition.x - exitDoor.x, 2) +
      Math.pow(localPosition.y - exitDoor.y, 2)
    );
    setCanExit(allCompleted && distToExit < INTERACTION_DISTANCE);
  }, [localPosition, currentRoom, completedItems, activeQuestion]);

  const handleInteract = (item: InteractiveItem) => {
    const question = currentRoom?.questions.find(q => q.id === item.questionId);
    if (question) {
      setActiveItem(item);
      setActiveQuestion(question);
    }
  };

  const handleExitRoom = () => {
    if (currentRoomIndex >= 4) {
      // Finished all rooms!
      setIsCelebrating(true);
      sendRoomCompleted(5);
    } else {
      // Move to next room
      setIsTransitioning(true);
      sendRoomCompleted(currentRoomIndex + 1);
      setTimeout(() => {
        setCurrentRoomIndex(prev => prev + 1);
        setCompletedItems([]);
        setLocalPosition({ x: 15, y: 70 });
        setIsTransitioning(false);
      }, 2000);
    }
  };

  const handleAnswer = (answerIndex: number) => {
    if (!activeQuestion || !activeItem) return;

    const isCorrect = answerIndex === activeQuestion.correctAnswer;
    
    if (isCorrect) {
      const newScore = score + 100 + (showingHint ? 0 : 50);
      setScore(newScore);
      setCompletedItems(prev => [...prev, activeItem.id]);
      sendItemCompleted(activeItem.id, newScore);
      
      setTimeout(() => {
        setActiveQuestion(null);
        setActiveItem(null);
        setShowingHint(false);
      }, 1500);
    } else {
      const newWrong = wrongAnswers + 1;
      setWrongAnswers(newWrong);
      sendWrongAnswer(newWrong);

      if (newWrong >= maxWrongAnswers) {
        setTimeout(() => {
          setActiveQuestion(null);
          setActiveItem(null);
          setIsEjecting(true);
        }, 2000);
      }
    }
  };

  const handleEjectionComplete = () => {
    setIsEjecting(false);
    setIsFinished(true);
  };

  const handleVictoryComplete = () => {
    setIsCelebrating(false);
    setIsFinished(true);
  };

  const handleCompetitionLostComplete = () => {
    setIsCompetitionLost(false);
    setIsFinished(true);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin text-6xl mb-4">🚀</div>
          <p className="text-white/60">Loading Escape Among Us...</p>
        </div>
      </div>
    );
  }

  // Show lobby if no active game
  if (!gameSession || gameSession.status === 'waiting') {
    return (
      <Lobby
        isConnected={isConnected}
        gameSession={gameSession}
        playerId={playerId}
        error={error}
        onCreateGame={(name, color) => createGame(name, color)}
        onJoinGame={(code, name, color) => joinGame(code, name, color)}
        onToggleReady={toggleReady}
        onStartGame={startGame}
        onLeaveGame={leaveGame}
      />
    );
  }

  // Game finished screen
  if (isFinished) {
    const wasEjectedByCompetition = isCompetitionLost;
    const wasEjectedByWrongAnswers = wrongAnswers >= maxWrongAnswers;
    const escaped = !wasEjectedByCompetition && !wasEjectedByWrongAnswers && currentRoomIndex >= 4;

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
        <div className="bg-slate-800/90 backdrop-blur rounded-3xl p-8 max-w-md w-full text-center">
          <div className="mb-6">
            <AmongUsCharacter
              color={currentPlayer?.color || 'red'}
              size={120}
              isAlive={escaped}
            />
          </div>

          <h1 className={`text-4xl font-black mb-4 ${
            escaped ? 'text-green-400' : 'text-red-400'
          }`}>
            {escaped ? '🎉 ESCAPED!' : '💀 EJECTED!'}
          </h1>

          {wasEjectedByCompetition && (
            <p className="text-orange-400 mb-4">
              {competitionWinner} completed the room first!
            </p>
          )}

          <div className="bg-slate-900/50 rounded-xl p-4 mb-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-slate-400 text-sm">Score</p>
                <p className="text-2xl font-bold text-yellow-400">{score}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Rooms</p>
                <p className="text-2xl font-bold text-white">{currentRoomIndex + (escaped ? 1 : 0)}/5</p>
              </div>
            </div>
          </div>

          {/* Other players status */}
          <div className="mb-6">
            <p className="text-slate-400 text-sm mb-3">Other Players</p>
            <div className="flex justify-center gap-4 flex-wrap">
              {gameSession.players
                .filter(p => p.id !== playerId)
                .map(p => (
                  <div key={p.id} className="text-center">
                    <AmongUsCharacter color={p.color} size={40} isAlive={p.isAlive} />
                    <p className="text-xs text-white mt-1">{p.name}</p>
                    <p className="text-xs text-slate-500">
                      {p.currentRoomIndex >= 5 ? '🏆 Escaped' : p.isAlive ? `Room ${p.currentRoomIndex + 1}` : '💀 Ejected'}
                    </p>
                  </div>
                ))}
            </div>
          </div>

          <button
            onClick={() => {
              leaveGame();
              setIsFinished(false);
              setIsCompetitionLost(false);
              setCompetitionWinner('');
              setWrongAnswers(0);
              setScore(0);
              setCurrentRoomIndex(0);
              setCompletedItems([]);
              setLocalPosition({ x: 15, y: 70 });
            }}
            className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white transition-all duration-200 hover:scale-105"
          >
            🏠 Back to Lobby
          </button>
        </div>
      </div>
    );
  }

  // Main game view
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Multiplayer HUD */}
        <MultiplayerHUD
          players={gameSession.players}
          currentPlayerId={playerId}
          currentRoomIndex={currentRoomIndex}
          actualRoomIndex={actualRoomIndex}
          completedItems={completedItems}
          wrongAnswers={wrongAnswers}
          maxWrongAnswers={maxWrongAnswers}
          gameCode={gameSession.code}
          chatMessages={chatMessages}
          onSendMessage={sendChatMessage}
        />

        {/* Game Canvas */}
        <div 
          className={`relative w-full h-[600px] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br ${currentRoom?.backgroundGradient}`}
          style={{ perspective: '1000px' }}
        >
          {/* Room effects */}
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/50 to-transparent z-10" />
          <div className="absolute top-0 left-0 w-16 h-full" style={{ background: 'linear-gradient(90deg, rgba(0,0,0,0.5) 0%, transparent 100%)' }} />
          <div className="absolute top-0 right-0 w-16 h-full" style={{ background: 'linear-gradient(-90deg, rgba(0,0,0,0.5) 0%, transparent 100%)' }} />

          {/* Floor */}
          <div 
            className="absolute bottom-0 left-0 right-0 h-[70%]"
            style={{
              background: `
                linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.3) 100%),
                repeating-linear-gradient(90deg, transparent, transparent 49px, rgba(255,255,255,0.1) 49px, rgba(255,255,255,0.1) 50px),
                repeating-linear-gradient(0deg, transparent, transparent 49px, rgba(255,255,255,0.1) 49px, rgba(255,255,255,0.1) 50px)
              `,
              transform: 'perspective(500px) rotateX(30deg)',
              transformOrigin: 'bottom center',
            }}
          />

          {/* Room banner */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20">
            <div 
              className="px-6 py-2 rounded-full text-white font-bold text-lg shadow-lg backdrop-blur-sm"
              style={{ backgroundColor: `${currentRoom?.accentColor}CC` }}
            >
              <span className="mr-2">{currentRoom?.icon}</span>
              {currentRoom?.name}
              {playersInSameRoom.length > 0 && (
                <span className="ml-2 text-red-300 animate-pulse">⚔️ RACE!</span>
              )}
            </div>
          </div>

          {/* Interactive items */}
          {currentRoom?.items.map((item) => (
            <InteractiveItemComponent
              key={item.id}
              item={item}
              isCompleted={completedItems.includes(item.id)}
              isNearPlayer={nearbyItem?.id === item.id}
              onClick={() => nearbyItem?.id === item.id && handleInteract(item)}
            />
          ))}

          {/* Exit door */}
          {currentRoom && (
            <ExitDoor
              position={currentRoom.exitDoor}
              isUnlocked={currentRoom.items.every(item => completedItems.includes(item.id))}
              isPlayerNear={canExit}
            />
          )}

          {/* Other players in same room */}
          {gameSession.players
            .filter(p => {
              if (p.id === playerId || !p.isAlive) return false;
              const playerActualRoom = p.roomOrder?.[p.currentRoomIndex] ?? p.currentRoomIndex;
              return playerActualRoom === actualRoomIndex;
            })
            .map(player => (
              <div
                key={player.id}
                className="absolute transition-all duration-150 z-25"
                style={{
                  left: `${player.position.x}%`,
                  top: `${player.position.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div className="relative opacity-90">
                  <AmongUsCharacter
                    color={player.color}
                    size={60}
                    isAlive={player.isAlive}
                    direction={player.direction === 'left' ? 'left' : 'right'}
                  />
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-red-600/80 px-2 py-0.5 rounded text-xs text-white whitespace-nowrap">
                    ⚔️ {player.name}
                  </div>
                </div>
              </div>
            ))}

          {/* Current player */}
          {currentPlayer && (
            <div
              className="absolute transition-all duration-75 z-30"
              style={{
                left: `${localPosition.x}%`,
                top: `${localPosition.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <div className="relative">
                <AmongUsCharacter
                  color={currentPlayer.color}
                  size={70}
                  isAlive={currentPlayer.isAlive}
                  direction={localDirection}
                />
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black/70 px-2 py-0.5 rounded text-xs text-white whitespace-nowrap">
                  {currentPlayer.name} ⭐
                </div>
              </div>
            </div>
          )}

          {/* Interaction prompts */}
          {nearbyItem && !activeQuestion && (
            <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-40">
              <div className="bg-black/80 backdrop-blur px-6 py-3 rounded-xl text-white text-center animate-bounce">
                <p className="font-bold">{nearbyItem.name}</p>
                <p className="text-sm text-gray-300">Press <kbd className="bg-white/20 px-2 py-0.5 rounded mx-1">E</kbd> to interact</p>
              </div>
            </div>
          )}

          {canExit && !nearbyItem && !activeQuestion && (
            <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-40">
              <div className="bg-green-600/90 backdrop-blur px-6 py-3 rounded-xl text-white text-center animate-pulse">
                <p className="font-bold">🚪 Exit Unlocked!</p>
                <p className="text-sm">Press <kbd className="bg-white/20 px-2 py-0.5 rounded mx-1">E</kbd> to proceed</p>
                {playersInSameRoom.length > 0 && (
                  <p className="text-yellow-300 text-xs mt-1">⚡ Hurry! You&apos;ll eject competitors!</p>
                )}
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
        </div>

        {/* Clue panel */}
        {currentRoom && <CluePanel room={currentRoom} />}

        {/* Room description */}
        <div className="mt-4 text-center">
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            {currentRoom?.description}
          </p>
        </div>
      </div>

      {/* Quiz Modal */}
      {activeQuestion && activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="relative max-w-lg w-full mx-4 animate-scale-in">
            <div className="bg-slate-900/95 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-slate-700">
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-700">
                <span className="text-4xl">{activeItem.icon}</span>
                <div>
                  <h3 className="text-lg font-bold text-white">{activeItem.name}</h3>
                  <p className="text-sm text-slate-400">{activeItem.description}</p>
                </div>
              </div>

              {/* Competition warning */}
              {playersInSameRoom.length > 0 && (
                <div className="mb-4 p-2 bg-red-500/20 border border-red-500/50 rounded-lg">
                  <p className="text-red-400 text-sm text-center font-bold">
                    ⚡ {playersInSameRoom.length} competitor{playersInSameRoom.length > 1 ? 's' : ''} in room - hurry!
                  </p>
                </div>
              )}

              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-slate-400">Answer correctly:</span>
                <div className="flex gap-1">
                  {[...Array(maxWrongAnswers)].map((_, i) => (
                    <span key={i} className={`text-xl ${i < maxWrongAnswers - wrongAnswers ? 'text-red-500' : 'text-slate-600'}`}>
                      {i < maxWrongAnswers - wrongAnswers ? '❤️' : '🖤'}
                    </span>
                  ))}
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-6">{activeQuestion.question}</h3>

              <div className="space-y-3 mb-6">
                {activeQuestion.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    className="w-full p-4 rounded-xl text-left text-white font-medium transition-all duration-200 border-2 bg-slate-800 hover:bg-slate-700 border-slate-600 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-700 mr-3 text-sm">
                      {String.fromCharCode(65 + index)}
                    </span>
                    {option}
                  </button>
                ))}
              </div>

              <div className="border-t border-slate-700 pt-4">
                <button
                  onClick={() => setShowingHint(!showingHint)}
                  className="flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors"
                >
                  <span className="text-xl">💡</span>
                  <span className="text-sm font-medium">
                    {showingHint ? 'Hide Hint' : 'Need a Hint?'} (-50 pts)
                  </span>
                </button>

                {showingHint && (
                  <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                    <p className="text-amber-200 text-sm">{activeQuestion.hint}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Transition overlay */}
      {isTransitioning && (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-green-400 mb-4">✓ Room Cleared!</h2>
            <p className="text-white">Moving to next room...</p>
            <div className="mt-4 w-48 h-2 bg-white/20 rounded-full overflow-hidden mx-auto">
              <div className="h-full bg-green-500 animate-loading-bar" />
            </div>
          </div>
        </div>
      )}

      {/* Competition Lost Animation */}
      {isCompetitionLost && currentPlayer && (
        <CompetitionLostAnimation
          playerName={currentPlayer.name}
          playerColor={currentPlayer.color}
          winnerName={competitionWinner}
          onComplete={handleCompetitionLostComplete}
        />
      )}

      {/* Ejection Animation (wrong answers) */}
      {isEjecting && currentPlayer && (
        <EjectionAnimation
          player={{
            id: currentPlayer.id,
            name: currentPlayer.name,
            color: currentPlayer.color,
            position: localPosition,
            isAlive: false,
            isMoving: false,
            direction: localDirection,
            score: score,
          }}
          onComplete={handleEjectionComplete}
        />
      )}

      {/* Victory Animation */}
      {isCelebrating && (
        <VictoryAnimation
          players={gameSession.players.map(p => ({
            id: p.id,
            name: p.name,
            color: p.color,
            position: p.position,
            isAlive: p.isAlive,
            isMoving: false,
            direction: 'right',
            score: p.id === playerId ? score : p.score,
          }))}
          onComplete={handleVictoryComplete}
        />
      )}
    </main>
  );
}
