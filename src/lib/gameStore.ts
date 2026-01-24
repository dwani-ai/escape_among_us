import { create } from 'zustand';
import { GameState, GameActions, PlayerColor, Player, InteractiveItem } from './types';
import { rooms } from '@/data/rooms';

const PLAYER_COLORS: PlayerColor[] = [
  'red', 'blue', 'green', 'pink', 'orange', 'yellow', 'cyan', 'purple', 'lime', 'white'
];

const getRandomColor = (exclude?: PlayerColor): PlayerColor => {
  const available = exclude ? PLAYER_COLORS.filter(c => c !== exclude) : PLAYER_COLORS;
  return available[Math.floor(Math.random() * available.length)];
};

const MOVE_SPEED = 2;
const INTERACTION_DISTANCE = 12;

const createPlayer = (id: string, name: string, color: PlayerColor, isAI: boolean = false): Player => ({
  id,
  name,
  color,
  position: { x: isAI ? 25 : 15, y: 70 },
  isAlive: true,
  isMoving: false,
  direction: 'right',
  score: 0,
  isAI,
});

const initialState: GameState = {
  currentRoomIndex: 0,
  wrongAnswers: 0,
  maxWrongAnswers: 3,
  isGameOver: false,
  isVictory: false,
  isEjecting: false,
  isCelebrating: false,
  players: [
    createPlayer('1', 'Player 1', 'red', false),
    createPlayer('2', 'Crewmate', 'blue', true),
  ],
  currentPlayerId: '1',
  completedItems: new Set(),
  activeItem: null,
  activeQuestion: null,
  showingHint: false,
  isTransitioning: false,
  canExitRoom: false,
  gameMode: 'exploration',
};

