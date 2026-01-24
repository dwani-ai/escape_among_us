# Escape Among Us 🚀

An exciting educational escape room game featuring Among Us-style characters! Players must solve puzzles, answer quiz questions, and escape through 5 themed rooms without getting ejected.

![Escape Among Us](https://img.shields.io/badge/Next.js-15-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-4-cyan)

## 🎮 Game Features

- **5 Themed Escape Rooms:**
  - 🏛️ Seven Wonders of the World
  - ⚽ World Cup Football
  - 🚀 Space Travel
  - 🧮 Maths & Logic
  - ⚛️ Science & Physics

- **Among Us Characters:** Customizable player colors with SVG-based Among Us style avatars
- **Quiz-Based Gameplay:** Answer questions correctly to progress
- **3 Strikes System:** 3 wrong answers = EJECTED! 💀
- **Hints System:** Use hints when stuck (costs 50 points)
- **Voice Integration:** Eleven Labs voice support for audio hints
- **Beautiful 3D-Styled Rooms:** Immersive visuals with themed decorations
- **Real-time Score Tracking:** Earn points for correct answers

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to play!

### Build for Production

```bash
npm run build
npm start
```

## 🎯 How to Play

1. **Enter your name** and choose your character color
2. **Read the clues** on the left panel to understand the room's theme
3. **Answer quiz questions** - each room has 4 questions
4. **Use hints** if you're stuck (costs 50 points)
5. **Don't get 3 wrong answers** or you'll be ejected!
6. **Complete all 5 rooms** to win the game

## 🔊 Voice Integration (Eleven Labs)

The game includes voice hint support. To enable Eleven Labs integration:

1. Get an API key from [Eleven Labs](https://elevenlabs.io)
2. Update the `useVoice` hook with your API key:

```typescript
const { speak } = useVoice({
  apiKey: 'your-eleven-labs-api-key',
  voiceId: 'optional-voice-id'
});
```

Without an API key, the game falls back to the browser's built-in speech synthesis.

## 🏗️ Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles & animations
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Main game page
├── components/
│   ├── AmongUsCharacter.tsx  # SVG Among Us character
│   ├── CluePanel.tsx         # Room clues panel
│   ├── GameOver.tsx          # Victory/Defeat screen
│   ├── HUD.tsx               # Heads-up display
│   ├── Quiz.tsx              # Quiz component
│   ├── Room.tsx              # 3D-styled room
│   ├── StartScreen.tsx       # Game start screen
│   ├── TransitionScreen.tsx  # Room transition
│   └── VoiceButton.tsx       # Voice hint button
├── data/
│   └── rooms.ts         # Room data & questions
├── hooks/
│   └── useVoice.ts      # Voice synthesis hook
└── lib/
    ├── gameStore.ts     # Zustand game state
    └── types.ts         # TypeScript interfaces
```

## 🛠️ Tech Stack

- **Framework:** Next.js 15 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **State Management:** Zustand
- **Voice:** Eleven Labs API / Web Speech API

## 🎨 Customization

### Adding New Rooms

Edit `src/data/rooms.ts` to add new themed rooms:

```typescript
{
  id: 'your-room-id',
  name: 'Your Room Name',
  theme: 'your-theme',
  description: 'Room description',
  backgroundGradient: 'from-color-900 via-color-800 to-color-700',
  accentColor: '#hexcolor',
  icon: '🎯',
  clues: ['Clue 1', 'Clue 2', 'Clue 3'],
  questions: [
    {
      id: 'q1',
      question: 'Your question?',
      options: ['A', 'B', 'C', 'D'],
      correctAnswer: 0, // Index of correct answer
      hint: 'A helpful hint',
      voiceScript: 'Text for voice synthesis'
    }
  ]
}
```

### Changing Character Colors

Edit `src/lib/types.ts` to add new player colors:

```typescript
export type PlayerColor = 'red' | 'blue' | 'your-color';
```

Then update the color map in `AmongUsCharacter.tsx`.

## 📝 Original Concept

> Players/Agents have to interact with items, learn the solution and go into the next room.
> - 3 wrong answers = ejected from game
> - All correct answers = move to next room
> - Video clues/hints using Eleven Labs voice agents
> - React/Next.js based game with Among Us characters

## 📄 License

MIT License - feel free to use this for your hackathon or personal projects!

---

Made with ❤️ for the Escape Room Hackathon
