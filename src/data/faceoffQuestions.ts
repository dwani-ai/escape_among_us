// Yes/No questions for face-off challenges, organized by room theme
export interface FaceOffQuestion {
  id: string;
  question: string;
  answer: boolean; // true = Yes, false = No
  category: string;
}

export const faceOffQuestions: Record<string, FaceOffQuestion[]> = {
  'seven-wonders': [
    { id: 'sw-fo-1', question: 'Is the Great Pyramid of Giza the oldest of the Seven Wonders?', answer: true, category: 'seven-wonders' },
    { id: 'sw-fo-2', question: 'Was the Colossus of Rhodes made of gold?', answer: false, category: 'seven-wonders' },
    { id: 'sw-fo-3', question: 'Is the Great Wall of China visible from space with the naked eye?', answer: false, category: 'seven-wonders' },
    { id: 'sw-fo-4', question: 'Was the Lighthouse of Alexandria over 100 meters tall?', answer: true, category: 'seven-wonders' },
    { id: 'sw-fo-5', question: 'Is Machu Picchu located in Peru?', answer: true, category: 'seven-wonders' },
    { id: 'sw-fo-6', question: 'Was the Hanging Gardens of Babylon built by King Solomon?', answer: false, category: 'seven-wonders' },
    { id: 'sw-fo-7', question: 'Is the Taj Mahal a tomb?', answer: true, category: 'seven-wonders' },
    { id: 'sw-fo-8', question: 'Was the Statue of Zeus at Olympia made by Phidias?', answer: true, category: 'seven-wonders' },
    { id: 'sw-fo-9', question: 'Is Christ the Redeemer located in Argentina?', answer: false, category: 'seven-wonders' },
    { id: 'sw-fo-10', question: 'Was the Temple of Artemis destroyed by fire?', answer: true, category: 'seven-wonders' },
    { id: 'sw-fo-11', question: 'Is Petra located in Jordan?', answer: true, category: 'seven-wonders' },
    { id: 'sw-fo-12', question: 'Was the Mausoleum at Halicarnassus built for a Roman emperor?', answer: false, category: 'seven-wonders' },
  ],
  'world-cup': [
    { id: 'wc-fo-1', question: 'Has Brazil won the most FIFA World Cups?', answer: true, category: 'world-cup' },
    { id: 'wc-fo-2', question: 'Was the first World Cup held in Brazil?', answer: false, category: 'world-cup' },
    { id: 'wc-fo-3', question: 'Did Pelé win 3 World Cups?', answer: true, category: 'world-cup' },
    { id: 'wc-fo-4', question: 'Has England won the World Cup more than once?', answer: false, category: 'world-cup' },
    { id: 'wc-fo-5', question: 'Was the 2022 World Cup held in Qatar?', answer: true, category: 'world-cup' },
    { id: 'wc-fo-6', question: 'Did Maradona score the "Hand of God" goal against England?', answer: true, category: 'world-cup' },
    { id: 'wc-fo-7', question: 'Has the World Cup always had 32 teams?', answer: false, category: 'world-cup' },
    { id: 'wc-fo-8', question: 'Did Germany win the 2014 World Cup?', answer: true, category: 'world-cup' },
    { id: 'wc-fo-9', question: 'Is the World Cup held every 2 years?', answer: false, category: 'world-cup' },
    { id: 'wc-fo-10', question: 'Has an African nation ever won the World Cup?', answer: false, category: 'world-cup' },
    { id: 'wc-fo-11', question: 'Did France win the 2018 World Cup?', answer: true, category: 'world-cup' },
    { id: 'wc-fo-12', question: 'Was Zinedine Zidane sent off in the 2006 World Cup final?', answer: true, category: 'world-cup' },
  ],
  'space-travel': [
    { id: 'st-fo-1', question: 'Was Yuri Gagarin the first human in space?', answer: true, category: 'space-travel' },
    { id: 'st-fo-2', question: 'Has a human walked on Mars?', answer: false, category: 'space-travel' },
    { id: 'st-fo-3', question: 'Is the International Space Station visible from Earth?', answer: true, category: 'space-travel' },
    { id: 'st-fo-4', question: 'Did Apollo 13 land on the Moon?', answer: false, category: 'space-travel' },
    { id: 'st-fo-5', question: 'Is Pluto still classified as a planet?', answer: false, category: 'space-travel' },
    { id: 'st-fo-6', question: 'Was Neil Armstrong the first person to walk on the Moon?', answer: true, category: 'space-travel' },
    { id: 'st-fo-7', question: 'Is Venus hotter than Mercury?', answer: true, category: 'space-travel' },
    { id: 'st-fo-8', question: 'Did SpaceX send humans to space?', answer: true, category: 'space-travel' },
    { id: 'st-fo-9', question: 'Is Jupiter the largest planet in our solar system?', answer: true, category: 'space-travel' },
    { id: 'st-fo-10', question: 'Was Laika the dog the first animal in space?', answer: false, category: 'space-travel' },
    { id: 'st-fo-11', question: 'Does Saturn have more moons than Jupiter?', answer: true, category: 'space-travel' },
    { id: 'st-fo-12', question: 'Is the Sun a planet?', answer: false, category: 'space-travel' },
  ],
  'maths-logic': [
    { id: 'ml-fo-1', question: 'Is Pi a rational number?', answer: false, category: 'maths-logic' },
    { id: 'ml-fo-2', question: 'Is 1 a prime number?', answer: false, category: 'maths-logic' },
    { id: 'ml-fo-3', question: 'Does 2 + 2 equal 4?', answer: true, category: 'maths-logic' },
    { id: 'ml-fo-4', question: 'Is the square root of 2 a rational number?', answer: false, category: 'maths-logic' },
    { id: 'ml-fo-5', question: 'Is zero an even number?', answer: true, category: 'maths-logic' },
    { id: 'ml-fo-6', question: 'Is infinity a number?', answer: false, category: 'maths-logic' },
    { id: 'ml-fo-7', question: 'Does every triangle have 180 degrees?', answer: true, category: 'maths-logic' },
    { id: 'ml-fo-8', question: 'Is 7 a prime number?', answer: true, category: 'maths-logic' },
    { id: 'ml-fo-9', question: 'Can you divide by zero?', answer: false, category: 'maths-logic' },
    { id: 'ml-fo-10', question: 'Is the Pythagorean theorem about circles?', answer: false, category: 'maths-logic' },
    { id: 'ml-fo-11', question: 'Is a googol larger than a billion?', answer: true, category: 'maths-logic' },
    { id: 'ml-fo-12', question: 'Does hexadecimal use base 16?', answer: true, category: 'maths-logic' },
  ],
  'science-physics': [
    { id: 'sp-fo-1', question: 'Is water made of hydrogen and oxygen?', answer: true, category: 'science-physics' },
    { id: 'sp-fo-2', question: 'Does light travel faster than sound?', answer: true, category: 'science-physics' },
    { id: 'sp-fo-3', question: 'Is glass a liquid?', answer: false, category: 'science-physics' },
    { id: 'sp-fo-4', question: 'Did Einstein discover gravity?', answer: false, category: 'science-physics' },
    { id: 'sp-fo-5', question: 'Is absolute zero the coldest possible temperature?', answer: true, category: 'science-physics' },
    { id: 'sp-fo-6', question: 'Do electrons have a negative charge?', answer: true, category: 'science-physics' },
    { id: 'sp-fo-7', question: 'Is DNA found in all living cells?', answer: true, category: 'science-physics' },
    { id: 'sp-fo-8', question: 'Is gold heavier than silver?', answer: true, category: 'science-physics' },
    { id: 'sp-fo-9', question: 'Can sound travel through a vacuum?', answer: false, category: 'science-physics' },
    { id: 'sp-fo-10', question: 'Is the speed of light constant?', answer: true, category: 'science-physics' },
    { id: 'sp-fo-11', question: 'Did Marie Curie discover radioactivity?', answer: false, category: 'science-physics' },
    { id: 'sp-fo-12', question: 'Is helium lighter than air?', answer: true, category: 'science-physics' },
  ],
};

// Get 10 random questions for a room theme
export function getRandomFaceOffQuestions(roomTheme: string): FaceOffQuestion[] {
  const questions = faceOffQuestions[roomTheme] || faceOffQuestions['science-physics'];
  const shuffled = [...questions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 10);
}

// Get room theme from room ID
export function getRoomTheme(roomId: string): string {
  const themes: Record<string, string> = {
    'seven-wonders': 'seven-wonders',
    'world-cup': 'world-cup',
    'space-travel': 'space-travel',
    'maths-logic': 'maths-logic',
    'science-physics': 'science-physics',
  };
  return themes[roomId] || 'science-physics';
}