export const useGameStore = create<GameState & GameActions>((set, get) => ({
  ...initialState,

  movePlayer: (playerId: string, dx: number, dy: number) => {
    const state = get();
    if (state.gameMode !== 'exploration' || state.isGameOver || state.isEjecting || state.isCelebrating) return;

    set((state) => {
      const playerIndex = state.players.findIndex(p => p.id === playerId);
      if (playerIndex === -1) return state;

      const player = state.players[playerIndex];
      let newX = player.position.x + dx * MOVE_SPEED;
      let newY = player.position.y + dy * MOVE_SPEED;

      // Boundary checks (room boundaries)
      newX = Math.max(5, Math.min(95, newX));
      newY = Math.max(15, Math.min(85, newY));

      // Determine direction
      let direction = player.direction;
      if (dx > 0) direction = 'right';
      else if (dx < 0) direction = 'left';
      else if (dy > 0) direction = 'down';
      else if (dy < 0) direction = 'up';

      const newPlayers = [...state.players];
      newPlayers[playerIndex] = {
        ...player,
        position: { x: newX, y: newY },
        isMoving: dx !== 0 || dy !== 0,
        direction,
      };

      // Check if near exit door and all items completed
      const currentRoom = rooms[state.currentRoomIndex];
      const allItemsCompleted = currentRoom.items.every(item => 
        state.completedItems.has(item.id)
      );
      const exitDoor = currentRoom.exitDoor;
      const distToExit = Math.sqrt(
        Math.pow(newX - exitDoor.x, 2) + Math.pow(newY - exitDoor.y, 2)
      );
      const canExitRoom = allItemsCompleted && distToExit < INTERACTION_DISTANCE;

      return { 
        players: newPlayers,
        canExitRoom,
      };
    });
  },

  interactWithItem: (item: InteractiveItem) => {
    const state = get();
    if (state.completedItems.has(item.id) || state.isEjecting || state.isCelebrating) return;

    const currentRoom = rooms[state.currentRoomIndex];
    const question = currentRoom.questions.find(q => q.id === item.questionId);

    if (question) {
      set({
        activeItem: item,
        activeQuestion: question,
        gameMode: 'quiz',
      });
    }
  },

  answerQuestion: (answerIndex: number) => {
    const state = get();
    if (!state.activeQuestion || !state.activeItem || state.isEjecting || state.isCelebrating) return;

    const isCorrect = answerIndex === state.activeQuestion.correctAnswer;
    
    if (isCorrect) {
      const newCompletedItems = new Set(state.completedItems);
      newCompletedItems.add(state.activeItem.id);

      // Update current player's score
      const playerIndex = state.players.findIndex(p => p.id === state.currentPlayerId);
      const newPlayers = [...state.players];
      if (playerIndex !== -1) {
        const bonus = state.showingHint ? 0 : 50;
        newPlayers[playerIndex] = {
          ...newPlayers[playerIndex],
          score: newPlayers[playerIndex].score + 100 + bonus,
        };
      }

      // Check if all items completed
      const currentRoom = rooms[state.currentRoomIndex];
      const allCompleted = currentRoom.items.every(item => 
        newCompletedItems.has(item.id)
      );

      // Check if this was the last room and all items completed
      if (allCompleted && state.currentRoomIndex >= rooms.length - 1) {
        // VICTORY! Start celebration
        set({
          completedItems: newCompletedItems,
          players: newPlayers,
          activeItem: null,
          activeQuestion: null,
          gameMode: 'exploration',
          showingHint: false,
          isVictory: true,
          isCelebrating: true, // Start victory dance!
        });
      } else {
        set({
          completedItems: newCompletedItems,
          players: newPlayers,
          activeItem: null,
          activeQuestion: null,
          gameMode: 'exploration',
          showingHint: false,
        });
      }
    } else {
      const newWrongAnswers = state.wrongAnswers + 1;
      
      if (newWrongAnswers >= state.maxWrongAnswers) {
        // Start ejection animation!
        const newPlayers = state.players.map(p => 
          p.id === state.currentPlayerId ? { ...p, isAlive: false } : p
        );

        set({
          wrongAnswers: newWrongAnswers,
          isEjecting: true,
          players: newPlayers,
          activeItem: null,
          activeQuestion: null,
          gameMode: 'exploration',
          showingHint: false,
        });
      } else {
        set({
          wrongAnswers: newWrongAnswers,
          showingHint: false,
        });
      }
    }
  },

  completeEjection: () => {
    set({
      isEjecting: false,
      isGameOver: true,
      isVictory: false,
    });
  },

  completeCelebration: () => {
    set({
      isCelebrating: false,
      isGameOver: true,
      isVictory: true,
    });
  },

  closeQuiz: () => {
    set({
      activeItem: null,
      activeQuestion: null,
      gameMode: 'exploration',
      showingHint: false,
    });
  },

  nextRoom: () => {
    const state = get();
    
    if (state.currentRoomIndex < rooms.length - 1) {
      set({
        currentRoomIndex: state.currentRoomIndex + 1,
        isTransitioning: false,
        showingHint: false,
        canExitRoom: false,
        players: state.players.map(p => ({
          ...p,
          position: { x: p.isAI ? 25 : 15, y: 70 },
        })),
      });
    }
  },

  resetGame: () => {
    const p1Color = getRandomColor();
    const p2Color = getRandomColor(p1Color);
    
    set({
      ...initialState,
      players: [
        createPlayer('1', 'Player 1', p1Color, false),
        createPlayer('2', 'Crewmate', p2Color, true),
      ],
      completedItems: new Set(),
      isEjecting: false,
      isCelebrating: false,
    });
  },

  toggleHint: () => {
    set((state) => ({ showingHint: !state.showingHint }));
  },

  setTransitioning: (value: boolean) => {
    set({ isTransitioning: value });
  },

  // AI player behavior
  updateAIPlayer: () => {
    const state = get();
    if (state.gameMode !== 'exploration' || state.isGameOver || state.isEjecting || state.isCelebrating) return;

    const aiPlayer = state.players.find(p => p.isAI);
    if (!aiPlayer) return;

    const currentRoom = rooms[state.currentRoomIndex];
    
    // Find nearest uncompleted item
    let nearestItem: InteractiveItem | null = null;
    let nearestDist = Infinity;

    for (const item of currentRoom.items) {
      if (state.completedItems.has(item.id)) continue;
      
      const dist = Math.sqrt(
        Math.pow(aiPlayer.position.x - item.position.x, 2) +
        Math.pow(aiPlayer.position.y - item.position.y, 2)
      );
      
      if (dist < nearestDist) {
        nearestDist = dist;
        nearestItem = item;
      }
    }

    if (nearestItem) {
      // Move towards nearest item (with some randomness)
      const dx = nearestItem.position.x - aiPlayer.position.x;
      const dy = nearestItem.position.y - aiPlayer.position.y;
      
      // Normalize and add slight randomness
      const len = Math.sqrt(dx * dx + dy * dy);
      if (len > 0) {
        const moveX = (dx / len) * 0.5 + (Math.random() - 0.5) * 0.3;
        const moveY = (dy / len) * 0.5 + (Math.random() - 0.5) * 0.3;
        
        // Use the movePlayer action
        get().movePlayer(aiPlayer.id, moveX, moveY);
      }
    } else {
      // Wander randomly
      const randomX = (Math.random() - 0.5) * 2;
      const randomY = (Math.random() - 0.5) * 2;
      get().movePlayer(aiPlayer.id, randomX, randomY);
    }
  },
}));

// Helper function to check if player is near an item
export const getItemNearPlayer = (
  player: Player,
  items: InteractiveItem[],
  completedItems: Set<string>
): InteractiveItem | null => {
  for (const item of items) {
    if (completedItems.has(item.id)) continue;
    
    const dist = Math.sqrt(
      Math.pow(player.position.x - item.position.x, 2) +
      Math.pow(player.position.y - item.position.y, 2)
    );
    
    if (dist < INTERACTION_DISTANCE) {
      return item;
    }
  }
  return null;
};
