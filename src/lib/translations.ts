export type Language = 'en' | 'de';

export interface QuestionTranslation {
  question: string;
  options: string[];
  hint: string;
}

export interface RoomTranslation {
  name: string;
  description: string;
  clues: string[];
  items: { [itemId: string]: { name: string; description: string } };
  questions: { [questionId: string]: QuestionTranslation };
}

export interface UITranslation {
  // Main menu
  escape: string;
  amongUs: string;
  tagline: string;
  singlePlayer: string;
  multiplayer: string;
  online: string;
  connecting: string;
  rooms: string;
  quizPuzzles: string;
  faceOffs: string;
  
  // Single player setup
  singlePlayerTitle: string;
  yourName: string;
  enterName: string;
  chooseColor: string;
  startGame: string;
  back: string;
  
  // Multiplayer
  multiplayerTitle: string;
  multiplayerDesc: string;
  createGame: string;
  joinGame: string;
  gameCode: string;
  enterCode: string;
  createGameRoom: string;
  shareCode: string;
  players: string;
  min: string;
  waiting: string;
  ready: string;
  notReady: string;
  clickToReady: string;
  leaveGame: string;
  needPlayers: string;
  waitingForReady: string;
  
  // Multiplayer features
  multiplayerFeatures: string;
  feature1: string;
  feature2: string;
  feature3: string;
  feature4: string;
  
  // Game HUD
  score: string;
  room: string;
  items: string;
  lives: string;
  competitors: string;
  competitorInRoom: string;
  
  // Quiz
  answerCorrectly: string;
  correct: string;
  wrong: string;
  ejected: string;
  livesLeft: string;
  needHint: string;
  hideHint: string;
  
  // Game messages
  exitUnlocked: string;
  pressToInteract: string;
  tapInteract: string;
  hurry: string;
  
  // Controls
  move: string;
  interact: string;
  use: string;
  exit: string;
  walkToItem: string;
  
  // Results
  escaped: string;
  ejectedResult: string;
  finalScore: string;
  roomsCompleted: string;
  playAgain: string;
  backToLobby: string;
  
  // Language
  language: string;
  
  // Difficulty
  selectDifficulty: string;
  practiceMode: string;
  practiceModeDesc: string;
  startPractice: string;
}

