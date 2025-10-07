import { Game, RollResponse, StatusResponse, NewGameResponse, SaveResponse, LoadResponse, PlayerStatus, createSuccessResponse, createInitialGame } from '../types/game';
import { processRoll, transitionToNewGame } from '../utils/gameLogic';
import { saveGameState as saveToStorage, loadGameState as loadFromStorage } from '../utils/storage';

// Global game state for API
let currentGame: Game | null = null;

// Initialize game if needed
const ensureGameInitialized = (): Game => {
  if (!currentGame) {
    currentGame = loadFromStorage() || {
      gameNumber: 1,
      gameState: 'NEW_GAME',
      currentPlayer: 1,
      players: [
        { id: 1, name: 'Player 1', previousRoll: null, isWinner: false, totalWins: 0 },
        { id: 2, name: 'Player 2', previousRoll: null, isWinner: false, totalWins: 0 },
      ],
      dieValue: null,
    };
  }
  return currentGame;
};

// API functions that match the contract tests
export const rollDie = async (): Promise<RollResponse> => {
  try {
    const game = ensureGameInitialized();
    
    if (game.gameState !== 'WAITING_FOR_ROLL' && game.gameState !== 'NEW_GAME') {
      throw new Error('Cannot roll die in current game state');
    }

    // Generate random roll
    const rolledValue = Math.floor(Math.random() * 6) + 1;
    
    // Process the roll
    const updatedGame = processRoll(game, rolledValue);
    currentGame = updatedGame;
    
    // Save state
    saveToStorage(updatedGame);
    
    const currentPlayer = updatedGame.players.find(p => p.id === updatedGame.currentPlayer);
    const nextPlayer = updatedGame.currentPlayer === 1 ? 2 : 1;
    
    return createSuccessResponse({
      player_id: updatedGame.currentPlayer,
      player_name: currentPlayer?.name || `Player ${updatedGame.currentPlayer}`,
      rolled_value: rolledValue,
      is_winner: updatedGame.gameState === 'GAME_OVER',
      game_state: updatedGame.gameState,
      next_player: nextPlayer,
      game_number: updatedGame.gameNumber,
      animation_duration: 2000,
    });
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      user_message: 'Failed to roll die. Please try again.',
      player_id: 0,
      player_name: 'Unknown Player',
      rolled_value: 0,
      game_state: 'WAITING_FOR_ROLL' as const,
      is_winner: false,
      next_player: 1,
      game_number: 1,
      animation_duration: 0,
    } as RollResponse;
  }
};

export const getGameStatus = async (): Promise<StatusResponse> => {
  try {
    const game = ensureGameInitialized();
    
    const playerStatuses: PlayerStatus[] = game.players.map(player => ({
      id: player.id,
      name: player.name,
      previous_roll: player.previousRoll,
      is_winner: player.isWinner,
      total_wins: player.totalWins,
    }));
    
    return createSuccessResponse({
      game_number: game.gameNumber,
      game_state: game.gameState,
      current_player: game.currentPlayer,
      players: playerStatuses,
    });
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      user_message: 'Failed to get game status. Please refresh the page.',
      game_number: 1,
      game_state: 'WAITING_FOR_ROLL' as const,
      current_player: 1,
      players: [],
    } as StatusResponse;
  }
};

export const startNewGame = async (): Promise<NewGameResponse> => {
  try {
    const game = ensureGameInitialized();
    const newGame = transitionToNewGame(game);
    // Transition to waiting for roll after new game
    newGame.gameState = 'WAITING_FOR_ROLL';
    currentGame = newGame;
    
    saveToStorage(newGame);
    
    return createSuccessResponse({
      message: 'New game started successfully',
      game_number: newGame.gameNumber,
      current_player: newGame.currentPlayer,
    });
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      user_message: 'Failed to start new game. Please try again.',
      message: 'Failed to start new game',
      game_number: 1,
      current_player: 1,
    } as NewGameResponse;
  }
};

export const saveGameState = async (state: Game): Promise<SaveResponse> => {
  try {
    saveToStorage(state);
    currentGame = state;
    
    return createSuccessResponse({
      message: 'Game state saved successfully',
    });
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      user_message: 'Failed to save game state.',
      message: 'Failed to save game state',
    } as SaveResponse;
  }
};

export const loadGameState = async (): Promise<LoadResponse> => {
  try {
    // Force reload from storage, ignoring cached state
    const game = loadFromStorage();
    
    if (!game) {
      return {
        success: false,
        error: 'No saved game state found',
        user_message: 'No saved game found. Starting a new game.',
        game_state: createInitialGame(),
      } as LoadResponse;
    }
    
    // Update the global state
    currentGame = game;
    
    return createSuccessResponse({
      game_state: game,
    });
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      user_message: 'Failed to load game state.',
      game_state: createInitialGame(),
    } as LoadResponse;
  }
};

// Reset global state for testing
export const resetGlobalState = (): void => {
  currentGame = null;
  // Don't clear localStorage here - let the test control that
};

// Export the API object that contract tests expect
export const gameAPI = {
  rollDie,
  getGameStatus,
  startNewGame,
  saveGameState,
  loadGameState,
  resetGlobalState,
};
