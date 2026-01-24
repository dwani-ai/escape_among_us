// Achievements system

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'gameplay' | 'skill' | 'exploration' | 'social';
  requirement: AchievementRequirement;
  points: number;
  secret?: boolean;
}

export interface AchievementRequirement {
  type: 'count' | 'streak' | 'speed' | 'perfect' | 'rooms' | 'custom';
  target: number;
  metric?: string;
}

export interface UnlockedAchievement {
  id: string;
  unlockedAt: number;
  progress?: number;
}

export interface AchievementProgress {
  unlockedAchievements: UnlockedAchievement[];
  stats: AchievementStats;
}

export interface AchievementStats {
  totalGames: number;
  totalEscapes: number;
  totalQuestions: number;
  correctAnswers: number;
  fastAnswers: number; // Under 5 seconds
  maxCombo: number;
  perfectRooms: number;
  uniqueRoomsPlayed: string[];
  powerUpsUsed: number;
  totalScore: number;
  streakDays: number;
  lastPlayedDate: string;
}

// All available achievements
export const achievements: Achievement[] = [
  // Gameplay achievements
  {
    id: 'first-escape',
    name: 'Great Escape',
    description: 'Complete your first game by escaping all rooms',
    icon: '🎉',
    category: 'gameplay',
    requirement: { type: 'count', target: 1, metric: 'escapes' },
    points: 100,
  },
  {
    id: 'escape-5',
    name: 'Escape Artist',
    description: 'Escape 5 times',
    icon: '🏃',
    category: 'gameplay',
    requirement: { type: 'count', target: 5, metric: 'escapes' },
    points: 250,
  },
  {
    id: 'escape-10',
    name: 'Master Escapist',
    description: 'Escape 10 times',
    icon: '🦸',
    category: 'gameplay',
    requirement: { type: 'count', target: 10, metric: 'escapes' },
    points: 500,
  },
  {
    id: 'games-10',
    name: 'Regular Player',
    description: 'Play 10 games',
    icon: '🎮',
    category: 'gameplay',
    requirement: { type: 'count', target: 10, metric: 'games' },
    points: 150,
  },
  {
    id: 'games-50',
    name: 'Dedicated Explorer',
    description: 'Play 50 games',
    icon: '🌟',
    category: 'gameplay',
    requirement: { type: 'count', target: 50, metric: 'games' },
    points: 750,
  },

  // Skill achievements
  {
    id: 'combo-3',
    name: 'Combo Starter',
    description: 'Reach a 3x combo',
    icon: '🔥',
    category: 'skill',
    requirement: { type: 'count', target: 3, metric: 'combo' },
    points: 100,
  },
  {
    id: 'combo-5',
    name: 'Combo Master',
    description: 'Reach a 5x combo',
    icon: '💥',
    category: 'skill',
    requirement: { type: 'count', target: 5, metric: 'combo' },
    points: 300,
  },
  {
    id: 'combo-10',
    name: 'Unstoppable',
    description: 'Reach a 10x combo',
    icon: '⚡',
    category: 'skill',
    requirement: { type: 'count', target: 10, metric: 'combo' },
    points: 750,
  },
  {
    id: 'speed-demon',
    name: 'Speed Demon',
    description: 'Answer 10 questions in under 5 seconds each',
    icon: '⏱️',
    category: 'skill',
    requirement: { type: 'count', target: 10, metric: 'fastAnswers' },
    points: 400,
  },
  {
    id: 'perfect-room',
    name: 'Perfect Room',
    description: 'Complete a room with no wrong answers',
    icon: '✨',
    category: 'skill',
    requirement: { type: 'count', target: 1, metric: 'perfectRooms' },
    points: 200,
  },
  {
    id: 'perfect-5',
    name: 'Perfectionist',
    description: 'Complete 5 perfect rooms',
    icon: '💎',
    category: 'skill',
    requirement: { type: 'count', target: 5, metric: 'perfectRooms' },
    points: 600,
  },
  {
    id: 'score-1000',
    name: 'High Scorer',
    description: 'Score 1,000 points in a single game',
    icon: '🏆',
    category: 'skill',
    requirement: { type: 'count', target: 1000, metric: 'singleGameScore' },
    points: 300,
  },
  {
    id: 'score-2500',
    name: 'Score Legend',
    description: 'Score 2,500 points in a single game',
    icon: '👑',
    category: 'skill',
    requirement: { type: 'count', target: 2500, metric: 'singleGameScore' },
    points: 750,
  },

  // Exploration achievements
  {
    id: 'rooms-5',
    name: 'Tourist',
    description: 'Play 5 different rooms',
    icon: '🗺️',
    category: 'exploration',
    requirement: { type: 'rooms', target: 5 },
    points: 150,
  },
  {
    id: 'rooms-10',
    name: 'Adventurer',
    description: 'Play 10 different rooms',
    icon: '🧭',
    category: 'exploration',
    requirement: { type: 'rooms', target: 10 },
    points: 400,
  },
  {
    id: 'rooms-20',
    name: 'World Traveler',
    description: 'Play all 20 different rooms',
    icon: '🌍',
    category: 'exploration',
    requirement: { type: 'rooms', target: 20 },
    points: 1000,
  },
  {
    id: 'questions-100',
    name: 'Quiz Enthusiast',
    description: 'Answer 100 questions',
    icon: '❓',
    category: 'exploration',
    requirement: { type: 'count', target: 100, metric: 'questions' },
    points: 250,
  },
  {
    id: 'questions-500',
    name: 'Knowledge Seeker',
    description: 'Answer 500 questions',
    icon: '📚',
    category: 'exploration',
    requirement: { type: 'count', target: 500, metric: 'questions' },
    points: 750,
  },

  // Special achievements
  {
    id: 'power-up-first',
    name: 'Power Player',
    description: 'Use your first power-up',
    icon: '⚡',
    category: 'gameplay',
    requirement: { type: 'count', target: 1, metric: 'powerUps' },
    points: 50,
  },
  {
    id: 'power-up-10',
    name: 'Power Addict',
    description: 'Use 10 power-ups',
    icon: '🔋',
    category: 'gameplay',
    requirement: { type: 'count', target: 10, metric: 'powerUps' },
    points: 200,
  },
  {
    id: 'streak-3',
    name: 'Consistent',
    description: 'Play 3 days in a row',
    icon: '📅',
    category: 'social',
    requirement: { type: 'streak', target: 3 },
    points: 150,
  },
  {
    id: 'streak-7',
    name: 'Weekly Warrior',
    description: 'Play 7 days in a row',
    icon: '🗓️',
    category: 'social',
    requirement: { type: 'streak', target: 7 },
    points: 500,
  },

  // Secret achievements
  {
    id: 'no-hints',
    name: 'No Help Needed',
    description: 'Complete a game without using any hints',
    icon: '🧠',
    category: 'skill',
    requirement: { type: 'custom', target: 1 },
    points: 400,
    secret: true,
  },
  {
    id: 'last-second',
    name: 'Clutch',
    description: 'Answer correctly with less than 1 second left',
    icon: '😱',
    category: 'skill',
    requirement: { type: 'custom', target: 1 },
    points: 300,
    secret: true,
  },
];

