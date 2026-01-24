'use client';

import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useSocket } from '@/hooks/useSocket';
import { useLanguage } from '@/contexts/LanguageContext';
import { rooms } from '@/data/rooms';
import { PlayerColor, InteractiveItem, Question } from '@/lib/types';
import { saveToLeaderboard, formatTime, LeaderboardEntry } from '@/lib/leaderboard';
import Lobby from '@/components/Lobby';
import MultiplayerHUD from '@/components/MultiplayerHUD';
import AmongUsCharacter from '@/components/AmongUsCharacter';
import InteractiveItemComponent from '@/components/InteractiveItem';
import ExitDoor from '@/components/ExitDoor';
import EjectionAnimation from '@/components/EjectionAnimation';
import VictoryAnimation from '@/components/VictoryAnimation';
import CompetitionLostAnimation from '@/components/CompetitionLostAnimation';
import FaceOffSelectModal from '@/components/FaceOffSelectModal';
import FaceOffQuestionModal from '@/components/FaceOffQuestionModal';
import FaceOffResultModal from '@/components/FaceOffResultModal';
import FaceOffWaitingModal from '@/components/FaceOffWaitingModal';
import CluePanel from '@/components/CluePanel';
import MobileControls from '@/components/MobileControls';
import MobileHUD from '@/components/MobileHUD';
import Leaderboard from '@/components/Leaderboard';
import Confetti from '@/components/Confetti';
import ComboDisplay from '@/components/ComboDisplay';
import QuestionTimer from '@/components/QuestionTimer';
import PointsPopup from '@/components/PointsPopup';
import PowerUpsBar, { PowerUpsBarMobile } from '@/components/PowerUpsBar';
import AchievementNotification from '@/components/AchievementNotification';
import RewardsModal from '@/components/RewardsModal';
import { GameStartSettings } from '@/components/Lobby';
import { 
  Difficulty, 
  difficultyPresets, 
  practiceSettings,
  getEncouragingMessage,
  isSessionExpired,
  loadParentalSettings,
  saveProgress,
} from '@/lib/gameSettings';
import { useSound } from '@/lib/sounds';
import { 
  Achievement,
  updateStats,
  addPlayedRoom,
  unlockAchievement,
} from '@/lib/achievements';
import {
  PowerUpType,
  calculateRewards,
  grantRewards,
  PowerUpReward,
  checkDailyReward,
} from '@/lib/powerups';

