import { create } from 'zustand';
import { GameState, GameActions, PlayerColor } from './types';
import { rooms } from '@/data/rooms';

const PLAYER_COLORS: PlayerColor[] = [
  'red', 'blue', 'green', 'pink', 'orange', 'yellow', 'cyan', 'purple', 'lime', 'white'
];

const getRandomColor = (): PlayerColor => {
  return PLAYER_COLORS[Math.floor(Math.random() * PLAYER_COLORS.length)];
};

const initialState: GameState = {
  currentRoomIndex: 0,
  wrongAnswers: 0,
  maxWrongAnswers: 3,
  currentQuestionIndex: 0,
  isGameOver: false,
  isVictory: false,
  score: 0,
  player: {
    id: '1',
    name: 'Player',
    color: 'red',
    position: { x: 50, y: 70 },
    isAlive: true,
  },
  answeredQuestions: new Set(),
  showingHint: false,
  isTransitioning: false,
};

export const useGameStore = create<GameState & GameActions>((set, get) => ({
  ...initialState,
  
  answerQuestion: (answerIndex: number) => {
    const state = get();
    const currentRoom = rooms[state.currentRoomIndex];
    const currentQuestion = currentRoom?.questions[state.currentQuestionIndex];
    
    if (!currentQuestion || state.isGameOver) return;
    
    const isCorrect = answerIndex === currentQuestion.correctAnswer;
    
    if (isCorrect) {
      // Correct answer!
      const newAnsweredQuestions = new Set(state.answeredQuestions);
      newAnsweredQuestions.add(currentQuestion.id);
      
      const newScore = state.score + 100 + (state.showingHint ? 0 : 50); // Bonus for no hint
      
      // Check if all questions in room are answered
      const allQuestionsAnswered = state.currentQuestionIndex >= currentRoom.questions.length - 1;
      
      if (allQuestionsAnswered) {
        // Check if this was the last room
        const isLastRoom = state.currentRoomIndex >= rooms.length - 1;
        
        if (isLastRoom) {
          // Victory!
          set({
            score: newScore,
            answeredQuestions: newAnsweredQuestions,
            isVictory: true,
            isGameOver: true,
            showingHint: false,
          });
        } else {
          // Move to next room
          set({
            score: newScore,
            answeredQuestions: newAnsweredQuestions,
            isTransitioning: true,
            showingHint: false,
          });
        }
      } else {
        // Move to next question
        set({
          currentQuestionIndex: state.currentQuestionIndex + 1,
          score: newScore,
          answeredQuestions: newAnsweredQuestions,
          showingHint: false,
        });
      }
    } else {
      // Wrong answer
      const newWrongAnswers = state.wrongAnswers + 1;
      
      if (newWrongAnswers >= state.maxWrongAnswers) {
        // Game over - ejected!
        set({
          wrongAnswers: newWrongAnswers,
          isGameOver: true,
          isVictory: false,
          player: { ...state.player, isAlive: false },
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
  
  nextQuestion: () => {
    const state = get();
    const currentRoom = rooms[state.currentRoomIndex];
    
    if (state.currentQuestionIndex < currentRoom.questions.length - 1) {
      set({
        currentQuestionIndex: state.currentQuestionIndex + 1,
        showingHint: false,
      });
    }
  },
  
  nextRoom: () => {
    const state = get();
    
    if (state.currentRoomIndex < rooms.length - 1) {
      set({
        currentRoomIndex: state.currentRoomIndex + 1,
        currentQuestionIndex: 0,
        isTransitioning: false,
        showingHint: false,
        player: { ...state.player, position: { x: 50, y: 70 } },
      });
    }
  },
  
  resetGame: () => {
    set({
      ...initialState,
      player: {
        ...initialState.player,
        color: getRandomColor(),
        isAlive: true,
      },
      answeredQuestions: new Set(),
    });
  },
  
  toggleHint: () => {
    set((state) => ({ showingHint: !state.showingHint }));
  },
  
  setTransitioning: (value: boolean) => {
    set({ isTransitioning: value });
  },
  
  movePlayer: (x: number, y: number) => {
    set((state) => ({
      player: {
        ...state.player,
        position: { x, y },
      },
    }));
  },
}));