// LocalStorage key
const ACHIEVEMENTS_KEY = 'escape_among_us_achievements';

// Default stats
const defaultStats: AchievementStats = {
  totalGames: 0,
  totalEscapes: 0,
  totalQuestions: 0,
  correctAnswers: 0,
  fastAnswers: 0,
  maxCombo: 0,
  perfectRooms: 0,
  uniqueRoomsPlayed: [],
  powerUpsUsed: 0,
  totalScore: 0,
  streakDays: 0,
  lastPlayedDate: '',
};

// Load achievement progress
export function loadAchievements(): AchievementProgress {
  if (typeof window === 'undefined') {
    return { unlockedAchievements: [], stats: defaultStats };
  }
  
  const saved = localStorage.getItem(ACHIEVEMENTS_KEY);
  if (!saved) {
    return { unlockedAchievements: [], stats: defaultStats };
  }
  
  try {
    const parsed = JSON.parse(saved);
    return {
      unlockedAchievements: parsed.unlockedAchievements || [],
      stats: { ...defaultStats, ...parsed.stats },
    };
  } catch {
    return { unlockedAchievements: [], stats: defaultStats };
  }
}

// Save achievement progress
export function saveAchievements(progress: AchievementProgress): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(progress));
}

// Check and unlock achievements based on stats
export function checkAchievements(stats: AchievementStats, currentlyUnlocked: string[]): Achievement[] {
  const newlyUnlocked: Achievement[] = [];

  for (const achievement of achievements) {
    if (currentlyUnlocked.includes(achievement.id)) continue;

    let unlocked = false;
    const req = achievement.requirement;

    switch (req.type) {
      case 'count':
        switch (req.metric) {
          case 'escapes':
            unlocked = stats.totalEscapes >= req.target;
            break;
          case 'games':
            unlocked = stats.totalGames >= req.target;
            break;
          case 'combo':
            unlocked = stats.maxCombo >= req.target;
            break;
          case 'fastAnswers':
            unlocked = stats.fastAnswers >= req.target;
            break;
          case 'perfectRooms':
            unlocked = stats.perfectRooms >= req.target;
            break;
          case 'questions':
            unlocked = stats.totalQuestions >= req.target;
            break;
          case 'powerUps':
            unlocked = stats.powerUpsUsed >= req.target;
            break;
          case 'singleGameScore':
            // This is checked separately during gameplay
            break;
        }
        break;
      case 'rooms':
        unlocked = stats.uniqueRoomsPlayed.length >= req.target;
        break;
      case 'streak':
        unlocked = stats.streakDays >= req.target;
        break;
    }

    if (unlocked) {
      newlyUnlocked.push(achievement);
    }
  }

  return newlyUnlocked;
}

