export interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  timeSeconds: number;
  roomsCompleted: number;
  date: string;
  escaped: boolean;
  color: string;
}

const LEADERBOARD_KEY = 'escape-among-us-leaderboard';
const MAX_ENTRIES = 50;

export function getLeaderboard(): LeaderboardEntry[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const data = localStorage.getItem(LEADERBOARD_KEY);
    if (!data) return [];
    return JSON.parse(data) as LeaderboardEntry[];
  } catch {
    return [];
  }
}

export function saveToLeaderboard(entry: Omit<LeaderboardEntry, 'id' | 'date'>): LeaderboardEntry {
  const newEntry: LeaderboardEntry = {
    ...entry,
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    date: new Date().toISOString(),
  };

  const leaderboard = getLeaderboard();
  leaderboard.push(newEntry);
  
  // Sort by score (descending), then by time (ascending for same score)
  leaderboard.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.timeSeconds - b.timeSeconds;
  });
  
  // Keep only top entries
  const trimmed = leaderboard.slice(0, MAX_ENTRIES);
  
  if (typeof window !== 'undefined') {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(trimmed));
  }
  
  return newEntry;
}

export function clearLeaderboard(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(LEADERBOARD_KEY);
  }
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function getPlayerRank(score: number, timeSeconds: number): number {
  const leaderboard = getLeaderboard();
  let rank = 1;
  
  for (const entry of leaderboard) {
    if (entry.score > score || (entry.score === score && entry.timeSeconds < timeSeconds)) {
      rank++;
    }
  }
  
  return rank;
}
