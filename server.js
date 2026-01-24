const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');
const { Server } = require('socket.io');

const dev = process.env.NODE_ENV !== 'production';
const hostname = process.env.HOSTNAME || 'localhost';
const port = parseInt(process.env.PORT || '3000', 10);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

// In-memory game sessions storage
const gameSessions = new Map();
const playerSockets = new Map();

// Generate a random 6-character game code
function generateGameCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

// Shuffle array
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Room order for each player (randomized)
const roomIds = ['seven-wonders', 'world-cup', 'space-travel', 'maths-logic', 'science-physics'];

// Get the actual room index from player's randomized order
function getActualRoomIndex(player) {
  return player.roomOrder[player.currentRoomIndex] ?? player.currentRoomIndex;
}

// Find other players in the same actual room
function getPlayersInSameRoom(session, player) {
  const playerActualRoom = getActualRoomIndex(player);
  return session.players.filter(p => 
    p.id !== player.id && 
    p.isAlive && 
    getActualRoomIndex(p) === playerActualRoom
  );
}

app.prepare().then(() => {
  const httpServer = createServer((req, res) => {
    const parsedUrl = parse(req.url, true);
    handle(req, res, parsedUrl);
  });

  const io = new Server(httpServer, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });

  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    // Create a new game session
    socket.on('create-game', ({ playerName, playerColor }) => {
      const gameCode = generateGameCode();
      const playerId = socket.id;
      
      const session = {
        code: gameCode,
        hostId: playerId,
        players: [{
          id: playerId,
          socketId: socket.id,
          name: playerName,
          color: playerColor,
          position: { x: 15, y: 70 },
          currentRoomIndex: 0,
          roomOrder: shuffleArray([0, 1, 2, 3, 4]), // Random room order
          score: 0,
          wrongAnswers: 0,
          isAlive: true,
          completedItems: [],
          isReady: true,
          hasCompletedCurrentRoom: false,
        }],
        status: 'waiting', // waiting, playing, finished
        createdAt: Date.now(),
        maxPlayers: 4,
        minPlayers: 1,
      };

      gameSessions.set(gameCode, session);
      playerSockets.set(socket.id, gameCode);
      socket.join(gameCode);

      socket.emit('game-created', {
        gameCode,
        session,
        playerId,
      });

      console.log(`Game created: ${gameCode} by ${playerName}`);
    });

    // Join an existing game
    socket.on('join-game', ({ gameCode, playerName, playerColor }) => {
      const session = gameSessions.get(gameCode.toUpperCase());

      if (!session) {
        socket.emit('join-error', { message: 'Game not found. Check the code and try again.' });
        return;
      }

      if (session.status !== 'waiting') {
        socket.emit('join-error', { message: 'Game has already started.' });
        return;
      }

      if (session.players.length >= session.maxPlayers) {
        socket.emit('join-error', { message: 'Game is full (max 4 players).' });
        return;
      }

      // Check if color is taken
      const colorTaken = session.players.some(p => p.color === playerColor);
      if (colorTaken) {
        socket.emit('join-error', { message: 'Color already taken. Choose a different color.' });
        return;
      }

      const playerId = socket.id;
      const newPlayer = {
        id: playerId,
        socketId: socket.id,
        name: playerName,
        color: playerColor,
        position: { x: 15 + session.players.length * 10, y: 70 },
        currentRoomIndex: 0,
        roomOrder: shuffleArray([0, 1, 2, 3, 4]), // Each player gets random room order
        score: 0,
        wrongAnswers: 0,
        isAlive: true,
        completedItems: [],
        isReady: false,
        hasCompletedCurrentRoom: false,
      };

      session.players.push(newPlayer);
      playerSockets.set(socket.id, gameCode);
      socket.join(gameCode);

      socket.emit('game-joined', {
        gameCode,
        session,
        playerId,
      });

      // Notify all players in the session
      io.to(gameCode).emit('player-joined', {
        player: newPlayer,
        session,
      });

      console.log(`${playerName} joined game: ${gameCode}`);
    });

    // Player ready toggle
    socket.on('player-ready', ({ gameCode }) => {
      const session = gameSessions.get(gameCode);
      if (!session) return;

      const player = session.players.find(p => p.socketId === socket.id);
      if (player) {
        player.isReady = !player.isReady;
        io.to(gameCode).emit('session-updated', { session });
      }
    });

    // Start the game (host only)
    socket.on('start-game', ({ gameCode }) => {
      const session = gameSessions.get(gameCode);
      if (!session) return;

      if (session.hostId !== socket.id) {
        socket.emit('error', { message: 'Only the host can start the game.' });
        return;
      }

      if (session.players.length < session.minPlayers) {
        socket.emit('error', { message: `Need at least ${session.minPlayers} player(s) to start.` });
        return;
      }

      const allReady = session.players.every(p => p.isReady);
      if (!allReady) {
        socket.emit('error', { message: 'All players must be ready to start.' });
        return;
      }

      session.status = 'playing';
      session.startedAt = Date.now();

      io.to(gameCode).emit('game-started', { session });
      console.log(`Game started: ${gameCode}`);
    });

    // Player movement
    socket.on('player-move', ({ gameCode, position, direction }) => {
      const session = gameSessions.get(gameCode);
      if (!session || session.status !== 'playing') return;

      const player = session.players.find(p => p.socketId === socket.id);
      if (player && player.isAlive) {
        player.position = position;
        player.direction = direction;

        // Broadcast to other players in the same room
        socket.to(gameCode).emit('player-moved', {
          playerId: player.id,
          position,
          direction,
        });
      }
    });

    // Player completed an item
    socket.on('item-completed', ({ gameCode, itemId, score }) => {
      const session = gameSessions.get(gameCode);
      if (!session) return;

      const player = session.players.find(p => p.socketId === socket.id);
      if (player) {
        if (!player.completedItems.includes(itemId)) {
          player.completedItems.push(itemId);
        }
        player.score = score;

        io.to(gameCode).emit('session-updated', { session });
      }
    });

    // Player answered wrong
    socket.on('wrong-answer', ({ gameCode, wrongAnswers }) => {
      const session = gameSessions.get(gameCode);
      if (!session) return;

      const player = session.players.find(p => p.socketId === socket.id);
      if (player) {
        player.wrongAnswers = wrongAnswers;

        if (wrongAnswers >= 3) {
          player.isAlive = false;
          io.to(gameCode).emit('player-ejected', {
            playerId: player.id,
            playerName: player.name,
            reason: 'wrong_answers',
            message: `${player.name} was ejected! Too many wrong answers.`,
          });
        }

        io.to(gameCode).emit('session-updated', { session });
      }
    });

    // Player completed a room - COMPETITIVE MECHANIC
    socket.on('room-completed', ({ gameCode, nextRoomIndex }) => {
      const session = gameSessions.get(gameCode);
      if (!session) return;

      const player = session.players.find(p => p.socketId === socket.id);
      if (!player || !player.isAlive) return;

      // Get other players in the same actual room
      const playersInSameRoom = getPlayersInSameRoom(session, player);

      // If there are other players in the same room, they get ejected!
      if (playersInSameRoom.length > 0) {
        console.log(`${player.name} completed room first! Ejecting ${playersInSameRoom.length} other player(s)`);
        
        playersInSameRoom.forEach(otherPlayer => {
          otherPlayer.isAlive = false;
          
          // Notify the ejected player specifically
          io.to(otherPlayer.socketId).emit('room-competition-lost', {
            winnerId: player.id,
            winnerName: player.name,
            message: `${player.name} completed the room first! You've been ejected!`,
          });

          // Notify everyone about the ejection
          io.to(gameCode).emit('player-ejected', {
            playerId: otherPlayer.id,
            playerName: otherPlayer.name,
            reason: 'room_competition',
            winnerId: player.id,
            winnerName: player.name,
            message: `${otherPlayer.name} was ejected! ${player.name} completed the room first!`,
          });
        });
      }

      // Update the winning player
      player.currentRoomIndex = nextRoomIndex;
      player.completedItems = [];
      player.position = { x: 15, y: 70 };
      player.hasCompletedCurrentRoom = false;

      // Check if player finished all rooms
      if (nextRoomIndex >= 5) {
        io.to(gameCode).emit('player-finished', {
          playerId: player.id,
          playerName: player.name,
          score: player.score,
        });

        // Check if game is over (all players either finished or ejected)
        const activePlayers = session.players.filter(p => p.isAlive);
        if (activePlayers.every(p => p.currentRoomIndex >= 5)) {
          session.status = 'finished';
          io.to(gameCode).emit('game-finished', {
            session,
            winners: activePlayers.map(p => ({ id: p.id, name: p.name, score: p.score })),
          });
        }
      }

      // Notify the winner
      socket.emit('room-completion-confirmed', {
        nextRoomIndex,
        ejectedCount: playersInSameRoom.length,
        ejectedPlayers: playersInSameRoom.map(p => ({ id: p.id, name: p.name })),
      });

      io.to(gameCode).emit('session-updated', { session });
    });

    // Get current session state
    socket.on('get-session', ({ gameCode }) => {
      const session = gameSessions.get(gameCode);
      if (session) {
        socket.emit('session-updated', { session });
      }
    });

    // Chat message
    socket.on('chat-message', ({ gameCode, message }) => {
      const session = gameSessions.get(gameCode);
      if (!session) return;

      const player = session.players.find(p => p.socketId === socket.id);
      if (player) {
        io.to(gameCode).emit('chat-message', {
          playerId: player.id,
          playerName: player.name,
          playerColor: player.color,
          message,
          timestamp: Date.now(),
        });
      }
    });

    // Disconnect handling
    socket.on('disconnect', () => {
      const gameCode = playerSockets.get(socket.id);
      if (gameCode) {
        const session = gameSessions.get(gameCode);
        if (session) {
          const playerIndex = session.players.findIndex(p => p.socketId === socket.id);
          if (playerIndex !== -1) {
            const player = session.players[playerIndex];
            session.players.splice(playerIndex, 1);

            // If host left, assign new host
            if (session.hostId === socket.id && session.players.length > 0) {
              session.hostId = session.players[0].id;
            }

            io.to(gameCode).emit('player-left', {
              playerId: player.id,
              playerName: player.name,
              session,
            });

            // Clean up empty sessions
            if (session.players.length === 0) {
              gameSessions.delete(gameCode);
              console.log(`Game session deleted: ${gameCode}`);
            }
          }
        }
        playerSockets.delete(socket.id);
      }
      console.log('Client disconnected:', socket.id);
    });
  });

  httpServer.listen(port, () => {
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});
