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
    },
  },
};

export function getTranslation(language: Language) {
  return translations[language];
}
