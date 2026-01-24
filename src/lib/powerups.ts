// Power-ups system

export type PowerUpType = 'shield' | 'timeFreeze' | 'freeHint' | 'doublePoints' | 'skipQuestion' | 'extraLife';

export interface PowerUp {
  type: PowerUpType;
  name: string;
  description: string;
  icon: string;
  color: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'legendary';
  effect: string;
}

export interface PlayerPowerUps {
  [key: string]: number; // type -> count
}

// Power-up definitions
export const powerUps: Record<PowerUpType, PowerUp> = {
  shield: {
    type: 'shield',
    name: 'Shield',
    description: 'Protect from one wrong answer',
    icon: '🛡️',
    color: '#3B82F6',
    rarity: 'common',
    effect: 'Next wrong answer won\'t count',
  },
  timeFreeze: {
    type: 'timeFreeze',
    name: 'Time Freeze',
    description: 'Pause timer for 15 seconds',
    icon: '⏸️',
    color: '#06B6D4',
    rarity: 'uncommon',
    effect: 'Timer paused for 15 seconds',
  },
  freeHint: {
    type: 'freeHint',
    name: 'Free Hint',
    description: 'Get a hint without point penalty',
    icon: '💡',
    color: '#F59E0B',
    rarity: 'common',
    effect: 'Hint revealed at no cost',
  },
  doublePoints: {
    type: 'doublePoints',
    name: 'Double Points',
    description: 'Next correct answer worth 2x points',
    icon: '✨',
    color: '#8B5CF6',
    rarity: 'uncommon',
    effect: '2x points on next question',
  },
  skipQuestion: {
    type: 'skipQuestion',
    name: 'Skip Question',
    description: 'Skip current question (counts as correct)',
    icon: '⏭️',
    color: '#10B981',
    rarity: 'rare',
    effect: 'Question skipped successfully',
  },
  extraLife: {
    type: 'extraLife',
    name: 'Extra Life',
    description: 'Gain one extra life',
    icon: '❤️',
    color: '#EF4444',
    rarity: 'legendary',
    effect: '+1 Life added',
  },
};

// LocalStorage key
const POWERUPS_KEY = 'escape_among_us_powerups';

// Load player power-ups
export function loadPowerUps(): PlayerPowerUps {
  if (typeof window === 'undefined') return {};
  
  const saved = localStorage.getItem(POWERUPS_KEY);
  if (!saved) return {};
  
  try {
    return JSON.parse(saved);
  } catch {
    return {};
  }
}

// Save player power-ups
export function savePowerUps(powerUps: PlayerPowerUps): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(POWERUPS_KEY, JSON.stringify(powerUps));
}

// Get count of a specific power-up
export function getPowerUpCount(type: PowerUpType): number {
  const playerPowerUps = loadPowerUps();
  return playerPowerUps[type] || 0;
}

// Add power-ups to player inventory
export function addPowerUp(type: PowerUpType, count: number = 1): void {
  const playerPowerUps = loadPowerUps();
  playerPowerUps[type] = (playerPowerUps[type] || 0) + count;
  savePowerUps(playerPowerUps);
}

// Use a power-up (returns true if successful)
export function usePowerUp(type: PowerUpType): boolean {
  const playerPowerUps = loadPowerUps();
  if ((playerPowerUps[type] || 0) <= 0) return false;
  
  playerPowerUps[type]--;
  savePowerUps(playerPowerUps);
  return true;
}

// Get total power-ups count
export function getTotalPowerUps(): number {
  const playerPowerUps = loadPowerUps();
  return Object.values(playerPowerUps).reduce((sum, count) => sum + count, 0);
}

// Reward power-ups based on game events
export interface PowerUpReward {
  type: PowerUpType;
  count: number;
  reason: string;
}

export function calculateRewards(
  escaped: boolean,
  score: number,
  combo: number,
  perfectRooms: number,
  roomsCompleted: number
): PowerUpReward[] {
  const rewards: PowerUpReward[] = [];
  
  // Escape reward
  if (escaped) {
    rewards.push({ type: 'shield', count: 1, reason: 'Escaped successfully!' });
    
    // Bonus for high score
    if (score >= 2000) {
      rewards.push({ type: 'doublePoints', count: 1, reason: 'High score bonus!' });
    }
    if (score >= 3000) {
      rewards.push({ type: 'extraLife', count: 1, reason: 'Amazing score!' });
    }
  }
  
  // Combo rewards
  if (combo >= 5) {
    rewards.push({ type: 'timeFreeze', count: 1, reason: '5+ combo achieved!' });
  }
  if (combo >= 10) {
    rewards.push({ type: 'skipQuestion', count: 1, reason: '10+ combo achieved!' });
  }
  
  // Perfect room rewards
  if (perfectRooms >= 1) {
    rewards.push({ type: 'freeHint', count: perfectRooms, reason: `${perfectRooms} perfect room(s)!` });
  }
  
  // Room completion bonus (even if not escaped)
  if (roomsCompleted >= 3 && !escaped) {
    rewards.push({ type: 'shield', count: 1, reason: 'Good effort! (3+ rooms)' });
  }
  
  return rewards;
}

// Grant rewards to player
export function grantRewards(rewards: PowerUpReward[]): void {
  for (const reward of rewards) {
    addPowerUp(reward.type, reward.count);
  }
}

// Daily login reward
export function checkDailyReward(): PowerUpReward | null {
  if (typeof window === 'undefined') return null;
  
  const lastClaimKey = 'escape_among_us_daily_claim';
  const lastClaim = localStorage.getItem(lastClaimKey);
  const today = new Date().toDateString();
  
  if (lastClaim === today) return null;
  
  // Grant daily reward
  localStorage.setItem(lastClaimKey, today);
  
  // Random daily reward
  const dailyRewards: PowerUpType[] = ['shield', 'freeHint', 'timeFreeze'];
  const randomType = dailyRewards[Math.floor(Math.random() * dailyRewards.length)];
  
  addPowerUp(randomType, 1);
  
  return {
    type: randomType,
    count: 1,
    reason: 'Daily login reward!',
  };
}

// Get all power-ups with counts for display
export function getAllPowerUpsWithCounts(): Array<PowerUp & { count: number }> {
  const playerPowerUps = loadPowerUps();
  return Object.values(powerUps).map(pu => ({
    ...pu,
    count: playerPowerUps[pu.type] || 0,
  }));
}
