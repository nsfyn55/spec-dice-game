import { Game } from '../types/game';

const STORAGE_KEY = 'dice-rolling-game-state';

// localStorage utilities
export const saveGameState = (game: Game): void => {
  try {
    const serializedState = JSON.stringify(game);
    localStorage.setItem(STORAGE_KEY, serializedState);
  } catch (error) {
    console.error('Failed to save game state:', error);
    throw new Error('Failed to save game state to localStorage');
  }
};

export const loadGameState = (): Game | null => {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEY);
    if (!serializedState) {
      return null;
    }

    const game = JSON.parse(serializedState) as Game;

    // Validate the loaded state
    if (!isValidGameState(game)) {
      console.warn('Invalid game state found in localStorage, clearing...');
      clearGameState();
      return null;
    }

    return game;
  } catch (error) {
    console.error('Failed to load game state:', error);
    clearGameState();
    return null;
  }
};

export const clearGameState = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear game state:', error);
  }
};

// Validation for loaded state
const isValidGameState = (game: any): game is Game => {
  return (
    game &&
    typeof game === 'object' &&
    typeof game.gameNumber === 'number' &&
    game.gameNumber > 0 &&
    typeof game.currentPlayer === 'number' &&
    game.currentPlayer >= 1 &&
    game.currentPlayer <= 2 &&
    typeof game.gameState === 'string' &&
    ['WAITING_FOR_ROLL', 'GAME_OVER', 'NEW_GAME'].includes(game.gameState) &&
    Array.isArray(game.players) &&
    game.players.length === 2 &&
    game.players.every((player: any) => 
      player &&
      typeof player.id === 'number' &&
      typeof player.name === 'string' &&
      typeof player.totalWins === 'number' &&
      typeof player.isWinner === 'boolean' &&
      (player.previousRoll === null || typeof player.previousRoll === 'number')
    ) &&
    (game.dieValue === null || typeof game.dieValue === 'number')
  );
};

// Storage event handling for cross-tab synchronization
export const setupStorageSync = (onStateChange: (game: Game | null) => void): (() => void) => {
  const handleStorageChange = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      if (event.newValue === null) {
        onStateChange(null);
      } else {
        try {
          const game = JSON.parse(event.newValue) as Game;
          if (isValidGameState(game)) {
            onStateChange(game);
          }
        } catch (error) {
          console.error('Failed to parse storage event:', error);
        }
      }
    }
  };

  window.addEventListener('storage', handleStorageChange);
  
  // Return cleanup function
  return () => {
    window.removeEventListener('storage', handleStorageChange);
  };
};