// Update stats and check for new achievements
export function updateStats(
  updates: Partial<AchievementStats>
): { progress: AchievementProgress; newAchievements: Achievement[] } {
  const progress = loadAchievements();
  
  // Update stats
  Object.assign(progress.stats, updates);
  
  // Update streak
  const today = new Date().toDateString();
  if (progress.stats.lastPlayedDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (progress.stats.lastPlayedDate === yesterday.toDateString()) {
      progress.stats.streakDays++;
    } else if (progress.stats.lastPlayedDate !== today) {
      progress.stats.streakDays = 1;
    }
    progress.stats.lastPlayedDate = today;
  }
  
  // Check for new achievements
  const currentlyUnlocked = progress.unlockedAchievements.map(a => a.id);
  const newAchievements = checkAchievements(progress.stats, currentlyUnlocked);
  
  // Add newly unlocked achievements
  for (const achievement of newAchievements) {
    progress.unlockedAchievements.push({
      id: achievement.id,
      unlockedAt: Date.now(),
    });
  }
  
  // Save progress
  saveAchievements(progress);
  
  return { progress, newAchievements };
}

// Add a unique room to played rooms
export function addPlayedRoom(roomId: string): Achievement[] {
  const progress = loadAchievements();
  
  if (!progress.stats.uniqueRoomsPlayed.includes(roomId)) {
    progress.stats.uniqueRoomsPlayed.push(roomId);
  }
  
  const currentlyUnlocked = progress.unlockedAchievements.map(a => a.id);
  const newAchievements = checkAchievements(progress.stats, currentlyUnlocked);
  
  for (const achievement of newAchievements) {
    progress.unlockedAchievements.push({
      id: achievement.id,
      unlockedAt: Date.now(),
    });
  }
  
  saveAchievements(progress);
  return newAchievements;
}

// Unlock a specific achievement (for custom/secret achievements)
export function unlockAchievement(achievementId: string): Achievement | null {
  const progress = loadAchievements();
  
  if (progress.unlockedAchievements.some(a => a.id === achievementId)) {
    return null; // Already unlocked
  }
  
  const achievement = achievements.find(a => a.id === achievementId);
  if (!achievement) return null;
  
  progress.unlockedAchievements.push({
    id: achievementId,
    unlockedAt: Date.now(),
  });
  
  saveAchievements(progress);
  return achievement;
}

// Get achievement by ID
export function getAchievement(id: string): Achievement | undefined {
  return achievements.find(a => a.id === id);
}

// Get total points from unlocked achievements
export function getTotalAchievementPoints(): number {
  const progress = loadAchievements();
  return progress.unlockedAchievements.reduce((total, unlocked) => {
    const achievement = getAchievement(unlocked.id);
    return total + (achievement?.points || 0);
  }, 0);
}

// Get achievement progress percentage
export function getAchievementProgressPercent(): number {
  const progress = loadAchievements();
  const totalAchievements = achievements.filter(a => !a.secret).length;
  const unlockedNonSecret = progress.unlockedAchievements.filter(u => {
    const a = getAchievement(u.id);
    return a && !a.secret;
  }).length;
  return Math.round((unlockedNonSecret / totalAchievements) * 100);
}