export default function Home() {
  const { t, getRoom: getTranslatedRoom } = useLanguage();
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
  const [showChallengeMenu, setShowChallengeMenu] = useState<string | null>(null);
  
  // Quiz feedback state
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showQuizResult, setShowQuizResult] = useState(false);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState(false);
  
  // Time tracking and leaderboard
  const [gameStartTime, setGameStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [savedEntry, setSavedEntry] = useState<LeaderboardEntry | null>(null);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  
  // Combo and visual effects
  const [combo, setCombo] = useState(0);
  const [showCombo, setShowCombo] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [pointsEarned, setPointsEarned] = useState(0);
  const [showPoints, setShowPoints] = useState(false);
  const [bonusText, setBonusText] = useState('');
  const [questionStartTime, setQuestionStartTime] = useState<number | null>(null);
  
  // Game settings (difficulty & practice mode)
  const [gameSettings, setGameSettings] = useState<GameStartSettings>({ 
    difficulty: 'medium', 
    practiceMode: false 
  });
  const [encouragingMessage, setEncouragingMessage] = useState('');
  const [showSessionWarning, setShowSessionWarning] = useState(false);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  
  // Sound effects
  const { playSound, startMusic, stopMusic } = useSound();
  
  // Achievements
  const [unlockedAchievement, setUnlockedAchievement] = useState<Achievement | null>(null);
  const [hintsUsedThisGame, setHintsUsedThisGame] = useState(0);
  const [perfectRoomsThisGame, setPerfectRoomsThisGame] = useState(0);
  const [wrongAnswersThisRoom, setWrongAnswersThisRoom] = useState(0);
  
  // Power-ups
  const [activeEffects, setActiveEffects] = useState<PowerUpType[]>([]);
  const [shieldActive, setShieldActive] = useState(false);
  const [timeFreezeActive, setTimeFreezeActive] = useState(false);
  const [doublePointsActive, setDoublePointsActive] = useState(false);
  const [gameRewards, setGameRewards] = useState<PowerUpReward[]>([]);
  const [showRewardsModal, setShowRewardsModal] = useState(false);
  
  // Get current difficulty settings (with practice mode overrides)
  const currentSettings = useMemo(() => {
    const base = difficultyPresets[gameSettings.difficulty];
    if (gameSettings.practiceMode) {
      return { ...base, ...practiceSettings };
    }
    return base;
  }, [gameSettings]);
  
  // Dynamic values based on settings
  const QUESTION_TIME_LIMIT = currentSettings.timerSeconds;
  const maxWrongAnswers = currentSettings.maxLives;

  const keysPressed = useRef({ up: false, down: false, left: false, right: false });
  const mobileInput = useRef({ up: false, down: false, left: false, right: false });
  const gameLoopRef = useRef<number | null>(null);

  const {
    isConnected,
    gameSession,
    playerId,
    error,
    chatMessages,
    competitionLost,
    faceOffSelectData,
    faceOffChallenge,
    faceOffActive,
    faceOffQuestion,
    faceOffAnswerResult,
    faceOffCompleted,
    createGame,
    joinGame,
    startSinglePlayer,
    toggleReady,
    startGame,
    sendMovement,
    sendItemCompleted,
    sendWrongAnswer,
    sendRoomCompleted,
    sendChatMessage,
    leaveGame,
    clearCompetitionLost,
    initiateFaceOff,
    selectFaceOffQuestions,
    answerFaceOff,
    clearFaceOffState,
  } = useSocket();

  // Hydration fix
  useEffect(() => {
    setMounted(true);
  }, []);

  // Start game timer when game begins
  useEffect(() => {
    if (gameSession?.status === 'playing' && !gameStartTime) {
      setGameStartTime(Date.now());
    }
  }, [gameSession?.status, gameStartTime]);

  // Update elapsed time every second
  useEffect(() => {
    if (!gameStartTime || isFinished) return;
    
    const interval = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - gameStartTime) / 1000));
    }, 1000);
    
    return () => clearInterval(interval);
  }, [gameStartTime, isFinished]);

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

  // Get translated room content
  const translatedRoom = useMemo(() => {
    if (!currentRoom) return null;
    return getTranslatedRoom(currentRoom.id);
  }, [currentRoom, getTranslatedRoom]);

  // Helper to get translated question
  const getTranslatedQuestion = useCallback((questionId: string) => {
    if (!translatedRoom) return null;
    return translatedRoom.questions[questionId];
  }, [translatedRoom]);

  // Helper to get translated item
  const getTranslatedItem = useCallback((itemId: string) => {
    if (!translatedRoom) return null;
    return translatedRoom.items[itemId];
  }, [translatedRoom]);

  // Save to leaderboard when game finishes
  useEffect(() => {
    if (isFinished && currentPlayer && !savedEntry) {
      const escaped = currentRoomIndex >= 5 || (currentPlayer.isAlive && currentRoomIndex >= 4);
      const entry = saveToLeaderboard({
        name: currentPlayer.name,
        score: score,
        timeSeconds: elapsedTime,
        roomsCompleted: currentRoomIndex,
        escaped: escaped,
        color: currentPlayer.color,
      });
      setSavedEntry(entry);
    }
  }, [isFinished, currentPlayer, score, elapsedTime, currentRoomIndex, savedEntry]);

  // Find players in the same actual room (competitors)
  const playersInSameRoom = gameSession?.players.filter(p => {
    if (p.id === playerId || !p.isAlive) return false;
    const playerActualRoom = p.roomOrder?.[p.currentRoomIndex] ?? p.currentRoomIndex;
    return playerActualRoom === actualRoomIndex && p.currentRoomIndex === currentRoomIndex;
  }) ?? [];

  // Check if there's an active face-off blocking actions
  const isFaceOffActive = !!(faceOffSelectData || faceOffActive || faceOffChallenge);

  // Keyboard controls
  useEffect(() => {
    if (!gameSession || gameSession.status !== 'playing' || activeQuestion || isEjecting || isCelebrating || isFinished || isCompetitionLost || isFaceOffActive) {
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
        case 'escape':
          setShowChallengeMenu(null);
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
  }, [gameSession, activeQuestion, nearbyItem, canExit, isEjecting, isCelebrating, isFinished, isCompetitionLost, isFaceOffActive]);

  // Game loop
  useEffect(() => {
    if (!gameSession || gameSession.status !== 'playing' || activeQuestion || isEjecting || isCelebrating || isFinished || isCompetitionLost || isFaceOffActive) {
      return;
    }

    const MOVE_SPEED = 1.5;

    const gameLoop = () => {
      // Combine keyboard and mobile inputs
      const keys = keysPressed.current;
      const mobile = mobileInput.current;
      let dx = 0;
      let dy = 0;

      if (keys.up || mobile.up) dy -= 1;
      if (keys.down || mobile.down) dy += 1;
      if (keys.left || mobile.left) dx -= 1;
      if (keys.right || mobile.right) dx += 1;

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
  }, [gameSession, sendMovement, localDirection, activeQuestion, isEjecting, isCelebrating, isFinished, isCompetitionLost, isFaceOffActive]);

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
      setQuestionStartTime(Date.now());
      setShowingHint(false);
      playSound('click');
    }
  };

  // Power-up handler
  const handleUsePowerUp = useCallback((type: PowerUpType): boolean => {
    if (!activeQuestion) return false;

    switch (type) {
      case 'shield':
        setShieldActive(true);
        setActiveEffects(prev => [...prev, 'shield']);
        return true;
      
      case 'timeFreeze':
        setTimeFreezeActive(true);
        setActiveEffects(prev => [...prev, 'timeFreeze']);
        // Auto-disable after 15 seconds
        setTimeout(() => {
          setTimeFreezeActive(false);
          setActiveEffects(prev => prev.filter(e => e !== 'timeFreeze'));
        }, 15000);
        return true;
      
      case 'freeHint':
        setShowingHint(true);
        playSound('click');
        return true;
      
      case 'doublePoints':
        setDoublePointsActive(true);
        setActiveEffects(prev => [...prev, 'doublePoints']);
        return true;
      
      case 'skipQuestion':
        // Treat as correct answer without answering
        if (activeItem) {
          setCompletedItems(prev => [...prev, activeItem.id]);
          const skipPoints = 50; // Reduced points for skip
          setScore(prev => prev + skipPoints);
          sendItemCompleted(activeItem.id, score + skipPoints);
          playSound('correct');
          
          // Close quiz
          setActiveQuestion(null);
          setActiveItem(null);
          setShowingHint(false);
        }
        return true;
      
      case 'extraLife':
        // Handled differently - increases max lives
        if (wrongAnswers > 0) {
          setWrongAnswers(prev => Math.max(0, prev - 1));
          playSound('powerUp');
          return true;
        }
        return false;
      
      default:
        return false;
    }
  }, [activeQuestion, activeItem, score, wrongAnswers, sendItemCompleted, playSound]);

  const handleExitRoom = () => {
    playSound('roomComplete');
    
    // Track room for achievements
    if (currentRoom) {
      addPlayedRoom(currentRoom.id);
    }
    
    // Check for perfect room (no wrong answers in this room)
    if (wrongAnswersThisRoom === 0) {
      const newPerfectRooms = perfectRoomsThisGame + 1;
      setPerfectRoomsThisGame(newPerfectRooms);
      const { newAchievements } = updateStats({ perfectRooms: newPerfectRooms });
      if (newAchievements.length > 0) {
        playSound('achievement');
        setUnlockedAchievement(newAchievements[0]);
      }
    }
    setWrongAnswersThisRoom(0); // Reset for next room
    
    if (currentRoomIndex >= 4) {
      // Finished all rooms!
      playSound('victory');
      setIsCelebrating(true);
      sendRoomCompleted(5);
      
      // Calculate rewards
      const rewards = calculateRewards(true, score, combo, perfectRoomsThisGame, 5);
      if (rewards.length > 0) {
        grantRewards(rewards);
        setGameRewards(rewards);
      }
      
      // Update achievement stats
      const { newAchievements } = updateStats({
        totalGames: 1,
        totalEscapes: 1,
        totalQuestions: questionsAnswered,
        correctAnswers: correctAnswers,
        totalScore: score,
      });
      
      // Check for no-hints achievement
      if (hintsUsedThisGame === 0) {
        const noHintsAchievement = unlockAchievement('no-hints');
        if (noHintsAchievement) {
          setTimeout(() => {
            playSound('achievement');
            setUnlockedAchievement(noHintsAchievement);
          }, 2000);
        }
      }
      
      if (newAchievements.length > 0) {
        setTimeout(() => {
          playSound('achievement');
          setUnlockedAchievement(newAchievements[0]);
        }, 3000);
      }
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
    if (!activeQuestion || !activeItem || showQuizResult) return;

    const isCorrect = answerIndex === activeQuestion.correctAnswer;
    
    // Track stats
    setQuestionsAnswered(prev => prev + 1);
    if (isCorrect) setCorrectAnswers(prev => prev + 1);
    
    // Calculate time taken and speed bonus (only if timer is enabled)
    const timeTaken = questionStartTime ? (Date.now() - questionStartTime) / 1000 : QUESTION_TIME_LIMIT;
    const timeRemaining = QUESTION_TIME_LIMIT > 0 ? Math.max(0, QUESTION_TIME_LIMIT - timeTaken) : 0;
    const speedBonus = QUESTION_TIME_LIMIT > 0 ? Math.floor(timeRemaining * 5) : 0;
    
    // Check for "last second" achievement (answered with <1 second left)
    if (isCorrect && QUESTION_TIME_LIMIT > 0 && timeRemaining > 0 && timeRemaining < 1) {
      const achievement = unlockAchievement('last-second');
      if (achievement) {
        playSound('achievement');
        setUnlockedAchievement(achievement);
      }
    }
    
    // Show feedback immediately
    setSelectedAnswer(answerIndex);
    setIsAnswerCorrect(isCorrect);
    setShowQuizResult(true);
    
    // Set encouraging message if enabled
    if (currentSettings.encouragingMessages) {
      setEncouragingMessage(getEncouragingMessage(isCorrect ? 'correct' : 'wrong'));
    }
    
    if (isCorrect) {
      // Play correct sound
      playSound('correct');
      
      // Update combo (only if enabled)
      const newCombo = currentSettings.comboEnabled ? combo + 1 : 1;
      if (currentSettings.comboEnabled) {
        setCombo(newCombo);
        // Check combo achievements
        if (newCombo >= 3) playSound('combo');
        
        // Update achievement stats for max combo
        const { newAchievements } = updateStats({ maxCombo: Math.max(newCombo) });
        if (newAchievements.length > 0) {
          playSound('achievement');
          setUnlockedAchievement(newAchievements[0]);
        }
      }
      
      // Calculate multiplier based on combo
      let multiplier = currentSettings.comboEnabled 
        ? (newCombo >= 5 ? 3 : newCombo >= 3 ? 2 : newCombo >= 2 ? 1.5 : 1)
        : 1;
      
      // Apply double points power-up
      if (doublePointsActive) {
        multiplier *= 2;
        setDoublePointsActive(false);
        setActiveEffects(prev => prev.filter(e => e !== 'doublePoints'));
      }
      
      // Calculate points: base + no-hint bonus + speed bonus, then multiply
      const basePoints = currentSettings.basePoints;
      const hintBonus = showingHint ? 0 : (currentSettings.hintPenalty > 0 ? 50 : 0);
      const rawPoints = basePoints + hintBonus + speedBonus;
      const totalPoints = Math.floor(rawPoints * multiplier);
      
      const newScore = score + totalPoints;
      setScore(newScore);
      setCompletedItems(prev => [...prev, activeItem.id]);
      sendItemCompleted(activeItem.id, newScore);
      
      // Check for fast answer (under 5 seconds) for achievement tracking
      if (timeTaken < 5) {
        const { newAchievements } = updateStats({ fastAnswers: 1 });
        if (newAchievements.length > 0 && !unlockedAchievement) {
          playSound('achievement');
          setUnlockedAchievement(newAchievements[0]);
        }
      }
      
      // Show visual effects
      setShowConfetti(true);
      setPointsEarned(totalPoints);
      setBonusText(
        currentSettings.comboEnabled && multiplier > 1 
          ? `${multiplier}x Combo! ${speedBonus > 0 ? `+${speedBonus} Speed Bonus!` : ''}`
          : speedBonus > 30 
            ? `+${speedBonus} Speed Bonus!` 
            : ''
      );
      setShowPoints(true);
      setShowCombo(currentSettings.comboEnabled && newCombo >= 2);
      
      // Reset visual effects
      setTimeout(() => {
        setShowConfetti(false);
        setShowPoints(false);
        setShowCombo(false);
        setEncouragingMessage('');
      }, 2000);
      
      // Close quiz after showing result
      setTimeout(() => {
        setActiveQuestion(null);
        setActiveItem(null);
        setShowingHint(false);
        setSelectedAnswer(null);
        setShowQuizResult(false);
        setQuestionStartTime(null);
      }, 1500);
    } else {
      // Play wrong sound
      playSound('wrong');
      setWrongAnswersThisRoom(prev => prev + 1);
      
      // Reset combo on wrong answer
      if (currentSettings.comboEnabled) setCombo(0);
      
      // Check for shield power-up
      if (shieldActive) {
        setShieldActive(false);
        setActiveEffects(prev => prev.filter(e => e !== 'shield'));
        // Shield absorbed the wrong answer - don't count it
        setTimeout(() => {
          setSelectedAnswer(null);
          setShowQuizResult(false);
          setEncouragingMessage('');
        }, 1500);
        return;
      }
      
      // In practice mode, don't lose lives
      if (gameSettings.practiceMode) {
        // Show correct answer for learning
        setTimeout(() => {
          setSelectedAnswer(null);
          setShowQuizResult(false);
          setEncouragingMessage('');
        }, 2500); // Longer delay to read the correct answer
      } else {
        const newWrong = wrongAnswers + 1;
        setWrongAnswers(newWrong);
        sendWrongAnswer(newWrong);

        if (newWrong >= maxWrongAnswers) {
          // Show ejection after feedback
          playSound('ejection');
          setTimeout(() => {
            setActiveQuestion(null);
            setActiveItem(null);
            setSelectedAnswer(null);
            setShowQuizResult(false);
            setQuestionStartTime(null);
            setEncouragingMessage('');
            setIsEjecting(true);
          }, 2000);
        } else {
          // Reset feedback after showing wrong answer (allow retry)
          setTimeout(() => {
            setSelectedAnswer(null);
            setShowQuizResult(false);
            setEncouragingMessage('');
          }, 1500);
        }
      }
    }
  };

  // Handle time running out
  const handleTimeUp = useCallback(() => {
    if (!activeQuestion || !activeItem || showQuizResult) return;
    if (QUESTION_TIME_LIMIT === 0) return; // No timer, shouldn't fire
    
    // Treat as wrong answer
    setSelectedAnswer(-1); // No selection
    setIsAnswerCorrect(false);
    setShowQuizResult(true);
    if (currentSettings.comboEnabled) setCombo(0); // Reset combo
    
    // Set encouraging message
    if (currentSettings.encouragingMessages) {
      setEncouragingMessage("Time's up! Don't worry, you'll get the next one! ⏰");
    }
    
    // In practice mode, don't lose lives
    if (gameSettings.practiceMode) {
      setTimeout(() => {
        setSelectedAnswer(null);
        setShowQuizResult(false);
        setEncouragingMessage('');
      }, 2500);
    } else {
      const newWrong = wrongAnswers + 1;
      setWrongAnswers(newWrong);
      sendWrongAnswer(newWrong);

      if (newWrong >= maxWrongAnswers) {
        setTimeout(() => {
          setActiveQuestion(null);
          setActiveItem(null);
          setSelectedAnswer(null);
          setShowQuizResult(false);
          setQuestionStartTime(null);
          setEncouragingMessage('');
          setIsEjecting(true);
        }, 2000);
      } else {
        setTimeout(() => {
          setSelectedAnswer(null);
          setShowQuizResult(false);
          setEncouragingMessage('');
        }, 1500);
      }
    }
  }, [activeQuestion, activeItem, showQuizResult, wrongAnswers, maxWrongAnswers, sendWrongAnswer, QUESTION_TIME_LIMIT, currentSettings, gameSettings.practiceMode]);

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

  const handleChallenge = (targetPlayerId: string) => {
    const roomTheme = rooms[actualRoomIndex]?.theme || 'science-physics';
    initiateFaceOff(targetPlayerId, roomTheme);
    setShowChallengeMenu(null);
  };

  // Mobile controls handlers
  const handleMobileMove = useCallback((directions: { up: boolean; down: boolean; left: boolean; right: boolean }) => {
    mobileInput.current = directions;
  }, []);

  const handleMobileInteract = useCallback(() => {
    if (nearbyItem) {
      handleInteract(nearbyItem);
    } else if (canExit) {
      handleExitRoom();
    }
  }, [nearbyItem, canExit]);

  // Get player colors for face-off displays
  const getPlayerColor = (id: string): PlayerColor => {
    return gameSession?.players.find(p => p.id === id)?.color || 'red';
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
        onCreateGame={(name, color, settings) => {
          setGameSettings(settings);
          createGame(name, color);
        }}
        onJoinGame={(code, name, color) => joinGame(code, name, color)}
        onStartSinglePlayer={(name, color, settings) => {
          setGameSettings(settings);
          startSinglePlayer(name, color);
        }}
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
        <div className="bg-slate-800/90 backdrop-blur rounded-3xl p-6 md:p-8 max-w-md w-full text-center">
          <div className="mb-4 md:mb-6">
            <AmongUsCharacter
              color={currentPlayer?.color || 'red'}
              size={100}
              isAlive={escaped}
            />
          </div>

          <h1 className={`text-3xl md:text-4xl font-black mb-2 ${
            escaped ? 'text-green-400' : 'text-red-400'
          }`}>
            {escaped ? `🎉 ${t.escaped}` : `💀 ${t.ejectedResult}`}
          </h1>

          {wasEjectedByCompetition && (
            <p className="text-orange-400 mb-4 text-sm">
              {competitionWinner} completed the room first!
            </p>
          )}

          {/* Stats grid */}
          <div className="bg-slate-900/50 rounded-xl p-4 mb-4">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <p className="text-slate-400 text-xs">{t.score}</p>
                <p className="text-xl md:text-2xl font-bold text-yellow-400">{score}</p>
              </div>
              <div>
                <p className="text-slate-400 text-xs">Time</p>
                <p className="text-xl md:text-2xl font-bold text-cyan-400 font-mono">{formatTime(elapsedTime)}</p>
              </div>
              <div>
                <p className="text-slate-400 text-xs">{t.room}</p>
                <p className="text-xl md:text-2xl font-bold text-white">{currentRoomIndex + (escaped ? 1 : 0)}/5</p>
              </div>
            </div>
          </div>

          {/* Saved to leaderboard indicator */}
          {savedEntry && (
            <div className="mb-4 p-3 bg-yellow-500/20 border border-yellow-500/50 rounded-xl">
              <p className="text-yellow-400 text-sm font-medium">
                🏆 Score saved to leaderboard!
              </p>
            </div>
          )}

          {/* Other players status */}
          {gameSession.players.filter(p => p.id !== playerId).length > 0 && (
            <div className="mb-4">
              <p className="text-slate-400 text-xs mb-2">Other Players</p>
              <div className="flex justify-center gap-3 flex-wrap">
                {gameSession.players
                  .filter(p => p.id !== playerId)
                  .map(p => (
                    <div key={p.id} className="text-center">
                      <AmongUsCharacter color={p.color} size={32} isAlive={p.isAlive} />
                      <p className="text-xs text-white mt-1">{p.name}</p>
                      <p className="text-xs text-slate-500">
                        {p.currentRoomIndex >= 5 ? '🏆' : p.isAlive ? `R${p.currentRoomIndex + 1}` : '💀'}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="space-y-3">
            <button
              onClick={() => setShowLeaderboard(true)}
              className="w-full py-3 rounded-xl font-bold text-base bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 transition-all border border-yellow-500/50"
            >
              🏆 View Leaderboard
            </button>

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
                setGameStartTime(null);
                setElapsedTime(0);
                setSavedEntry(null);
              }}
              className="w-full py-3 rounded-xl font-bold text-base bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white transition-all duration-200 hover:scale-[1.02]"
            >
              🏠 {t.backToLobby}
            </button>
          </div>
        </div>

        {/* Leaderboard modal */}
        {showLeaderboard && (
          <Leaderboard 
            onClose={() => setShowLeaderboard(false)} 
            highlightEntryId={savedEntry?.id}
          />
        )}
      </div>
    );
  }

  // Main game view
  return (
    <main className="h-screen flex flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Main content area */}
      <div className="flex-1 flex flex-col min-h-0 p-2 md:p-6">
        <div className="max-w-6xl mx-auto w-full flex flex-col flex-1 min-h-0">
          {/* Mobile HUD - shown on small screens */}
          <div className="block md:hidden mb-2 flex-shrink-0">
            <MobileHUD
              players={gameSession.players}
              currentPlayerId={playerId}
              currentRoomIndex={currentRoomIndex}
              actualRoomIndex={actualRoomIndex}
              completedItems={completedItems}
              wrongAnswers={wrongAnswers}
              maxWrongAnswers={maxWrongAnswers}
              gameCode={gameSession.code}
              score={score}
              elapsedTime={elapsedTime}
            />
          </div>

          {/* Desktop HUD - hidden on small screens */}
          <div className="hidden md:block flex-shrink-0">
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
        </div>

          {/* Game Canvas - Fills remaining space */}
          <div 
            className={`relative w-full flex-1 rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br ${currentRoom?.backgroundGradient} touch-none`}
            style={{ 
              perspective: '1000px', 
              minHeight: '200px',
            }}
          >
          {/* Room effects */}
          <div className="absolute top-0 left-0 right-0 h-12 md:h-24 bg-gradient-to-b from-black/50 to-transparent z-10" />
          <div className="absolute top-0 left-0 w-4 md:w-16 h-full" style={{ background: 'linear-gradient(90deg, rgba(0,0,0,0.5) 0%, transparent 100%)' }} />
          <div className="absolute top-0 right-0 w-4 md:w-16 h-full" style={{ background: 'linear-gradient(-90deg, rgba(0,0,0,0.5) 0%, transparent 100%)' }} />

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

          {/* Room banner - smaller on mobile */}
          <div className="absolute top-2 md:top-4 left-1/2 -translate-x-1/2 z-20">
            <div 
              className="px-3 md:px-6 py-1 md:py-2 rounded-full text-white font-bold text-xs md:text-lg shadow-lg backdrop-blur-sm"
              style={{ backgroundColor: `${currentRoom?.accentColor}CC` }}
            >
              <span className="mr-1 md:mr-2">{currentRoom?.icon}</span>
              <span className="hidden sm:inline">{translatedRoom?.name ?? currentRoom?.name}</span>
              <span className="sm:hidden">{t.room} {currentRoomIndex + 1}</span>
              {playersInSameRoom.length > 0 && (
                <span className="ml-1 md:ml-2 text-red-300 animate-pulse">⚔️</span>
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

          {/* Other players in same room - CLICKABLE for face-off! */}
          {gameSession.players
            .filter(p => {
              if (p.id === playerId || !p.isAlive) return false;
              const playerActualRoom = p.roomOrder?.[p.currentRoomIndex] ?? p.currentRoomIndex;
              return playerActualRoom === actualRoomIndex;
            })
            .map(player => (
              <div
                key={player.id}
                className="absolute transition-all duration-150 z-25 cursor-pointer group"
                style={{
                  left: `${player.position.x}%`,
                  top: `${player.position.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                onClick={() => setShowChallengeMenu(showChallengeMenu === player.id ? null : player.id)}
              >
                <div className="relative opacity-90 hover:opacity-100 transition-opacity">
                  <AmongUsCharacter
                    color={player.color}
                    size={60}
                    isAlive={player.isAlive}
                    direction={player.direction === 'left' ? 'left' : 'right'}
                  />
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-red-600/80 px-2 py-0.5 rounded text-xs text-white whitespace-nowrap">
                    ⚔️ {player.name}
                  </div>
                  
                  {/* Hover tooltip */}
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                      Click to challenge!
                    </span>
                  </div>
                </div>

                {/* Challenge menu popup */}
                {showChallengeMenu === player.id && (
                  <div className="absolute -top-24 left-1/2 -translate-x-1/2 z-50 animate-scale-in">
                    <div className="bg-slate-900/95 backdrop-blur border-2 border-red-500 rounded-xl p-3 shadow-2xl">
                      <p className="text-white text-sm font-bold mb-2 text-center">
                        Challenge {player.name}?
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleChallenge(player.id);
                          }}
                          className="px-4 py-2 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white text-sm font-bold rounded-lg transition-all"
                        >
                          ⚔️ FACE-OFF!
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowChallengeMenu(null);
                          }}
                          className="px-3 py-2 bg-slate-700 hover:bg-slate-600 text-white text-sm rounded-lg transition-all"
                        >
                          ✕
                        </button>
                      </div>
                      <p className="text-xs text-slate-400 mt-2 text-center">
                        ⚠️ Risky! They might eject you!
                      </p>
                    </div>
                  </div>
                )}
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

          {/* Interaction prompts - hidden on mobile (button shows state), shown on desktop */}
          {nearbyItem && !activeQuestion && !isFaceOffActive && (
            <div className="absolute bottom-4 md:bottom-24 left-1/2 -translate-x-1/2 z-40 hidden md:block">
              <div className="bg-black/80 backdrop-blur px-6 py-3 rounded-xl text-white text-center animate-bounce">
                <p className="font-bold">{nearbyItem.name}</p>
                <p className="text-sm text-gray-300">
                  Press <kbd className="bg-white/20 px-2 py-0.5 rounded mx-1">E</kbd> to interact
                </p>
              </div>
            </div>
          )}

          {canExit && !nearbyItem && !activeQuestion && !isFaceOffActive && (
            <div className="absolute bottom-4 md:bottom-24 left-1/2 -translate-x-1/2 z-40 hidden md:block">
              <div className="bg-green-600/90 backdrop-blur px-6 py-3 rounded-xl text-white text-center animate-pulse">
                <p className="font-bold">🚪 Exit Unlocked!</p>
                <p className="text-sm">
                  Press <kbd className="bg-white/20 px-2 py-0.5 rounded mx-1">E</kbd> to proceed
                </p>
                {playersInSameRoom.length > 0 && (
                  <p className="text-yellow-300 text-xs mt-1">⚡ Hurry! You&apos;ll eject competitors!</p>
                )}
              </div>
            </div>
          )}

          {/* Face-off tip when competitors present */}
          {playersInSameRoom.length > 0 && !activeQuestion && !isFaceOffActive && (
            <div className="absolute top-20 left-4 z-30">
              <div className="bg-red-600/80 backdrop-blur rounded-lg px-3 py-2 text-sm text-white max-w-[200px]">
                <p className="font-bold mb-1">⚔️ Face-Off Available!</p>
                <p className="text-xs text-red-200">
                  Click on a competitor to challenge them. Win = they&apos;re ejected. Lose = you&apos;re ejected!
                </p>
              </div>
            </div>
          )}

          {/* Controls hint - hidden on mobile */}
          <div className="absolute bottom-4 left-4 z-20 hidden md:block desktop-controls-hint">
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
        </div>
      </div>

      {/* Mobile Controls - visible only on mobile, placed at bottom */}
      <div className="block md:hidden flex-shrink-0">
        <MobileControls
          onMove={handleMobileMove}
          onInteract={handleMobileInteract}
          canInteract={!!(nearbyItem || canExit)}
          interactLabel={canExit ? 'EXIT' : nearbyItem ? 'USE' : 'MOVE'}
          disabled={!!activeQuestion || isEjecting || isCelebrating || isFinished || isCompetitionLost || isFaceOffActive}
        />
      </div>

      {/* Desktop: Clue panel and room description */}
      <div className="hidden md:block p-6 pt-0">
        <div className="max-w-6xl mx-auto">
          {/* Clue panel */}
          {currentRoom && <CluePanel room={currentRoom} />}

          {/* Room description */}
          <div className="mt-4 text-center">
            <p className="text-slate-400 text-sm max-w-xl mx-auto">
              {currentRoom?.description}
            </p>
          </div>
        </div>
      </div>

      {/* Quiz Modal - Mobile optimized */}
      {activeQuestion && activeItem && (() => {
        const translatedQ = getTranslatedQuestion(activeQuestion.id);
        const translatedI = getTranslatedItem(activeItem.id);
        const displayQuestion = translatedQ?.question ?? activeQuestion.question;
        const displayOptions = translatedQ?.options ?? activeQuestion.options;
        const displayHint = translatedQ?.hint ?? activeQuestion.hint;
        const displayItemName = translatedI?.name ?? activeItem.name;
        
        return (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/80 backdrop-blur-sm p-0 md:p-4">
          <div className="relative w-full md:max-w-lg md:mx-4 animate-scale-in max-h-[85vh] md:max-h-[90vh] overflow-y-auto">
            <div className={`bg-slate-900 md:bg-slate-900/95 backdrop-blur-md rounded-t-3xl md:rounded-2xl p-4 md:p-6 shadow-2xl border-t-2 md:border-2 transition-colors duration-300 ${
              showQuizResult 
                ? isAnswerCorrect 
                  ? 'border-green-500 shadow-green-500/20' 
                  : 'border-red-500 shadow-red-500/20 animate-shake'
                : 'border-slate-700'
            }`}>
              {/* Drag handle for mobile */}
              <div className="w-12 h-1 bg-slate-600 rounded-full mx-auto mb-4 md:hidden" />
              
              {/* Header - Compact on mobile */}
              <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4 pb-3 md:pb-4 border-b border-slate-700">
                <span className="text-3xl md:text-4xl">{activeItem.icon}</span>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base md:text-lg font-bold text-white truncate">{displayItemName}</h3>
                </div>
                {/* Lives indicator - hide in practice mode or show all hearts */}
                {gameSettings.practiceMode ? (
                  <div className="px-2 py-1 bg-cyan-500/20 rounded-full">
                    <span className="text-xs text-cyan-400 font-medium">∞ Lives</span>
                  </div>
                ) : (
                  <div className="flex gap-0.5">
                    {[...Array(Math.min(maxWrongAnswers, 5))].map((_, i) => (
                      <span key={i} className={`text-base md:text-xl transition-all duration-300 ${
                        i < maxWrongAnswers - wrongAnswers 
                          ? '' 
                          : 'grayscale opacity-40'
                      } ${showQuizResult && !isAnswerCorrect && i === maxWrongAnswers - wrongAnswers ? 'animate-pulse scale-125' : ''}`}>
                        {i < maxWrongAnswers - wrongAnswers ? '❤️' : '🖤'}
                      </span>
                    ))}
                    {maxWrongAnswers > 5 && (
                      <span className="text-xs text-slate-400 ml-1">+{maxWrongAnswers - 5}</span>
                    )}
                  </div>
                )}
              </div>

              {/* Power-ups bar */}
              {!showQuizResult && (
                <div className="mb-3 hidden md:block">
                  <PowerUpsBar
                    onUsePowerUp={handleUsePowerUp}
                    disabled={showQuizResult}
                    activeEffects={activeEffects}
                  />
                </div>
              )}

              {/* Timer - only shown when timer is enabled */}
              {QUESTION_TIME_LIMIT > 0 && !showQuizResult && !timeFreezeActive && (
                <div className="mb-3">
                  <QuestionTimer
                    duration={QUESTION_TIME_LIMIT}
                    isActive={!!activeQuestion && !showQuizResult && !timeFreezeActive}
                    onTimeUp={handleTimeUp}
                    isPaused={showQuizResult || timeFreezeActive}
                  />
                </div>
              )}

              {/* Time Freeze indicator */}
              {timeFreezeActive && !showQuizResult && (
                <div className="mb-3 p-2 bg-cyan-500/20 border border-cyan-500/50 rounded-lg text-center animate-pulse">
                  <span className="text-cyan-400 text-sm font-bold">⏸️ TIME FROZEN! (15s)</span>
                </div>
              )}

              {/* Shield indicator */}
              {shieldActive && !showQuizResult && (
                <div className="mb-3 p-2 bg-blue-500/20 border border-blue-500/50 rounded-lg text-center">
                  <span className="text-blue-400 text-sm font-bold">🛡️ Shield Active - Next wrong answer protected!</span>
                </div>
              )}

              {/* Double Points indicator */}
              {doublePointsActive && !showQuizResult && (
                <div className="mb-3 p-2 bg-purple-500/20 border border-purple-500/50 rounded-lg text-center animate-pulse">
                  <span className="text-purple-400 text-sm font-bold">✨ 2x POINTS on this question!</span>
                </div>
              )}

              {/* Combo indicator - only shown when combo is enabled */}
              {currentSettings.comboEnabled && combo >= 2 && !showQuizResult && (
                <div className="mb-3 text-center">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/50 rounded-full text-orange-400 text-sm font-bold">
                    🔥 {combo}x Streak! (x{combo >= 5 ? '3' : combo >= 3 ? '2' : '1.5'} Multiplier)
                  </span>
                </div>
              )}

              {/* Competition warning */}
              {playersInSameRoom.length > 0 && !showQuizResult && (
                <div className="mb-3 p-2 bg-red-500/20 border border-red-500/50 rounded-lg">
                  <p className="text-red-400 text-xs md:text-sm text-center font-bold">
                    ⚡ {playersInSameRoom.length} {t.competitorInRoom}
                  </p>
                </div>
              )}

              {/* Practice Mode Banner */}
              {gameSettings.practiceMode && !showQuizResult && (
                <div className="mb-3 p-2 bg-cyan-500/20 border border-cyan-500/50 rounded-lg">
                  <p className="text-cyan-400 text-xs md:text-sm text-center font-medium">
                    📚 Practice Mode - No lives lost, learn at your pace!
                  </p>
                </div>
              )}

              {/* Result feedback banner */}
              {showQuizResult && (
                <div className={`mb-3 p-2 md:p-3 rounded-xl text-center font-bold text-base md:text-lg ${
                  isAnswerCorrect 
                    ? 'bg-green-500/20 border-2 border-green-500 text-green-400 animate-correct-glow' 
                    : 'bg-red-500/20 border-2 border-red-500 text-red-400 animate-wrong-shake'
                }`}>
                  {isAnswerCorrect ? (
                    <div className="flex flex-col items-center justify-center gap-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xl md:text-2xl">✅</span>
                        <span>{encouragingMessage || t.correct} +{pointsEarned} pts!</span>
                      </div>
                      {bonusText && <span className="text-xs text-yellow-400">{bonusText}</span>}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xl md:text-2xl">{gameSettings.practiceMode ? '📚' : '❌'}</span>
                        <span>
                          {selectedAnswer === -1 
                            ? "Time's up!" 
                            : gameSettings.practiceMode 
                              ? (encouragingMessage || "That's okay! Check the correct answer above!")
                              : wrongAnswers >= maxWrongAnswers 
                                ? t.ejected 
                                : `${maxWrongAnswers - wrongAnswers} ${t.livesLeft}`}
                        </span>
                      </div>
                      {currentSettings.showCorrectAnswer && !isAnswerCorrect && (
                        <span className="text-xs text-slate-300 mt-1">
                          The correct answer is highlighted in green ↑
                        </span>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Question */}
              <h3 className="text-base md:text-xl font-bold text-white mb-4 md:mb-6">{displayQuestion}</h3>

              {/* Answer buttons - Larger on mobile for easy tapping */}
              <div className="space-y-2 md:space-y-3 mb-4 md:mb-6">
                {displayOptions.map((option, index) => {
                  // Determine button styling based on state
                  let buttonClass = 'bg-slate-800 active:bg-slate-600 border-slate-600';
                  
                  if (showQuizResult) {
                    if (index === activeQuestion.correctAnswer) {
                      buttonClass = 'bg-green-600 border-green-500 scale-[1.02]';
                    } else if (index === selectedAnswer && !isAnswerCorrect) {
                      buttonClass = 'bg-red-600 border-red-500 animate-shake';
                    } else {
                      buttonClass = 'bg-slate-800/50 border-slate-700 opacity-50';
                    }
                  }
                  
                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswer(index)}
                      disabled={showQuizResult}
                      className={`w-full p-3 md:p-4 rounded-xl text-left text-white font-medium transition-all duration-200 border-2 ${buttonClass} ${
                        !showQuizResult ? 'active:scale-[0.98] cursor-pointer' : 'cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`inline-flex items-center justify-center w-8 h-8 md:w-8 md:h-8 rounded-full text-sm font-bold transition-colors flex-shrink-0 ${
                          showQuizResult && index === activeQuestion.correctAnswer
                            ? 'bg-green-500 text-white'
                            : showQuizResult && index === selectedAnswer && !isAnswerCorrect
                            ? 'bg-red-500 text-white'
                            : 'bg-slate-700 text-white'
                        }`}>
                          {showQuizResult && index === activeQuestion.correctAnswer ? '✓' : 
                           showQuizResult && index === selectedAnswer && !isAnswerCorrect ? '✗' :
                           String.fromCharCode(65 + index)}
                        </span>
                        <span className="text-sm md:text-base">{option}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Hint section - Simplified on mobile */}
              {!showQuizResult && (
                <div className="border-t border-slate-700 pt-3 md:pt-4">
                  <button
                    onClick={() => {
                      if (!showingHint) {
                        setHintsUsedThisGame(prev => prev + 1);
                        playSound('click');
                      }
                      setShowingHint(!showingHint);
                    }}
                    className="flex items-center gap-2 text-amber-400 active:text-amber-300 transition-colors w-full justify-center md:justify-start p-2 md:p-0 rounded-lg md:rounded-none bg-amber-500/10 md:bg-transparent"
                  >
                    <span className="text-lg md:text-xl">💡</span>
                    <span className="text-sm font-medium">
                      {showingHint ? t.hideHint : t.needHint} {currentSettings.hintPenalty > 0 ? `(-${currentSettings.hintPenalty} pts)` : '(Free!)'}
                    </span>
                  </button>

                  {showingHint && (
                    <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                      <p className="text-amber-200 text-sm">{displayHint}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
        );
      })()}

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

      {/* ========== FACE-OFF MODALS ========== */}

      {/* Face-off: Challenger selecting questions */}
      {faceOffSelectData && (
        <FaceOffSelectModal
          availableQuestions={faceOffSelectData.availableQuestions}
          targetName={faceOffSelectData.targetName}
          onSelectQuestions={selectFaceOffQuestions}
          onCancel={() => clearFaceOffState()}
        />
      )}

      {/* Face-off: Challenged player waiting/notification */}
      {faceOffChallenge && !faceOffActive && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="bg-gradient-to-br from-red-900 via-slate-900 to-orange-900 rounded-2xl p-8 shadow-2xl border-2 border-red-500/50 text-center max-w-md mx-4 animate-scale-in">
            <div className="text-6xl mb-4 animate-bounce">⚔️</div>
            <h2 className="text-2xl font-black text-red-400 mb-2">INCOMING CHALLENGE!</h2>
            <div className="my-6">
              <AmongUsCharacter color={faceOffChallenge.challengerColor} size={80} isAlive={true} />
              <p className="text-white font-bold mt-2">{faceOffChallenge.challengerName}</p>
            </div>
            <p className="text-slate-300 mb-4">
              is selecting questions to challenge you!
            </p>
            <div className="bg-yellow-500/20 rounded-lg p-3 border border-yellow-500/30">
              <p className="text-yellow-300 text-sm">
                ⚠️ Get ready to answer 3 Yes/No questions!
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Answer all 3 correctly to eject them instead!
              </p>
            </div>
            <div className="mt-6">
              <div className="animate-pulse text-slate-400">Waiting for questions...</div>
            </div>
          </div>
        </div>
      )}

      {/* Face-off: Active (watching for non-participants) */}
      {faceOffActive && playerId !== faceOffActive.challengerId && playerId !== faceOffActive.challengedId && (
        <FaceOffWaitingModal
          faceOff={faceOffActive}
          challengerColor={getPlayerColor(faceOffActive.challengerId)}
          challengedColor={getPlayerColor(faceOffActive.challengedId)}
          currentPlayerId={playerId || ''}
        />
      )}

      {/* Face-off: Challenger waiting for answers */}
      {faceOffActive && playerId === faceOffActive.challengerId && (
        <FaceOffWaitingModal
          faceOff={faceOffActive}
          challengerColor={getPlayerColor(faceOffActive.challengerId)}
          challengedColor={getPlayerColor(faceOffActive.challengedId)}
          currentPlayerId={playerId || ''}
        />
      )}

      {/* Face-off: Challenged player answering questions */}
      {faceOffActive && faceOffQuestion && playerId === faceOffActive.challengedId && (
        <FaceOffQuestionModal
          question={faceOffQuestion.question}
          questionNumber={faceOffQuestion.questionNumber}
          totalQuestions={faceOffQuestion.totalQuestions}
          correctSoFar={faceOffQuestion.correctSoFar}
          challengerName={faceOffActive.challengerName}
          challengerColor={getPlayerColor(faceOffActive.challengerId)}
          lastResult={faceOffAnswerResult}
          onAnswer={answerFaceOff}
        />
      )}

      {/* Face-off: Result */}
      {faceOffCompleted && (
        <FaceOffResultModal
          ejectedId={faceOffCompleted.ejectedId}
          ejectedName={faceOffCompleted.ejectedName}
          survivorId={faceOffCompleted.survivorId}
          survivorName={faceOffCompleted.survivorName}
          ejectedColor={getPlayerColor(faceOffCompleted.ejectedId)}
          survivorColor={getPlayerColor(faceOffCompleted.survivorId)}
          currentPlayerId={playerId || ''}
          reason={faceOffCompleted.reason}
          message={faceOffCompleted.message}
          onClose={() => {
            clearFaceOffState();
            // Check if current player was ejected
            if (faceOffCompleted.ejectedId === playerId) {
              setIsFinished(true);
            }
          }}
        />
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

      {/* Visual Effects */}
      <Confetti active={showConfetti} />
      <ComboDisplay streak={combo} multiplier={combo >= 5 ? 3 : combo >= 3 ? 2 : combo >= 2 ? 1.5 : 1} show={showCombo} />
      <PointsPopup points={pointsEarned} bonusText={bonusText} show={showPoints} isPositive={true} />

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
          onComplete={() => {
            handleVictoryComplete();
            // Show rewards after victory
            if (gameRewards.length > 0) {
              setTimeout(() => setShowRewardsModal(true), 500);
            }
          }}
        />
      )}

      {/* Achievement Notification */}
      <AchievementNotification
        achievement={unlockedAchievement}
        onClose={() => setUnlockedAchievement(null)}
      />

      {/* Rewards Modal */}
      {showRewardsModal && (
        <RewardsModal
          rewards={gameRewards}
          onClose={() => {
            setShowRewardsModal(false);
            setGameRewards([]);
          }}
        />
      )}

    </main>
  );
}
