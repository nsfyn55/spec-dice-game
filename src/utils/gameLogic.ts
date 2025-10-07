import { Game, Player, GAME_CONFIG } from '../types/game';

// Dice rolling utilities
export const rollDie = (): number => {
  return Math.floor(Math.random() * GAME_CONFIG.DICE_SIDES) + 1;
};

// Win condition detection
export const checkWinCondition = (player: Player, rolledValue: number): boolean => {
  return player.previousRoll === rolledValue;
};

// Game state management
export const updatePlayerRoll = (players: Player[], playerId: number, rolledValue: number): Player[] => {
  return players.map(player => 
    player.id === playerId 
      ? { ...player, previousRoll: rolledValue }
      : player
  );
};

export const markPlayerAsWinner = (players: Player[], playerId: number): Player[] => {
  return players.map(player => 
    player.id === playerId 
      ? { ...player, isWinner: true, totalWins: player.totalWins + 1 }
      : player
  );
};

export const resetPlayerWinState = (players: Player[]): Player[] => {
  return players.map(player => ({
    ...player,
    previousRoll: null,
    isWinner: false,
  }));
};

export const getNextPlayer = (currentPlayer: number): number => {
  return currentPlayer === 1 ? 2 : 1;
};

export const incrementGameNumber = (gameNumber: number): number => {
  return gameNumber + 1;
};

// Game state transitions
export const transitionToWaitingForRoll = (game: Game): Game => ({
  ...game,
  gameState: 'WAITING_FOR_ROLL',
});

export const transitionToGameOver = (game: Game): Game => ({
  ...game,
  gameState: 'GAME_OVER',
});

export const transitionToNewGame = (game: Game): Game => ({
  ...game,
  gameNumber: incrementGameNumber(game.gameNumber),
  gameState: 'NEW_GAME',
  currentPlayer: 1,
  players: resetPlayerWinState(game.players),
  dieValue: null,
});

// Game logic orchestrator
export const processRoll = (game: Game, rolledValue: number): Game => {
  const currentPlayer = game.players.find(p => p.id === game.currentPlayer);
  if (!currentPlayer) {
    throw new Error('Current player not found');
  }

  // Check for win condition
  const isWinner = checkWinCondition(currentPlayer, rolledValue);
  
  // Update player with new roll
  let updatedPlayers = updatePlayerRoll(game.players, game.currentPlayer, rolledValue);
  
  if (isWinner) {
    // Mark player as winner and increment win count
    updatedPlayers = markPlayerAsWinner(updatedPlayers, game.currentPlayer);
    
    return {
      ...game,
      players: updatedPlayers,
      dieValue: rolledValue,
      gameState: 'GAME_OVER',
    };
  } else {
    // Continue game with next player
    return {
      ...game,
      players: updatedPlayers,
      dieValue: rolledValue,
      currentPlayer: getNextPlayer(game.currentPlayer),
      gameState: 'WAITING_FOR_ROLL',
    };
  }
};

// Validation utilities
export const validateGameState = (game: Game): boolean => {
  return (
    game.gameNumber > 0 &&
    game.currentPlayer >= 1 &&
    game.currentPlayer <= GAME_CONFIG.PLAYER_COUNT &&
    game.players.length === GAME_CONFIG.PLAYER_COUNT &&
    ['WAITING_FOR_ROLL', 'GAME_OVER', 'NEW_GAME'].includes(game.gameState)
  );
};

export const validatePlayer = (player: Player): boolean => {
  return (
    player.id >= 1 &&
    player.id <= GAME_CONFIG.PLAYER_COUNT &&
    player.name.length > 0 &&
    player.totalWins >= 0 &&
    (player.previousRoll === null || (player.previousRoll >= 1 && player.previousRoll <= GAME_CONFIG.DICE_SIDES))
  );
};

// Error handling
export const createErrorResponse = (error: string, userMessage: string) => ({
  success: false as const,
  error,
  user_message: userMessage,
});

// Success response helpers
export const createSuccessResponse = <T>(data: T) => ({
  success: true as const,
  ...data,
});