export const translations: Record<Language, { ui: UITranslation; rooms: Record<string, RoomTranslation> }> = {
  en: {
    ui: {
      // Main menu
      escape: 'ESCAPE',
      amongUs: 'AMONG US',
      tagline: 'Can you escape all 5 rooms?',
      singlePlayer: 'Single Player',
      multiplayer: 'Multiplayer',
      online: 'Online',
      connecting: 'Connecting...',
      rooms: '5 Rooms',
      quizPuzzles: 'Quiz Puzzles',
      faceOffs: 'Face-offs',
      
      // Single player
      singlePlayerTitle: 'Single Player',
      yourName: 'Your Name',
      enterName: 'Enter your name...',
      chooseColor: 'Choose Color',
      startGame: 'Start Game',
      back: 'Back',
      
      // Multiplayer
      multiplayerTitle: 'Multiplayer',
      multiplayerDesc: 'Play with up to 4 friends',
      createGame: 'Create Game',
      joinGame: 'Join Game',
      gameCode: 'Game Code',
      enterCode: 'Enter 6-letter code...',
      createGameRoom: 'Create Game Room',
      shareCode: 'Share this code with friends!',
      players: 'Players',
      min: 'Min',
      waiting: 'Waiting...',
      ready: 'Ready',
      notReady: 'Not Ready',
      clickToReady: 'Click to Ready Up',
      leaveGame: 'Leave Game',
      needPlayers: 'Need at least {count} player(s)',
      waitingForReady: 'Waiting for all players to be ready',
      
      // Multiplayer features
      multiplayerFeatures: 'Multiplayer Features:',
      feature1: 'Race against friends through rooms',
      feature2: 'First to complete a room advances',
      feature3: 'Challenge others to face-off duels',
      feature4: 'Last one standing wins!',
      
      // Game HUD
      score: 'Score',
      room: 'Room',
      items: 'Items',
      lives: 'Lives',
      competitors: 'Competitors',
      competitorInRoom: 'competitor(s) in room!',
      
      // Quiz
      answerCorrectly: 'Answer correctly:',
      correct: 'Correct!',
      wrong: 'Wrong!',
      ejected: 'EJECTED!',
      livesLeft: 'lives left',
      needHint: 'Need a Hint?',
      hideHint: 'Hide Hint',
      
      // Game messages
      exitUnlocked: 'Exit Unlocked!',
      pressToInteract: 'Press E to interact',
      tapInteract: 'Tap INTERACT',
      hurry: 'Hurry! You\'ll eject competitors!',
      
      // Controls
      move: 'Move',
      interact: 'Interact',
      use: 'USE',
      exit: 'EXIT',
      walkToItem: 'Walk to item',
      
      // Results
      escaped: 'ESCAPED!',
      ejectedResult: 'EJECTED',
      finalScore: 'Final Score',
      roomsCompleted: 'Rooms Completed',
      playAgain: 'Play Again',
      backToLobby: 'Back to Lobby',
      
      // Language
      language: 'Language',
      
      // Difficulty
      selectDifficulty: 'Select Difficulty',
      practiceMode: 'Practice Mode',
      practiceModeDesc: 'Learn without losing lives',
      startPractice: 'Start Practice',
    },
    rooms: {
      'seven-wonders': {
        name: 'Seven Wonders of the World',
        description: 'Explore the ancient and modern marvels of human civilization!',
        clues: [
          'The Great Pyramid of Giza is the oldest of the Seven Wonders and the only one still standing.',
          'The Colosseum in Rome could hold up to 80,000 spectators!',
          'The Great Wall of China is over 13,000 miles long.',
        ],
        items: {
          'sw-item-1': { name: 'Ancient Pyramid Model', description: 'A mysterious pyramid model glowing with ancient energy' },
          'sw-item-2': { name: 'Taj Mahal Miniature', description: 'A beautiful marble replica of the Taj Mahal' },
          'sw-item-3': { name: 'Dragon Scroll', description: 'An ancient scroll depicting the Great Wall' },
          'sw-item-4': { name: 'Liberty Torch', description: 'A glowing torch symbolizing freedom' },
        },
        questions: {
          'sw-1': {
            question: 'Which is the only ancient wonder still standing today?',
            options: ['Hanging Gardens of Babylon', 'Great Pyramid of Giza', 'Colossus of Rhodes', 'Lighthouse of Alexandria'],
            hint: 'This wonder is located in Egypt and was built as a tomb.',
          },
          'sw-2': {
            question: 'In which country is the Taj Mahal located?',
            options: ['Pakistan', 'Bangladesh', 'India', 'Nepal'],
            hint: 'This country is known for its diverse culture and is the birthplace of yoga.',
          },
          'sw-3': {
            question: 'How long is the Great Wall of China approximately?',
            options: ['5,000 miles', '8,000 miles', '13,000 miles', '20,000 miles'],
            hint: 'It spans across mountains, deserts, and grasslands.',
          },
          'sw-4': {
            question: 'Which wonder was a gift from France to the United States?',
            options: ['Golden Gate Bridge', 'Statue of Liberty', 'Empire State Building', 'Mount Rushmore'],
            hint: 'It stands in New York Harbor and represents freedom.',
          },
        },
      },
      'world-cup': {
        name: 'World Cup Football',
        description: 'Test your knowledge about the greatest football tournament!',
        clues: [
          'Brazil has won the most World Cups with 5 titles.',
          'The first World Cup was held in Uruguay in 1930.',
          'Germany and Brazil have appeared in every World Cup tournament.',
        ],
        items: {
          'wc-item-1': { name: 'Golden Trophy', description: 'The legendary FIFA World Cup trophy' },
          'wc-item-2': { name: 'Vintage Football', description: 'An old leather football from the first World Cup' },
          'wc-item-3': { name: 'Argentina Jersey', description: 'A signed jersey with number 10' },
          'wc-item-4': { name: 'Golden Boot', description: 'The award for the top scorer' },
        },
        questions: {
          'wc-1': {
            question: 'Which country has won the most FIFA World Cups?',
            options: ['Germany', 'Italy', 'Brazil', 'Argentina'],
            hint: 'This South American nation is famous for samba and football legends like Pelé.',
          },
          'wc-2': {
            question: 'In which year was the first FIFA World Cup held?',
            options: ['1928', '1930', '1934', '1950'],
            hint: 'It was held in South America, just after the "Roaring Twenties".',
          },
          'wc-3': {
            question: 'Who won the 2022 FIFA World Cup in Qatar?',
            options: ['France', 'Brazil', 'Argentina', 'Croatia'],
            hint: 'Lionel Messi finally lifted this trophy for his country.',
          },
          'wc-4': {
            question: 'Which player has scored the most goals in World Cup history?',
            options: ['Pelé', 'Miroslav Klose', 'Ronaldo', 'Just Fontaine'],
            hint: 'This German striker is known for his acrobatic celebrations.',
          },
        },
      },
      'space-travel': {
        name: 'Space Travel',
        description: 'Journey through the cosmos and test your astronomical knowledge!',
        clues: [
          'The first human in space was Yuri Gagarin in 1961.',
          'Mars is known as the "Red Planet" due to iron oxide on its surface.',
          'The International Space Station orbits Earth at about 17,500 mph.',
        ],
        items: {
          'st-item-1': { name: 'Moon Rock', description: 'A genuine lunar sample from the Apollo missions' },
          'st-item-2': { name: 'Mars Globe', description: 'A detailed model of the Red Planet' },
          'st-item-3': { name: 'Solar Panel', description: 'Advanced solar technology from a space station' },
          'st-item-4': { name: 'Jupiter Model', description: 'The gas giant with its iconic storm' },
        },
        questions: {
          'st-1': {
            question: 'Who was the first human to walk on the Moon?',
            options: ['Buzz Aldrin', 'Neil Armstrong', 'Michael Collins', 'Yuri Gagarin'],
            hint: 'He said the famous words "That\'s one small step for man..."',
          },
          'st-2': {
            question: 'Which planet is known as the "Red Planet"?',
            options: ['Venus', 'Jupiter', 'Mars', 'Saturn'],
            hint: 'NASA has sent multiple rovers to explore this planet.',
          },
          'st-3': {
            question: 'How long does light from the Sun take to reach Earth?',
            options: ['8 seconds', '8 minutes', '8 hours', '8 days'],
            hint: 'The Sun is about 93 million miles away from Earth.',
          },
          'st-4': {
            question: 'Which is the largest planet in our Solar System?',
            options: ['Saturn', 'Neptune', 'Jupiter', 'Uranus'],
            hint: 'This gas giant has a famous Great Red Spot storm.',
          },
        },
      },
      'maths-logic': {
        name: 'Maths & Logic',
        description: 'Challenge your brain with mathematical puzzles and logical reasoning!',
        clues: [
          'Pi (π) is approximately 3.14159 and represents the ratio of a circle\'s circumference to its diameter.',
          'The Fibonacci sequence starts: 1, 1, 2, 3, 5, 8, 13, 21...',
          'A prime number is only divisible by 1 and itself.',
        ],
        items: {
          'ml-item-1': { name: 'Fibonacci Spiral', description: 'A golden spiral found in nature' },
          'ml-item-2': { name: 'Pi Symbol', description: 'The famous mathematical constant' },
          'ml-item-3': { name: 'Triangle Block', description: 'A perfect geometric shape' },
          'ml-item-4': { name: 'Calculator', description: 'An ancient calculating device' },
        },
        questions: {
          'ml-1': {
            question: 'What is the next number in the Fibonacci sequence: 1, 1, 2, 3, 5, 8, 13, ?',
            options: ['18', '20', '21', '24'],
            hint: 'Each number is the sum of the two preceding numbers.',
          },
          'ml-2': {
            question: 'What is the value of Pi (π) to two decimal places?',
            options: ['3.12', '3.14', '3.16', '3.18'],
            hint: 'It\'s used to calculate the circumference and area of circles.',
          },
          'ml-3': {
            question: 'If a triangle has angles of 60°, 60°, and 60°, what type of triangle is it?',
            options: ['Isoceles', 'Scalene', 'Equilateral', 'Right'],
            hint: 'All three angles are equal, which means all three sides must also be equal.',
          },
          'ml-4': {
            question: 'What is 15% of 200?',
            options: ['25', '30', '35', '40'],
            hint: 'Convert 15% to a decimal (0.15) and multiply by 200.',
          },
        },
      },
      'science-physics': {
        name: 'Science & Physics',
        description: 'Discover the fundamental laws that govern our universe!',
        clues: [
          'The speed of light is approximately 299,792,458 meters per second.',
          'Water boils at 100°C (212°F) at standard atmospheric pressure.',
          'Isaac Newton discovered the law of universal gravitation.',
        ],
        items: {
          'sp-item-1': { name: 'Water Molecule', description: 'The building block of life' },
          'sp-item-2': { name: 'Einstein Portrait', description: 'The genius who changed physics forever' },
          'sp-item-3': { name: 'Thermometer', description: 'Measures the heat of matter' },
          'sp-item-4': { name: 'Apple', description: 'The fruit that inspired a scientific revolution' },
        },
        questions: {
          'sp-1': {
            question: 'What is the chemical symbol for water?',
            options: ['HO', 'H2O', 'OH2', 'H2O2'],
            hint: 'It consists of two hydrogen atoms and one oxygen atom.',
          },
          'sp-2': {
            question: 'Who developed the theory of relativity?',
            options: ['Isaac Newton', 'Albert Einstein', 'Stephen Hawking', 'Niels Bohr'],
            hint: 'He\'s famous for the equation E=mc² and his wild hair.',
          },
          'sp-3': {
            question: 'At what temperature does water boil at sea level?',
            options: ['90°C', '95°C', '100°C', '105°C'],
            hint: 'This is a nice round number in the Celsius scale.',
          },
          'sp-4': {
            question: 'What force keeps us on the ground?',
            options: ['Magnetism', 'Friction', 'Gravity', 'Inertia'],
            hint: 'Isaac Newton supposedly discovered it when an apple fell on his head.',
          },
        },
      },
      'space-exploration': {
        name: 'Space Exploration',
        description: 'Journey through the cosmos and discover the wonders of space!',
        clues: [
          'The first human in space was Yuri Gagarin in 1961.',
          'The Moon is about 384,400 km away from Earth.',
          'Mars is called the Red Planet due to iron oxide on its surface.',
        ],
        items: {
          'se-item-1': { name: 'Rocket Model', description: 'A detailed model of a Saturn V rocket' },
          'se-item-2': { name: 'Moon Rock', description: 'An authentic lunar sample' },
          'se-item-3': { name: 'Mars Globe', description: 'A rotating model of the Red Planet' },
          'se-item-4': { name: 'Astronaut Helmet', description: 'A real space helmet from a mission' },
        },
        questions: {
          'se-1': { question: 'Which planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], hint: 'This planet is named after the Roman god of war.' },
          'se-2': { question: 'Who was the first person to walk on the Moon?', options: ['Buzz Aldrin', 'Neil Armstrong', 'John Glenn', 'Yuri Gagarin'], hint: 'He said "That\'s one small step for man, one giant leap for mankind."' },
          'se-3': { question: 'How many planets are in our solar system?', options: ['7', '8', '9', '10'], hint: 'Pluto was reclassified as a dwarf planet in 2006.' },
          'se-4': { question: 'What is the largest planet in our solar system?', options: ['Saturn', 'Neptune', 'Jupiter', 'Uranus'], hint: 'This planet has a famous Great Red Spot storm.' },
        },
      },
      'human-body': {
        name: 'Human Body',
        description: 'Explore the amazing machine that is the human body!',
        clues: [
          'The human heart beats about 100,000 times per day.',
          'Your brain uses about 20% of your body\'s energy.',
          'The human body has 206 bones in adulthood.',
        ],
        items: {
          'hb-item-1': { name: 'Heart Model', description: 'A detailed anatomical heart model' },
          'hb-item-2': { name: 'Brain Specimen', description: 'A glowing brain model' },
          'hb-item-3': { name: 'Skeleton Display', description: 'A complete human skeleton' },
          'hb-item-4': { name: 'Lung Diagram', description: 'Interactive lung display' },
        },
        questions: {
          'hb-1': { question: 'How many chambers does the human heart have?', options: ['2', '3', '4', '5'], hint: 'Think of two atria and two ventricles.' },
          'hb-2': { question: 'Which organ controls your thoughts and movements?', options: ['Heart', 'Liver', 'Brain', 'Lungs'], hint: 'This organ is protected by your skull.' },
          'hb-3': { question: 'How many bones does an adult human have?', options: ['106', '156', '206', '256'], hint: 'Babies have more bones that fuse together as they grow.' },
          'hb-4': { question: 'What gas do we breathe in that our body needs?', options: ['Carbon Dioxide', 'Nitrogen', 'Oxygen', 'Hydrogen'], hint: 'Plants produce this gas through photosynthesis.' },
        },
      },
      'music-instruments': {
        name: 'Music Studio',
        description: 'Discover the world of music and its magical instruments!',
        clues: [
          'A piano has 88 keys - 52 white and 36 black.',
          'The violin is one of the oldest stringed instruments.',
          'Beethoven composed his 9th Symphony while completely deaf.',
        ],
        items: {
          'mi-item-1': { name: 'Grand Piano', description: 'A beautiful grand piano' },
          'mi-item-2': { name: 'Electric Guitar', description: 'A classic rock guitar' },
          'mi-item-3': { name: 'Drum Kit', description: 'A complete drum set' },
          'mi-item-4': { name: 'Violin', description: 'An antique violin' },
        },
        questions: {
          'mi-1': { question: 'How many keys does a standard piano have?', options: ['76', '82', '88', '92'], hint: 'This includes both black and white keys.' },
          'mi-2': { question: 'How many strings does a standard guitar have?', options: ['4', '5', '6', '8'], hint: 'Most guitars, both acoustic and electric, have this many.' },
          'mi-3': { question: 'Which famous composer became deaf but continued composing?', options: ['Mozart', 'Bach', 'Beethoven', 'Chopin'], hint: 'He composed his famous 9th Symphony while unable to hear.' },
          'mi-4': { question: 'What family of instruments does the violin belong to?', options: ['Brass', 'Woodwind', 'String', 'Percussion'], hint: 'You play it by drawing a bow across its strings.' },
        },
      },
      'sports-champions': {
        name: 'Sports Hall of Fame',
        description: 'Celebrate the greatest athletes and sports moments in history!',
        clues: [
          'The Olympics originated in ancient Greece around 776 BC.',
          'A marathon is 26.2 miles, commemorating a Greek messenger.',
          'Soccer (football) is the most popular sport in the world.',
        ],
        items: {
          'sc-item-1': { name: 'Olympic Torch', description: 'The sacred Olympic flame' },
          'sc-item-2': { name: 'Soccer Ball', description: 'A classic black and white football' },
          'sc-item-3': { name: 'Basketball', description: 'An orange basketball' },
          'sc-item-4': { name: 'Gold Medal', description: 'A gleaming Olympic gold medal' },
        },
        questions: {
          'sc-1': { question: 'How often are the Summer Olympics held?', options: ['Every 2 years', 'Every 3 years', 'Every 4 years', 'Every 5 years'], hint: 'They were postponed in 2020 due to a global event.' },
          'sc-2': { question: 'How many players are on a soccer team on the field?', options: ['9', '10', '11', '12'], hint: 'This includes the goalkeeper.' },
          'sc-3': { question: 'How high is a standard basketball hoop from the ground?', options: ['8 feet', '9 feet', '10 feet', '11 feet'], hint: 'This height has remained unchanged since 1891.' },
          'sc-4': { question: 'In which country did the sport of tennis originate?', options: ['France', 'England', 'Spain', 'USA'], hint: 'Wimbledon, the oldest tennis tournament, is held here.' },
        },
      },
      'animal-kingdom': {
        name: 'Animal Kingdom',
        description: 'Discover amazing facts about creatures from around the world!',
        clues: [
          'The blue whale is the largest animal ever to have lived on Earth.',
          'Elephants are the only animals that can\'t jump.',
          'A group of flamingos is called a "flamboyance".',
        ],
        items: {
          'ak-item-1': { name: 'Lion Statue', description: 'A majestic lion sculpture' },
          'ak-item-2': { name: 'Elephant Tusk', description: 'A replica elephant tusk' },
          'ak-item-3': { name: 'Butterfly Collection', description: 'Colorful butterfly specimens' },
          'ak-item-4': { name: 'Penguin Figure', description: 'A cute penguin figurine' },
        },
        questions: {
          'ak-1': { question: 'What is the largest land animal?', options: ['Giraffe', 'Elephant', 'Rhinoceros', 'Hippopotamus'], hint: 'This animal is known for its long trunk and big ears.' },
          'ak-2': { question: 'What is the fastest land animal?', options: ['Lion', 'Cheetah', 'Leopard', 'Tiger'], hint: 'This spotted cat can reach speeds of 70 mph.' },
          'ak-3': { question: 'What do caterpillars turn into?', options: ['Moths only', 'Butterflies only', 'Butterflies or moths', 'Beetles'], hint: 'They go through a process called metamorphosis.' },
          'ak-4': { question: 'Which bird cannot fly but is an excellent swimmer?', options: ['Ostrich', 'Penguin', 'Emu', 'Kiwi'], hint: 'These birds live in cold climates and waddle on ice.' },
        },
      },
      'ancient-egypt': {
        name: 'Ancient Egypt',
        description: 'Uncover the mysteries of pharaohs and pyramids!',
        clues: [
          'Cleopatra lived closer in time to the Moon landing than to the building of the pyramids.',
          'Ancient Egyptians invented toothpaste and breath mints.',
          'The Great Pyramid was the tallest structure for over 3,800 years.',
        ],
        items: {
          'ae-item-1': { name: 'Pharaoh Mask', description: 'A golden pharaoh death mask' },
          'ae-item-2': { name: 'Scarab Amulet', description: 'A sacred beetle charm' },
          'ae-item-3': { name: 'Hieroglyphic Stone', description: 'Ancient Egyptian writing' },
          'ae-item-4': { name: 'Sphinx Statue', description: 'A miniature Great Sphinx' },
        },
        questions: {
          'ae-1': { question: 'What river was essential to ancient Egyptian civilization?', options: ['Amazon', 'Nile', 'Tigris', 'Ganges'], hint: 'This river flows through northeastern Africa.' },
          'ae-2': { question: 'What were Egyptian kings called?', options: ['Emperors', 'Sultans', 'Pharaohs', 'Czars'], hint: 'Tutankhamun was a famous young one.' },
          'ae-3': { question: 'What is the Egyptian writing system called?', options: ['Cuneiform', 'Hieroglyphics', 'Runes', 'Sanskrit'], hint: 'It uses pictures and symbols to represent words and sounds.' },
          'ae-4': { question: 'The Sphinx has the body of a lion and the head of a what?', options: ['Eagle', 'Human', 'Bull', 'Cat'], hint: 'It represents wisdom and strength combined.' },
        },
      },
      'fairy-tales': {
        name: 'Fairy Tale Castle',
        description: 'Step into the magical world of fairy tales and legends!',
        clues: [
          'The Brothers Grimm collected and published many famous fairy tales.',
          'Cinderella stories exist in cultures all around the world.',
          'Hans Christian Andersen wrote "The Little Mermaid" and "The Ugly Duckling".',
        ],
        items: {
          'ft-item-1': { name: 'Glass Slipper', description: 'A sparkling crystal slipper' },
          'ft-item-2': { name: 'Magic Mirror', description: 'Mirror, mirror on the wall...' },
          'ft-item-3': { name: 'Spinning Wheel', description: 'Beware the spindle!' },
          'ft-item-4': { name: 'Enchanted Rose', description: 'A rose under a glass dome' },
        },
        questions: {
          'ft-1': { question: 'Who lost a glass slipper at the ball?', options: ['Snow White', 'Cinderella', 'Rapunzel', 'Sleeping Beauty'], hint: 'She had to leave the ball before midnight.' },
          'ft-2': { question: 'In Snow White, what does the evil queen ask her mirror?', options: ['Who is the richest?', 'Who is the fairest?', 'Who is the strongest?', 'Who is the wisest?'], hint: 'The queen was obsessed with beauty.' },
          'ft-3': { question: 'What pricked Sleeping Beauty\'s finger?', options: ['A needle', 'A thorn', 'A spindle', 'A pin'], hint: 'It was part of a spinning wheel.' },
          'ft-4': { question: 'In Beauty and the Beast, what happens if the last petal falls?', options: ['Belle dies', 'The Beast remains a beast forever', 'The castle disappears', 'Everyone forgets'], hint: 'The spell can only be broken by true love.' },
        },
      },
      'food-nutrition': {
        name: 'Chef\'s Kitchen',
        description: 'Learn about healthy eating and delicious foods from around the world!',
        clues: [
          'Honey never spoils - edible honey was found in Egyptian tombs!',
          'Carrots were originally purple before being bred to be orange.',
          'Bananas are berries, but strawberries are not!',
        ],
        items: {
          'fn-item-1': { name: 'Fruit Basket', description: 'A colorful assortment of fruits' },
          'fn-item-2': { name: 'Vegetable Crate', description: 'Fresh vegetables from the garden' },
          'fn-item-3': { name: 'Recipe Book', description: 'Ancient recipes from around the world' },
          'fn-item-4': { name: 'Milk Bottle', description: 'Fresh dairy milk' },
        },
        questions: {
          'fn-1': { question: 'Which vitamin do you get from oranges?', options: ['Vitamin A', 'Vitamin B', 'Vitamin C', 'Vitamin D'], hint: 'This vitamin helps fight colds and boosts immunity.' },
          'fn-2': { question: 'What vegetable helps you see better in the dark?', options: ['Broccoli', 'Carrots', 'Spinach', 'Potatoes'], hint: 'This orange vegetable is rich in beta-carotene.' },
          'fn-3': { question: 'Which food group gives you the most energy?', options: ['Proteins', 'Carbohydrates', 'Fats', 'Vitamins'], hint: 'Bread, rice, and pasta belong to this group.' },
          'fn-4': { question: 'What mineral in milk helps build strong bones?', options: ['Iron', 'Calcium', 'Zinc', 'Sodium'], hint: 'This mineral is also found in cheese and yogurt.' },
        },
      },
      'weather-climate': {
        name: 'Weather Station',
        description: 'Explore the fascinating science of weather and climate!',
        clues: [
          'Lightning is hotter than the surface of the sun!',
          'A hurricane and a typhoon are the same thing, just in different oceans.',
          'Snowflakes always have six sides, but no two are exactly alike.',
        ],
        items: {
          'wc-item-1': { name: 'Thermometer', description: 'A mercury thermometer' },
          'wc-item-2': { name: 'Storm Cloud', description: 'A miniature storm system' },
          'wc-item-3': { name: 'Rainbow Prism', description: 'Creates beautiful rainbows' },
          'wc-item-4': { name: 'Wind Vane', description: 'Shows wind direction' },
        },
        questions: {
          'wc-1': { question: 'What causes rain to fall from clouds?', options: ['Wind pushes it down', 'Water droplets become too heavy', 'Lightning makes it fall', 'The sun pulls it down'], hint: 'Water vapor condenses and forms droplets in clouds.' },
          'wc-2': { question: 'What is a tornado?', options: ['A big rainstorm', 'A spinning column of air', 'A flash of lightning', 'A type of cloud'], hint: 'It\'s also called a twister and can be very destructive.' },
          'wc-3': { question: 'How many colors are in a rainbow?', options: ['5', '6', '7', '8'], hint: 'Remember the name ROY G. BIV!' },
          'wc-4': { question: 'What gas makes up most of Earth\'s atmosphere?', options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Hydrogen'], hint: 'It\'s not the gas we breathe in for survival.' },
        },
      },
      'inventions': {
        name: 'Inventor\'s Workshop',
        description: 'Discover the brilliant minds behind world-changing inventions!',
        clues: [
          'Thomas Edison tested over 1,000 materials before finding the right one for the light bulb.',
          'The Wright Brothers\' first flight lasted only 12 seconds.',
          'The telephone was invented in 1876 by Alexander Graham Bell.',
        ],
        items: {
          'inv-item-1': { name: 'Light Bulb', description: 'Edison\'s revolutionary invention' },
          'inv-item-2': { name: 'Telephone', description: 'The first telephone device' },
          'inv-item-3': { name: 'Airplane Model', description: 'The Wright Flyer replica' },
          'inv-item-4': { name: 'Computer', description: 'An early personal computer' },
        },
        questions: {
          'inv-1': { question: 'Who invented the practical light bulb?', options: ['Nikola Tesla', 'Thomas Edison', 'Benjamin Franklin', 'Albert Einstein'], hint: 'He also invented the phonograph and motion picture camera.' },
          'inv-2': { question: 'Who invented the telephone?', options: ['Thomas Edison', 'Alexander Graham Bell', 'Guglielmo Marconi', 'Samuel Morse'], hint: 'His first words on the phone were "Mr. Watson, come here!"' },
          'inv-3': { question: 'Who made the first successful powered airplane flight?', options: ['The Wright Brothers', 'Amelia Earhart', 'Charles Lindbergh', 'Leonardo da Vinci'], hint: 'Two brothers from Ohio achieved this in 1903.' },
          'inv-4': { question: 'What company did Steve Jobs co-found?', options: ['Microsoft', 'Google', 'Apple', 'Amazon'], hint: 'The company\'s logo is a fruit with a bite taken out.' },
        },
      },
      'math-puzzles': {
        name: 'Math Laboratory',
        description: 'Challenge your brain with exciting math puzzles!',
        clues: [
          'Zero was invented in India around 500 AD.',
          'A googol is the number 1 followed by 100 zeros.',
          'Pi (π) has been calculated to over 100 trillion digits!',
        ],
        items: {
          'mp-item-1': { name: 'Calculator', description: 'An ancient abacus calculator' },
          'mp-item-2': { name: 'Geometry Set', description: 'Rulers, compasses, and protractors' },
          'mp-item-3': { name: 'Pi Symbol', description: 'The mysterious number π' },
          'mp-item-4': { name: 'Equation Board', description: 'Famous mathematical equations' },
        },
        questions: {
          'mp-1': { question: 'What is 7 × 8?', options: ['54', '56', '58', '64'], hint: 'Think of it as 7 groups of 8.' },
          'mp-2': { question: 'How many sides does a hexagon have?', options: ['5', '6', '7', '8'], hint: 'The prefix "hex" gives you a clue.' },
          'mp-3': { question: 'What is the first digit of Pi (π)?', options: ['1', '2', '3', '4'], hint: 'Pi is approximately 3.14159...' },
          'mp-4': { question: 'What is the square root of 144?', options: ['10', '11', '12', '14'], hint: 'This number times itself equals 144.' },
        },
      },
      'art-gallery': {
        name: 'Art Gallery',
        description: 'Explore masterpieces and learn about famous artists!',
        clues: [
          'The Mona Lisa has no visible eyebrows or eyelashes.',
          'Vincent van Gogh only sold one painting during his lifetime.',
          'Pablo Picasso could draw before he could walk, according to his mother.',
        ],
        items: {
          'ag-item-1': { name: 'Mona Lisa', description: 'The world\'s most famous painting' },
          'ag-item-2': { name: 'Starry Night', description: 'A swirling night sky masterpiece' },
          'ag-item-3': { name: 'Paint Palette', description: 'An artist\'s colorful palette' },
          'ag-item-4': { name: 'Sculpture', description: 'A classical marble sculpture' },
        },
        questions: {
          'ag-1': { question: 'Who painted the Mona Lisa?', options: ['Michelangelo', 'Leonardo da Vinci', 'Raphael', 'Donatello'], hint: 'He was also an inventor and scientist from Italy.' },
          'ag-2': { question: 'Who painted "The Starry Night"?', options: ['Claude Monet', 'Vincent van Gogh', 'Salvador Dalí', 'Pablo Picasso'], hint: 'This Dutch artist cut off part of his own ear.' },
          'ag-3': { question: 'What are the three primary colors?', options: ['Red, Green, Blue', 'Red, Yellow, Blue', 'Red, Orange, Yellow', 'Blue, Green, Yellow'], hint: 'These colors cannot be made by mixing other colors.' },
          'ag-4': { question: 'Who sculpted the famous statue of David?', options: ['Leonardo da Vinci', 'Michelangelo', 'Donatello', 'Bernini'], hint: 'He also painted the Sistine Chapel ceiling.' },
        },
      },
      'geography': {
        name: 'World Explorer\'s Room',
        description: 'Travel the world and discover amazing places!',
        clues: [
          'There are 7 continents and 5 oceans on Earth.',
          'The Amazon Rainforest produces about 20% of the world\'s oxygen.',
          'Russia is so big it spans 11 time zones!',
        ],
        items: {
          'geo-item-1': { name: 'World Globe', description: 'A spinning globe of Earth' },
          'geo-item-2': { name: 'Compass', description: 'A navigation compass' },
          'geo-item-3': { name: 'Mountain Map', description: 'Map of the world\'s highest peaks' },
          'geo-item-4': { name: 'Ocean Chart', description: 'Charts of the world\'s oceans' },
        },
        questions: {
          'geo-1': { question: 'How many continents are there on Earth?', options: ['5', '6', '7', '8'], hint: 'They include Africa, Asia, Europe, and more.' },
          'geo-2': { question: 'Which is the largest ocean?', options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'], hint: 'It covers more area than all land on Earth combined.' },
          'geo-3': { question: 'What is the tallest mountain in the world?', options: ['K2', 'Mount Everest', 'Mont Blanc', 'Kilimanjaro'], hint: 'It\'s located in the Himalayas between Nepal and Tibet.' },
          'geo-4': { question: 'Which country has the largest population?', options: ['India', 'United States', 'China', 'Indonesia'], hint: 'As of 2023, this Asian country surpassed China.' },
        },
      },
      'movies-cinema': {
        name: 'Movie Theater',
        description: 'Step into the magical world of cinema!',
        clues: [
          'The first movie ever made was in 1888 and lasted about 2 seconds.',
          'The Oscar statuette is officially called the Academy Award of Merit.',
          'Walt Disney holds the record for most Oscar wins - 22 awards!',
        ],
        items: {
          'mc-item-1': { name: 'Oscar Statue', description: 'A golden Academy Award' },
          'mc-item-2': { name: 'Film Reel', description: 'Classic movie film' },
          'mc-item-3': { name: 'Director\'s Chair', description: 'Where the director sits' },
          'mc-item-4': { name: 'Popcorn Bucket', description: 'The classic movie snack' },
        },
        questions: {
          'mc-1': { question: 'Who created Mickey Mouse?', options: ['Steven Spielberg', 'Walt Disney', 'George Lucas', 'Jim Henson'], hint: 'He also created a famous theme park.' },
          'mc-2': { question: 'What is the highest-grossing movie of all time?', options: ['Titanic', 'Avatar', 'Avengers: Endgame', 'Star Wars'], hint: 'This sci-fi film was directed by James Cameron.' },
          'mc-3': { question: 'In what year was the first Harry Potter movie released?', options: ['1999', '2000', '2001', '2002'], hint: 'It was released the year after the new millennium began.' },
          'mc-4': { question: 'What animated movie features a clownfish named Nemo?', options: ['Shark Tale', 'Finding Nemo', 'The Little Mermaid', 'Moana'], hint: 'Nemo\'s father Marlin searches the ocean for him.' },
        },
      },
      'technology': {
        name: 'Tech Lab',
        description: 'Explore the cutting-edge world of technology and gadgets!',
        clues: [
          'The first smartphone was the IBM Simon, released in 1994.',
          'The internet was invented in 1989 by Tim Berners-Lee.',
          'The first video game was "Pong" created in 1972.',
        ],
        items: {
          'tech-item-1': { name: 'Smartphone', description: 'The latest smartphone model' },
          'tech-item-2': { name: 'Robot', description: 'A friendly robot assistant' },
          'tech-item-3': { name: 'VR Headset', description: 'Virtual reality goggles' },
          'tech-item-4': { name: 'Game Controller', description: 'A gaming controller' },
        },
        questions: {
          'tech-1': { question: 'What does "www" stand for in a website address?', options: ['World Wide Web', 'Western World Web', 'World Web Wide', 'Web World Wide'], hint: 'It was invented by Tim Berners-Lee.' },
          'tech-2': { question: 'What does AI stand for?', options: ['Automatic Intelligence', 'Artificial Intelligence', 'Advanced Internet', 'Applied Information'], hint: 'It refers to machines that can think and learn.' },
          'tech-3': { question: 'What does VR stand for?', options: ['Video Recording', 'Virtual Reality', 'Visual Rendering', 'Voice Recognition'], hint: 'You wear special goggles to experience it.' },
          'tech-4': { question: 'What was the first commercially successful video game?', options: ['Pac-Man', 'Pong', 'Space Invaders', 'Tetris'], hint: 'It\'s a simple tennis-like game from 1972.' },
        },
      },
    },
  },
  de: {
    ui: {
      // Main menu
      escape: 'FLUCHT',
      amongUs: 'AMONG US',
      tagline: 'Kannst du aus allen 5 Räumen entkommen?',
      singlePlayer: 'Einzelspieler',
      multiplayer: 'Mehrspieler',
      online: 'Online',
      connecting: 'Verbinde...',
      rooms: '5 Räume',
      quizPuzzles: 'Quiz-Rätsel',
      faceOffs: 'Duelle',
      
      // Single player
      singlePlayerTitle: 'Einzelspieler',
      yourName: 'Dein Name',
      enterName: 'Namen eingeben...',
      chooseColor: 'Farbe wählen',
      startGame: 'Spiel starten',
      back: 'Zurück',
      
      // Multiplayer
      multiplayerTitle: 'Mehrspieler',
      multiplayerDesc: 'Spiele mit bis zu 4 Freunden',
      createGame: 'Spiel erstellen',
      joinGame: 'Spiel beitreten',
      gameCode: 'Spielcode',
      enterCode: '6-stelligen Code eingeben...',
      createGameRoom: 'Spielraum erstellen',
      shareCode: 'Teile diesen Code mit Freunden!',
      players: 'Spieler',
      min: 'Min',
      waiting: 'Warte...',
      ready: 'Bereit',
      notReady: 'Nicht bereit',
      clickToReady: 'Klicke um bereit zu sein',
      leaveGame: 'Spiel verlassen',
      needPlayers: 'Mindestens {count} Spieler benötigt',
      waitingForReady: 'Warte auf alle Spieler',
      
      // Multiplayer features
      multiplayerFeatures: 'Mehrspieler-Features:',
      feature1: 'Wettrennen durch die Räume',
      feature2: 'Erster im Raum kommt weiter',
      feature3: 'Fordere andere zum Duell heraus',
      feature4: 'Der Letzte gewinnt!',
      
      // Game HUD
      score: 'Punkte',
      room: 'Raum',
      items: 'Items',
      lives: 'Leben',
      competitors: 'Gegner',
      competitorInRoom: 'Gegner im Raum!',
      
      // Quiz
      answerCorrectly: 'Richtig antworten:',
      correct: 'Richtig!',
      wrong: 'Falsch!',
      ejected: 'RAUSGEWORFEN!',
      livesLeft: 'Leben übrig',
      needHint: 'Hinweis nötig?',
      hideHint: 'Hinweis verbergen',
      
      // Game messages
      exitUnlocked: 'Ausgang geöffnet!',
      pressToInteract: 'E drücken zum Interagieren',
      tapInteract: 'INTERAGIEREN tippen',
      hurry: 'Beeil dich! Du wirfst Gegner raus!',
      
      // Controls
      move: 'Bewegen',
      interact: 'Interagieren',
      use: 'BENUTZEN',
      exit: 'AUSGANG',
      walkToItem: 'Zum Item gehen',
      
      // Results
      escaped: 'ENTKOMMEN!',
      ejectedResult: 'RAUSGEWORFEN',
      finalScore: 'Endpunktzahl',
      roomsCompleted: 'Räume abgeschlossen',
      playAgain: 'Nochmal spielen',
      backToLobby: 'Zur Lobby',
      
      // Language
      language: 'Sprache',
      
      // Difficulty
      selectDifficulty: 'Schwierigkeit wählen',
      practiceMode: 'Übungsmodus',
      practiceModeDesc: 'Lernen ohne Leben zu verlieren',
      startPractice: 'Übung starten',
    },
    rooms: {
      'seven-wonders': {
        name: 'Sieben Weltwunder',
        description: 'Erkunde die antiken und modernen Wunder der menschlichen Zivilisation!',
        clues: [
          'Die Große Pyramide von Gizeh ist das älteste der Sieben Weltwunder und das einzige, das noch steht.',
          'Das Kolosseum in Rom konnte bis zu 80.000 Zuschauer fassen!',
          'Die Chinesische Mauer ist über 21.000 Kilometer lang.',
        ],
        items: {
          'sw-item-1': { name: 'Antikes Pyramidenmodell', description: 'Ein geheimnisvolles Pyramidenmodell mit antiker Energie' },
          'sw-item-2': { name: 'Taj Mahal Miniatur', description: 'Eine wunderschöne Marmorreplik des Taj Mahal' },
          'sw-item-3': { name: 'Drachenrolle', description: 'Eine antike Schriftrolle mit der Großen Mauer' },
          'sw-item-4': { name: 'Freiheitsfackel', description: 'Eine leuchtende Fackel als Symbol der Freiheit' },
        },
        questions: {
          'sw-1': {
            question: 'Welches ist das einzige antike Weltwunder, das heute noch steht?',
            options: ['Hängende Gärten von Babylon', 'Große Pyramide von Gizeh', 'Koloss von Rhodos', 'Leuchtturm von Alexandria'],
            hint: 'Dieses Wunder befindet sich in Ägypten und wurde als Grabmal erbaut.',
          },
          'sw-2': {
            question: 'In welchem Land befindet sich das Taj Mahal?',
            options: ['Pakistan', 'Bangladesch', 'Indien', 'Nepal'],
            hint: 'Dieses Land ist bekannt für seine vielfältige Kultur und ist die Geburtsstätte des Yoga.',
          },
          'sw-3': {
            question: 'Wie lang ist die Chinesische Mauer ungefähr?',
            options: ['8.000 km', '13.000 km', '21.000 km', '32.000 km'],
            hint: 'Sie erstreckt sich über Berge, Wüsten und Grasland.',
          },
          'sw-4': {
            question: 'Welches Wunder war ein Geschenk von Frankreich an die USA?',
            options: ['Golden Gate Bridge', 'Freiheitsstatue', 'Empire State Building', 'Mount Rushmore'],
            hint: 'Sie steht im Hafen von New York und symbolisiert Freiheit.',
          },
        },
      },
      'world-cup': {
        name: 'Fußball-Weltmeisterschaft',
        description: 'Teste dein Wissen über das größte Fußballturnier!',
        clues: [
          'Brasilien hat mit 5 Titeln die meisten Weltmeisterschaften gewonnen.',
          'Die erste Weltmeisterschaft fand 1930 in Uruguay statt.',
          'Deutschland und Brasilien haben an jeder WM teilgenommen.',
        ],
        items: {
          'wc-item-1': { name: 'Goldene Trophäe', description: 'Die legendäre FIFA WM-Trophäe' },
          'wc-item-2': { name: 'Vintage Fußball', description: 'Ein alter Lederball von der ersten WM' },
          'wc-item-3': { name: 'Argentinien-Trikot', description: 'Ein signiertes Trikot mit der Nummer 10' },
          'wc-item-4': { name: 'Goldener Schuh', description: 'Die Auszeichnung für den Torschützenkönig' },
        },
        questions: {
          'wc-1': {
            question: 'Welches Land hat die meisten FIFA-Weltmeisterschaften gewonnen?',
            options: ['Deutschland', 'Italien', 'Brasilien', 'Argentinien'],
            hint: 'Diese südamerikanische Nation ist berühmt für Samba und Fußballlegenden wie Pelé.',
          },
          'wc-2': {
            question: 'In welchem Jahr fand die erste FIFA-Weltmeisterschaft statt?',
            options: ['1928', '1930', '1934', '1950'],
            hint: 'Sie fand in Südamerika statt, kurz nach den "Goldenen Zwanzigern".',
          },
          'wc-3': {
            question: 'Wer gewann die FIFA WM 2022 in Katar?',
            options: ['Frankreich', 'Brasilien', 'Argentinien', 'Kroatien'],
            hint: 'Lionel Messi hob endlich diese Trophäe für sein Land.',
          },
          'wc-4': {
            question: 'Welcher Spieler hat die meisten Tore in der WM-Geschichte geschossen?',
            options: ['Pelé', 'Miroslav Klose', 'Ronaldo', 'Just Fontaine'],
            hint: 'Dieser deutsche Stürmer ist für seine akrobatischen Jubel bekannt.',
          },
        },
      },
      'space-travel': {
        name: 'Raumfahrt',
        description: 'Reise durch den Kosmos und teste dein astronomisches Wissen!',
        clues: [
          'Der erste Mensch im Weltraum war Juri Gagarin im Jahr 1961.',
          'Mars ist als "Roter Planet" bekannt wegen des Eisenoxids auf seiner Oberfläche.',
          'Die ISS umkreist die Erde mit etwa 28.000 km/h.',
        ],
        items: {
          'st-item-1': { name: 'Mondgestein', description: 'Eine echte Mondprobe von den Apollo-Missionen' },
          'st-item-2': { name: 'Mars-Globus', description: 'Ein detailliertes Modell des Roten Planeten' },
          'st-item-3': { name: 'Solarpanel', description: 'Fortschrittliche Solartechnologie einer Raumstation' },
          'st-item-4': { name: 'Jupiter-Modell', description: 'Der Gasriese mit seinem berühmten Sturm' },
        },
        questions: {
          'st-1': {
            question: 'Wer war der erste Mensch, der auf dem Mond spazierte?',
            options: ['Buzz Aldrin', 'Neil Armstrong', 'Michael Collins', 'Juri Gagarin'],
            hint: 'Er sagte die berühmten Worte "Das ist ein kleiner Schritt für einen Menschen..."',
          },
          'st-2': {
            question: 'Welcher Planet ist als "Roter Planet" bekannt?',
            options: ['Venus', 'Jupiter', 'Mars', 'Saturn'],
            hint: 'Die NASA hat mehrere Rover zur Erkundung dieses Planeten geschickt.',
          },
          'st-3': {
            question: 'Wie lange braucht Licht von der Sonne zur Erde?',
            options: ['8 Sekunden', '8 Minuten', '8 Stunden', '8 Tage'],
            hint: 'Die Sonne ist etwa 150 Millionen Kilometer von der Erde entfernt.',
          },
          'st-4': {
            question: 'Welcher ist der größte Planet in unserem Sonnensystem?',
            options: ['Saturn', 'Neptun', 'Jupiter', 'Uranus'],
            hint: 'Dieser Gasriese hat einen berühmten Großen Roten Fleck.',
          },
        },
      },
      'maths-logic': {
        name: 'Mathematik & Logik',
        description: 'Fordere dein Gehirn mit mathematischen Rätseln und logischem Denken!',
        clues: [
          'Pi (π) ist ungefähr 3,14159 und repräsentiert das Verhältnis von Umfang zu Durchmesser eines Kreises.',
          'Die Fibonacci-Folge beginnt: 1, 1, 2, 3, 5, 8, 13, 21...',
          'Eine Primzahl ist nur durch 1 und sich selbst teilbar.',
        ],
        items: {
          'ml-item-1': { name: 'Fibonacci-Spirale', description: 'Eine goldene Spirale aus der Natur' },
          'ml-item-2': { name: 'Pi-Symbol', description: 'Die berühmte mathematische Konstante' },
          'ml-item-3': { name: 'Dreiecksblock', description: 'Eine perfekte geometrische Form' },
          'ml-item-4': { name: 'Taschenrechner', description: 'Ein antikes Rechengerät' },
        },
        questions: {
          'ml-1': {
            question: 'Was ist die nächste Zahl in der Fibonacci-Folge: 1, 1, 2, 3, 5, 8, 13, ?',
            options: ['18', '20', '21', '24'],
            hint: 'Jede Zahl ist die Summe der beiden vorherigen Zahlen.',
          },
          'ml-2': {
            question: 'Was ist der Wert von Pi (π) auf zwei Dezimalstellen?',
            options: ['3,12', '3,14', '3,16', '3,18'],
            hint: 'Es wird verwendet, um Umfang und Fläche von Kreisen zu berechnen.',
          },
          'ml-3': {
            question: 'Wenn ein Dreieck Winkel von 60°, 60° und 60° hat, welche Art von Dreieck ist es?',
            options: ['Gleichschenkliges', 'Ungleichseitiges', 'Gleichseitiges', 'Rechtwinkliges'],
            hint: 'Alle drei Winkel sind gleich, was bedeutet, dass alle drei Seiten auch gleich sein müssen.',
          },
          'ml-4': {
            question: 'Was sind 15% von 200?',
            options: ['25', '30', '35', '40'],
            hint: 'Wandle 15% in eine Dezimalzahl (0,15) um und multipliziere mit 200.',
          },
        },
      },
      'science-physics': {
        name: 'Wissenschaft & Physik',
        description: 'Entdecke die fundamentalen Gesetze, die unser Universum regieren!',
        clues: [
          'Die Lichtgeschwindigkeit beträgt ungefähr 299.792.458 Meter pro Sekunde.',
          'Wasser kocht bei 100°C bei normalem Atmosphärendruck.',
          'Isaac Newton entdeckte das Gesetz der universellen Gravitation.',
        ],
        items: {
          'sp-item-1': { name: 'Wassermolekül', description: 'Der Baustein des Lebens' },
          'sp-item-2': { name: 'Einstein-Porträt', description: 'Das Genie, das die Physik für immer veränderte' },
          'sp-item-3': { name: 'Thermometer', description: 'Misst die Wärme der Materie' },
          'sp-item-4': { name: 'Apfel', description: 'Die Frucht, die eine wissenschaftliche Revolution inspirierte' },
        },
        questions: {
          'sp-1': {
            question: 'Was ist das chemische Symbol für Wasser?',
            options: ['HO', 'H2O', 'OH2', 'H2O2'],
            hint: 'Es besteht aus zwei Wasserstoffatomen und einem Sauerstoffatom.',
          },
          'sp-2': {
            question: 'Wer entwickelte die Relativitätstheorie?',
            options: ['Isaac Newton', 'Albert Einstein', 'Stephen Hawking', 'Niels Bohr'],
            hint: 'Er ist berühmt für die Gleichung E=mc² und seine wilden Haare.',
          },
          'sp-3': {
            question: 'Bei welcher Temperatur kocht Wasser auf Meereshöhe?',
            options: ['90°C', '95°C', '100°C', '105°C'],
            hint: 'Das ist eine schöne runde Zahl in der Celsius-Skala.',
          },
          'sp-4': {
            question: 'Welche Kraft hält uns am Boden?',
            options: ['Magnetismus', 'Reibung', 'Gravitation', 'Trägheit'],
            hint: 'Isaac Newton entdeckte sie angeblich, als ein Apfel auf seinen Kopf fiel.',
          },
        },
      },
      'space-exploration': {
        name: 'Weltraumforschung',
        description: 'Reise durch den Kosmos und entdecke die Wunder des Weltraums!',
        clues: ['Der erste Mensch im Weltraum war Juri Gagarin im Jahr 1961.', 'Der Mond ist etwa 384.400 km von der Erde entfernt.', 'Mars wird wegen Eisenoxid auf seiner Oberfläche der Rote Planet genannt.'],
        items: {
          'se-item-1': { name: 'Raketenmodell', description: 'Ein detailliertes Modell einer Saturn V Rakete' },
          'se-item-2': { name: 'Mondgestein', description: 'Eine authentische Mondprobe' },
          'se-item-3': { name: 'Mars-Globus', description: 'Ein rotierendes Modell des Roten Planeten' },
          'se-item-4': { name: 'Astronautenhelm', description: 'Ein echter Weltraumhelm von einer Mission' },
        },
        questions: {
          'se-1': { question: 'Welcher Planet wird als Roter Planet bezeichnet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], hint: 'Dieser Planet ist nach dem römischen Kriegsgott benannt.' },
          'se-2': { question: 'Wer war der erste Mensch, der auf dem Mond ging?', options: ['Buzz Aldrin', 'Neil Armstrong', 'John Glenn', 'Juri Gagarin'], hint: 'Er sagte "Das ist ein kleiner Schritt für einen Menschen, aber ein großer Sprung für die Menschheit."' },
          'se-3': { question: 'Wie viele Planeten gibt es in unserem Sonnensystem?', options: ['7', '8', '9', '10'], hint: 'Pluto wurde 2006 als Zwergplanet eingestuft.' },
          'se-4': { question: 'Was ist der größte Planet in unserem Sonnensystem?', options: ['Saturn', 'Neptun', 'Jupiter', 'Uranus'], hint: 'Dieser Planet hat einen berühmten Großen Roten Fleck.' },
        },
      },
      'human-body': {
        name: 'Der Menschliche Körper',
        description: 'Erkunde die erstaunliche Maschine, die der menschliche Körper ist!',
        clues: ['Das menschliche Herz schlägt etwa 100.000 Mal pro Tag.', 'Dein Gehirn verbraucht etwa 20% der Energie deines Körpers.', 'Der menschliche Körper hat im Erwachsenenalter 206 Knochen.'],
        items: {
          'hb-item-1': { name: 'Herzmodell', description: 'Ein detailliertes anatomisches Herzmodell' },
          'hb-item-2': { name: 'Gehirnmodell', description: 'Ein leuchtendes Gehirnmodell' },
          'hb-item-3': { name: 'Skelettausstellung', description: 'Ein vollständiges menschliches Skelett' },
          'hb-item-4': { name: 'Lungendiagramm', description: 'Interaktive Lungenanzeige' },
        },
        questions: {
          'hb-1': { question: 'Wie viele Kammern hat das menschliche Herz?', options: ['2', '3', '4', '5'], hint: 'Denke an zwei Vorhöfe und zwei Herzkammern.' },
          'hb-2': { question: 'Welches Organ steuert deine Gedanken und Bewegungen?', options: ['Herz', 'Leber', 'Gehirn', 'Lunge'], hint: 'Dieses Organ wird von deinem Schädel geschützt.' },
          'hb-3': { question: 'Wie viele Knochen hat ein erwachsener Mensch?', options: ['106', '156', '206', '256'], hint: 'Babys haben mehr Knochen, die beim Wachsen verschmelzen.' },
          'hb-4': { question: 'Welches Gas atmen wir ein, das unser Körper braucht?', options: ['Kohlendioxid', 'Stickstoff', 'Sauerstoff', 'Wasserstoff'], hint: 'Pflanzen produzieren dieses Gas durch Photosynthese.' },
        },
      },
      'music-instruments': {
        name: 'Musikstudio',
        description: 'Entdecke die Welt der Musik und ihrer magischen Instrumente!',
        clues: ['Ein Klavier hat 88 Tasten - 52 weiße und 36 schwarze.', 'Die Violine ist eines der ältesten Saiteninstrumente.', 'Beethoven komponierte seine 9. Sinfonie, als er völlig taub war.'],
        items: {
          'mi-item-1': { name: 'Flügel', description: 'Ein wunderschöner Konzertflügel' },
          'mi-item-2': { name: 'E-Gitarre', description: 'Eine klassische Rockgitarre' },
          'mi-item-3': { name: 'Schlagzeug', description: 'Ein komplettes Schlagzeugset' },
          'mi-item-4': { name: 'Violine', description: 'Eine antike Violine' },
        },
        questions: {
          'mi-1': { question: 'Wie viele Tasten hat ein Standardklavier?', options: ['76', '82', '88', '92'], hint: 'Das schließt sowohl schwarze als auch weiße Tasten ein.' },
          'mi-2': { question: 'Wie viele Saiten hat eine Standardgitarre?', options: ['4', '5', '6', '8'], hint: 'Die meisten Gitarren, sowohl akustische als auch elektrische, haben so viele.' },
          'mi-3': { question: 'Welcher berühmte Komponist wurde taub, komponierte aber weiter?', options: ['Mozart', 'Bach', 'Beethoven', 'Chopin'], hint: 'Er komponierte seine berühmte 9. Sinfonie, ohne hören zu können.' },
          'mi-4': { question: 'Zu welcher Instrumentenfamilie gehört die Violine?', options: ['Blechbläser', 'Holzbläser', 'Saiten', 'Schlagzeug'], hint: 'Man spielt sie, indem man einen Bogen über die Saiten zieht.' },
        },
      },
      'sports-champions': {
        name: 'Sport-Ruhmeshalle',
        description: 'Feiere die größten Sportler und Sportmomente der Geschichte!',
        clues: ['Die Olympischen Spiele entstanden im antiken Griechenland um 776 v. Chr.', 'Ein Marathon ist 42,195 km lang, zum Gedenken an einen griechischen Boten.', 'Fußball ist die beliebteste Sportart der Welt.'],
        items: {
          'sc-item-1': { name: 'Olympische Fackel', description: 'Die heilige olympische Flamme' },
          'sc-item-2': { name: 'Fußball', description: 'Ein klassischer schwarz-weißer Fußball' },
          'sc-item-3': { name: 'Basketball', description: 'Ein orangefarbener Basketball' },
          'sc-item-4': { name: 'Goldmedaille', description: 'Eine glänzende olympische Goldmedaille' },
        },
        questions: {
          'sc-1': { question: 'Wie oft finden die Olympischen Sommerspiele statt?', options: ['Alle 2 Jahre', 'Alle 3 Jahre', 'Alle 4 Jahre', 'Alle 5 Jahre'], hint: 'Sie wurden 2020 wegen eines globalen Ereignisses verschoben.' },
          'sc-2': { question: 'Wie viele Spieler stehen bei einer Fußballmannschaft auf dem Feld?', options: ['9', '10', '11', '12'], hint: 'Das schließt den Torwart ein.' },
          'sc-3': { question: 'Wie hoch ist ein Standard-Basketballkorb vom Boden?', options: ['2,44 m', '2,74 m', '3,05 m', '3,35 m'], hint: 'Diese Höhe ist seit 1891 unverändert.' },
          'sc-4': { question: 'In welchem Land entstand der Tennissport?', options: ['Frankreich', 'England', 'Spanien', 'USA'], hint: 'Wimbledon, das älteste Tennisturnier, findet hier statt.' },
        },
      },
      'animal-kingdom': {
        name: 'Tierreich',
        description: 'Entdecke erstaunliche Fakten über Tiere aus aller Welt!',
        clues: ['Der Blauwal ist das größte Tier, das je auf der Erde gelebt hat.', 'Elefanten sind die einzigen Tiere, die nicht springen können.', 'Eine Gruppe Flamingos nennt man "Flamboyanz".'],
        items: {
          'ak-item-1': { name: 'Löwenstatue', description: 'Eine majestätische Löwenskulptur' },
          'ak-item-2': { name: 'Elefantenstoßzahn', description: 'Ein Nachbau eines Elefantenstoßzahns' },
          'ak-item-3': { name: 'Schmetterlingssammlung', description: 'Bunte Schmetterlingsexemplare' },
          'ak-item-4': { name: 'Pinguinfigur', description: 'Eine niedliche Pinguinfigur' },
        },
        questions: {
          'ak-1': { question: 'Was ist das größte Landtier?', options: ['Giraffe', 'Elefant', 'Nashorn', 'Flusspferd'], hint: 'Dieses Tier ist für seinen langen Rüssel und große Ohren bekannt.' },
          'ak-2': { question: 'Was ist das schnellste Landtier?', options: ['Löwe', 'Gepard', 'Leopard', 'Tiger'], hint: 'Diese gefleckte Katze kann Geschwindigkeiten von 110 km/h erreichen.' },
          'ak-3': { question: 'Was wird aus Raupen?', options: ['Nur Motten', 'Nur Schmetterlinge', 'Schmetterlinge oder Motten', 'Käfer'], hint: 'Sie durchlaufen einen Prozess namens Metamorphose.' },
          'ak-4': { question: 'Welcher Vogel kann nicht fliegen, ist aber ein ausgezeichneter Schwimmer?', options: ['Strauß', 'Pinguin', 'Emu', 'Kiwi'], hint: 'Diese Vögel leben in kalten Klimazonen und watscheln auf Eis.' },
        },
      },
      'ancient-egypt': {
        name: 'Altes Ägypten',
        description: 'Enthülle die Geheimnisse der Pharaonen und Pyramiden!',
        clues: ['Kleopatra lebte zeitlich näher an der Mondlandung als am Bau der Pyramiden.', 'Die alten Ägypter erfanden Zahnpasta und Pfefferminzbonbons.', 'Die Große Pyramide war über 3.800 Jahre das höchste Bauwerk.'],
        items: {
          'ae-item-1': { name: 'Pharaonenmaske', description: 'Eine goldene Pharaonen-Totenmaske' },
          'ae-item-2': { name: 'Skarabäus-Amulett', description: 'Ein heiliger Käfer-Glücksbringer' },
          'ae-item-3': { name: 'Hieroglyphenstein', description: 'Altägyptische Schrift' },
          'ae-item-4': { name: 'Sphinx-Statue', description: 'Eine Miniatur der Großen Sphinx' },
        },
        questions: {
          'ae-1': { question: 'Welcher Fluss war für die altägyptische Zivilisation unverzichtbar?', options: ['Amazonas', 'Nil', 'Tigris', 'Ganges'], hint: 'Dieser Fluss fließt durch Nordostafrika.' },
          'ae-2': { question: 'Wie wurden ägyptische Könige genannt?', options: ['Kaiser', 'Sultane', 'Pharaonen', 'Zaren'], hint: 'Tutanchamun war ein berühmter junger.' },
          'ae-3': { question: 'Wie heißt das ägyptische Schriftsystem?', options: ['Keilschrift', 'Hieroglyphen', 'Runen', 'Sanskrit'], hint: 'Es verwendet Bilder und Symbole zur Darstellung von Wörtern und Lauten.' },
          'ae-4': { question: 'Die Sphinx hat den Körper eines Löwen und den Kopf von was?', options: ['Adler', 'Mensch', 'Stier', 'Katze'], hint: 'Sie repräsentiert Weisheit und Stärke vereint.' },
        },
      },
      'fairy-tales': {
        name: 'Märchenschloss',
        description: 'Tritt ein in die magische Welt der Märchen und Legenden!',
        clues: ['Die Gebrüder Grimm sammelten und veröffentlichten viele berühmte Märchen.', 'Aschenputtel-Geschichten existieren in Kulturen auf der ganzen Welt.', 'Hans Christian Andersen schrieb "Die kleine Meerjungfrau" und "Das hässliche Entlein".'],
        items: {
          'ft-item-1': { name: 'Gläserner Schuh', description: 'Ein funkelnder Kristallschuh' },
          'ft-item-2': { name: 'Zauberspiegel', description: 'Spieglein, Spieglein an der Wand...' },
          'ft-item-3': { name: 'Spinnrad', description: 'Hüte dich vor der Spindel!' },
          'ft-item-4': { name: 'Verzauberte Rose', description: 'Eine Rose unter einer Glaskuppel' },
        },
        questions: {
          'ft-1': { question: 'Wer verlor beim Ball einen gläsernen Schuh?', options: ['Schneewittchen', 'Aschenputtel', 'Rapunzel', 'Dornröschen'], hint: 'Sie musste den Ball vor Mitternacht verlassen.' },
          'ft-2': { question: 'Was fragt die böse Königin in Schneewittchen ihren Spiegel?', options: ['Wer ist die Reichste?', 'Wer ist die Schönste?', 'Wer ist die Stärkste?', 'Wer ist die Weiseste?'], hint: 'Die Königin war von Schönheit besessen.' },
          'ft-3': { question: 'Was stach Dornröschens Finger?', options: ['Eine Nadel', 'Ein Dorn', 'Eine Spindel', 'Eine Stecknadel'], hint: 'Es war Teil eines Spinnrads.' },
          'ft-4': { question: 'Was passiert in Die Schöne und das Biest, wenn das letzte Blütenblatt fällt?', options: ['Belle stirbt', 'Das Biest bleibt für immer ein Biest', 'Das Schloss verschwindet', 'Alle vergessen'], hint: 'Der Zauber kann nur durch wahre Liebe gebrochen werden.' },
        },
      },
      'food-nutrition': {
        name: 'Chefkoch-Küche',
        description: 'Lerne über gesunde Ernährung und köstliche Speisen aus aller Welt!',
        clues: ['Honig verdirbt nie - essbarer Honig wurde in ägyptischen Gräbern gefunden!', 'Karotten waren ursprünglich lila, bevor sie orange gezüchtet wurden.', 'Bananen sind Beeren, aber Erdbeeren nicht!'],
        items: {
          'fn-item-1': { name: 'Obstkorb', description: 'Eine bunte Auswahl an Früchten' },
          'fn-item-2': { name: 'Gemüsekiste', description: 'Frisches Gemüse aus dem Garten' },
          'fn-item-3': { name: 'Rezeptbuch', description: 'Alte Rezepte aus aller Welt' },
          'fn-item-4': { name: 'Milchflasche', description: 'Frische Milch' },
        },
        questions: {
          'fn-1': { question: 'Welches Vitamin bekommst du von Orangen?', options: ['Vitamin A', 'Vitamin B', 'Vitamin C', 'Vitamin D'], hint: 'Dieses Vitamin hilft gegen Erkältungen und stärkt das Immunsystem.' },
          'fn-2': { question: 'Welches Gemüse hilft dir, im Dunkeln besser zu sehen?', options: ['Brokkoli', 'Karotten', 'Spinat', 'Kartoffeln'], hint: 'Dieses orangefarbene Gemüse ist reich an Beta-Carotin.' },
          'fn-3': { question: 'Welche Lebensmittelgruppe gibt dir die meiste Energie?', options: ['Proteine', 'Kohlenhydrate', 'Fette', 'Vitamine'], hint: 'Brot, Reis und Nudeln gehören zu dieser Gruppe.' },
          'fn-4': { question: 'Welches Mineral in Milch hilft beim Aufbau starker Knochen?', options: ['Eisen', 'Kalzium', 'Zink', 'Natrium'], hint: 'Dieses Mineral findet sich auch in Käse und Joghurt.' },
        },
      },
      'weather-climate': {
        name: 'Wetterstation',
        description: 'Erkunde die faszinierende Wissenschaft des Wetters und Klimas!',
        clues: ['Blitze sind heißer als die Oberfläche der Sonne!', 'Ein Hurrikan und ein Taifun sind dasselbe, nur in verschiedenen Ozeanen.', 'Schneeflocken haben immer sechs Seiten, aber keine zwei sind genau gleich.'],
        items: {
          'wc-item-1': { name: 'Thermometer', description: 'Ein Quecksilberthermometer' },
          'wc-item-2': { name: 'Gewitterwolke', description: 'Ein Miniatur-Sturmsystem' },
          'wc-item-3': { name: 'Regenbogen-Prisma', description: 'Erzeugt schöne Regenbögen' },
          'wc-item-4': { name: 'Windfahne', description: 'Zeigt die Windrichtung' },
        },
        questions: {
          'wc-1': { question: 'Was verursacht Regen?', options: ['Wind drückt ihn herunter', 'Wassertropfen werden zu schwer', 'Blitze lassen ihn fallen', 'Die Sonne zieht ihn herunter'], hint: 'Wasserdampf kondensiert und bildet Tropfen in Wolken.' },
          'wc-2': { question: 'Was ist ein Tornado?', options: ['Ein großer Regensturm', 'Eine rotierende Luftsäule', 'Ein Blitz', 'Eine Art Wolke'], hint: 'Er wird auch Windhose genannt und kann sehr zerstörerisch sein.' },
          'wc-3': { question: 'Wie viele Farben hat ein Regenbogen?', options: ['5', '6', '7', '8'], hint: 'Rot, Orange, Gelb, Grün, Blau, Indigo, Violett!' },
          'wc-4': { question: 'Welches Gas macht den größten Teil der Erdatmosphäre aus?', options: ['Sauerstoff', 'Kohlendioxid', 'Stickstoff', 'Wasserstoff'], hint: 'Es ist nicht das Gas, das wir zum Überleben einatmen.' },
        },
      },
      'inventions': {
        name: 'Erfinderwerkstatt',
        description: 'Entdecke die brillanten Köpfe hinter weltverändernden Erfindungen!',
        clues: ['Thomas Edison testete über 1.000 Materialien, bevor er das richtige für die Glühbirne fand.', 'Der erste Flug der Gebrüder Wright dauerte nur 12 Sekunden.', 'Das Telefon wurde 1876 von Alexander Graham Bell erfunden.'],
        items: {
          'inv-item-1': { name: 'Glühbirne', description: 'Edisons revolutionäre Erfindung' },
          'inv-item-2': { name: 'Telefon', description: 'Das erste Telefongerät' },
          'inv-item-3': { name: 'Flugzeugmodell', description: 'Der Wright Flyer Nachbau' },
          'inv-item-4': { name: 'Computer', description: 'Ein früher Personal Computer' },
        },
        questions: {
          'inv-1': { question: 'Wer erfand die praktische Glühbirne?', options: ['Nikola Tesla', 'Thomas Edison', 'Benjamin Franklin', 'Albert Einstein'], hint: 'Er erfand auch den Phonographen und die Filmkamera.' },
          'inv-2': { question: 'Wer erfand das Telefon?', options: ['Thomas Edison', 'Alexander Graham Bell', 'Guglielmo Marconi', 'Samuel Morse'], hint: 'Seine ersten Worte am Telefon waren "Mr. Watson, kommen Sie her!"' },
          'inv-3': { question: 'Wer unternahm den ersten erfolgreichen motorisierten Flug?', options: ['Die Gebrüder Wright', 'Amelia Earhart', 'Charles Lindbergh', 'Leonardo da Vinci'], hint: 'Zwei Brüder aus Ohio erreichten dies 1903.' },
          'inv-4': { question: 'Welches Unternehmen gründete Steve Jobs mit?', options: ['Microsoft', 'Google', 'Apple', 'Amazon'], hint: 'Das Logo des Unternehmens ist eine Frucht mit einem Biss.' },
        },
      },
      'math-puzzles': {
        name: 'Mathematik-Labor',
        description: 'Fordere dein Gehirn mit spannenden Mathe-Rätseln heraus!',
        clues: ['Die Null wurde um 500 n. Chr. in Indien erfunden.', 'Ein Googol ist die Zahl 1 gefolgt von 100 Nullen.', 'Pi (π) wurde auf über 100 Billionen Stellen berechnet!'],
        items: {
          'mp-item-1': { name: 'Rechenhilfe', description: 'Ein alter Abakus-Rechner' },
          'mp-item-2': { name: 'Geometrie-Set', description: 'Lineale, Zirkel und Winkelmesser' },
          'mp-item-3': { name: 'Pi-Symbol', description: 'Die geheimnisvolle Zahl π' },
          'mp-item-4': { name: 'Gleichungstafel', description: 'Berühmte mathematische Gleichungen' },
        },
        questions: {
          'mp-1': { question: 'Was ist 7 × 8?', options: ['54', '56', '58', '64'], hint: 'Denke daran als 7 Gruppen von 8.' },
          'mp-2': { question: 'Wie viele Seiten hat ein Sechseck?', options: ['5', '6', '7', '8'], hint: 'Das Präfix "Sechs" gibt dir einen Hinweis.' },
          'mp-3': { question: 'Was ist die erste Ziffer von Pi (π)?', options: ['1', '2', '3', '4'], hint: 'Pi ist ungefähr 3,14159...' },
          'mp-4': { question: 'Was ist die Quadratwurzel von 144?', options: ['10', '11', '12', '14'], hint: 'Diese Zahl mal sich selbst ergibt 144.' },
        },
      },
      'art-gallery': {
        name: 'Kunstgalerie',
        description: 'Erkunde Meisterwerke und lerne über berühmte Künstler!',
        clues: ['Die Mona Lisa hat keine sichtbaren Augenbrauen oder Wimpern.', 'Vincent van Gogh verkaufte zu Lebzeiten nur ein Gemälde.', 'Pablo Picasso konnte laut seiner Mutter zeichnen, bevor er laufen konnte.'],
        items: {
          'ag-item-1': { name: 'Mona Lisa', description: 'Das berühmteste Gemälde der Welt' },
          'ag-item-2': { name: 'Sternennacht', description: 'Ein wirbelndes Nachthimmel-Meisterwerk' },
          'ag-item-3': { name: 'Farbpalette', description: 'Die bunte Palette eines Künstlers' },
          'ag-item-4': { name: 'Skulptur', description: 'Eine klassische Marmorskulptur' },
        },
        questions: {
          'ag-1': { question: 'Wer malte die Mona Lisa?', options: ['Michelangelo', 'Leonardo da Vinci', 'Raffael', 'Donatello'], hint: 'Er war auch Erfinder und Wissenschaftler aus Italien.' },
          'ag-2': { question: 'Wer malte "Die Sternennacht"?', options: ['Claude Monet', 'Vincent van Gogh', 'Salvador Dalí', 'Pablo Picasso'], hint: 'Dieser niederländische Künstler schnitt sich einen Teil seines Ohrs ab.' },
          'ag-3': { question: 'Was sind die drei Grundfarben?', options: ['Rot, Grün, Blau', 'Rot, Gelb, Blau', 'Rot, Orange, Gelb', 'Blau, Grün, Gelb'], hint: 'Diese Farben können nicht durch Mischen anderer Farben erzeugt werden.' },
          'ag-4': { question: 'Wer schuf die berühmte David-Statue?', options: ['Leonardo da Vinci', 'Michelangelo', 'Donatello', 'Bernini'], hint: 'Er malte auch die Decke der Sixtinischen Kapelle.' },
        },
      },
      'geography': {
        name: 'Weltentdecker-Raum',
        description: 'Bereise die Welt und entdecke erstaunliche Orte!',
        clues: ['Es gibt 7 Kontinente und 5 Ozeane auf der Erde.', 'Der Amazonas-Regenwald produziert etwa 20% des Sauerstoffs der Welt.', 'Russland ist so groß, dass es 11 Zeitzonen umfasst!'],
        items: {
          'geo-item-1': { name: 'Weltglobus', description: 'Ein drehender Globus der Erde' },
          'geo-item-2': { name: 'Kompass', description: 'Ein Navigationskompass' },
          'geo-item-3': { name: 'Bergkarte', description: 'Karte der höchsten Gipfel der Welt' },
          'geo-item-4': { name: 'Ozeankarte', description: 'Karten der Weltmeere' },
        },
        questions: {
          'geo-1': { question: 'Wie viele Kontinente gibt es auf der Erde?', options: ['5', '6', '7', '8'], hint: 'Dazu gehören Afrika, Asien, Europa und mehr.' },
          'geo-2': { question: 'Welches ist der größte Ozean?', options: ['Atlantik', 'Indischer Ozean', 'Arktischer Ozean', 'Pazifik'], hint: 'Er bedeckt mehr Fläche als alles Land auf der Erde zusammen.' },
          'geo-3': { question: 'Was ist der höchste Berg der Welt?', options: ['K2', 'Mount Everest', 'Mont Blanc', 'Kilimandscharo'], hint: 'Er liegt im Himalaya zwischen Nepal und Tibet.' },
          'geo-4': { question: 'Welches Land hat die größte Bevölkerung?', options: ['Indien', 'USA', 'China', 'Indonesien'], hint: 'Stand 2023 hat dieses asiatische Land China überholt.' },
        },
      },
      'movies-cinema': {
        name: 'Kinosaal',
        description: 'Tritt ein in die magische Welt des Kinos!',
        clues: ['Der erste Film wurde 1888 gedreht und dauerte etwa 2 Sekunden.', 'Die Oscar-Statuette heißt offiziell Academy Award of Merit.', 'Walt Disney hält den Rekord für die meisten Oscar-Gewinne - 22 Auszeichnungen!'],
        items: {
          'mc-item-1': { name: 'Oscar-Statue', description: 'Ein goldener Academy Award' },
          'mc-item-2': { name: 'Filmrolle', description: 'Klassischer Kinofilm' },
          'mc-item-3': { name: 'Regiestuhl', description: 'Wo der Regisseur sitzt' },
          'mc-item-4': { name: 'Popcorn-Eimer', description: 'Der klassische Kino-Snack' },
        },
        questions: {
          'mc-1': { question: 'Wer erschuf Micky Maus?', options: ['Steven Spielberg', 'Walt Disney', 'George Lucas', 'Jim Henson'], hint: 'Er gründete auch einen berühmten Freizeitpark.' },
          'mc-2': { question: 'Was ist der erfolgreichste Film aller Zeiten?', options: ['Titanic', 'Avatar', 'Avengers: Endgame', 'Star Wars'], hint: 'Dieser Sci-Fi-Film wurde von James Cameron gedreht.' },
          'mc-3': { question: 'In welchem Jahr kam der erste Harry-Potter-Film heraus?', options: ['1999', '2000', '2001', '2002'], hint: 'Er wurde im Jahr nach dem neuen Jahrtausend veröffentlicht.' },
          'mc-4': { question: 'In welchem Animationsfilm geht es um einen Clownfisch namens Nemo?', options: ['Große Haie - Kleine Fische', 'Findet Nemo', 'Arielle die Meerjungfrau', 'Vaiana'], hint: 'Nemos Vater Marlin sucht im Ozean nach ihm.' },
        },
      },
      'technology': {
        name: 'Technik-Labor',
        description: 'Erkunde die hochmoderne Welt der Technologie und Gadgets!',
        clues: ['Das erste Smartphone war der IBM Simon, veröffentlicht 1994.', 'Das Internet wurde 1989 von Tim Berners-Lee erfunden.', 'Das erste Videospiel war "Pong", erstellt 1972.'],
        items: {
          'tech-item-1': { name: 'Smartphone', description: 'Das neueste Smartphone-Modell' },
          'tech-item-2': { name: 'Roboter', description: 'Ein freundlicher Roboter-Assistent' },
          'tech-item-3': { name: 'VR-Brille', description: 'Virtual-Reality-Brille' },
          'tech-item-4': { name: 'Spielcontroller', description: 'Ein Gaming-Controller' },
        },
        questions: {
          'tech-1': { question: 'Wofür steht "www" in einer Webadresse?', options: ['World Wide Web', 'Western World Web', 'World Web Wide', 'Web World Wide'], hint: 'Es wurde von Tim Berners-Lee erfunden.' },
          'tech-2': { question: 'Wofür steht KI?', options: ['Kontrollierte Intelligenz', 'Künstliche Intelligenz', 'Kern-Internet', 'Konfigurierte Information'], hint: 'Es bezieht sich auf Maschinen, die denken und lernen können.' },
          'tech-3': { question: 'Wofür steht VR?', options: ['Video Recording', 'Virtuelle Realität', 'Visuelle Wiedergabe', 'Spracherkennung'], hint: 'Man trägt spezielle Brillen, um es zu erleben.' },
          'tech-4': { question: 'Was war das erste kommerziell erfolgreiche Videospiel?', options: ['Pac-Man', 'Pong', 'Space Invaders', 'Tetris'], hint: 'Es ist ein einfaches tennisähnliches Spiel von 1972.' },
        },
      },
    },
  },
};

export function getTranslation(language: Language) {
  return translations[language];
}
