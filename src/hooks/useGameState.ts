import { useState, useEffect, useCallback } from 'react';
import { Game, createInitialGame, GAME_CONFIG } from '../types/game';
import { processRoll, transitionToNewGame, validateGameState } from '../utils/gameLogic';
import { saveGameState, loadGameState, clearGameState, setupStorageSync } from '../utils/storage';

export const useGameState = () => {
  const [game, setGame] = useState<Game>(createInitialGame());
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load initial state from localStorage
  useEffect(() => {
    const savedGame = loadGameState();
    if (savedGame) {
      setGame(savedGame);
    }
  }, []);

  // Setup cross-tab synchronization
  useEffect(() => {
    const cleanup = setupStorageSync((newGame) => {
      if (newGame) {
        setGame(newGame);
      }
    });
    return cleanup;
  }, []);

  // Save state whenever game changes
  useEffect(() => {
    if (validateGameState(game)) {
      saveGameState(game);
    }
  }, [game]);

  // Roll die function
  const rollDie = useCallback(async (): Promise<void> => {
    if (game.gameState !== 'WAITING_FOR_ROLL' && game.gameState !== 'NEW_GAME') {
      setError('Cannot roll die in current game state');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Simulate animation delay
      await new Promise(resolve => setTimeout(resolve, GAME_CONFIG.ANIMATION_DURATION));
      
      // Generate random roll
      const rolledValue = Math.floor(Math.random() * GAME_CONFIG.DICE_SIDES) + 1;
      
      // Process the roll
      const updatedGame = processRoll(game, rolledValue);
      setGame(updatedGame);
      
      // If game is over, automatically start new game after celebration
      if (updatedGame.gameState === 'GAME_OVER') {
        setTimeout(() => {
          setGame(transitionToNewGame(updatedGame));
        }, GAME_CONFIG.CELEBRATION_DURATION);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to roll die');
    } finally {
      setIsLoading(false);
    }
  }, [game]);

  // Start new game function
  const startNewGame = useCallback((): void => {
    setError(null);
    setGame(transitionToNewGame(game));
  }, [game]);

  // Clear all data function
  const clearAllData = useCallback((): void => {
    setError(null);
    clearGameState();
    setGame(createInitialGame());
  }, []);

  // Dismiss error function
  const dismissError = useCallback((): void => {
    setError(null);
  }, []);

  return {
    // Game state
    gameNumber: game.gameNumber,
    currentPlayer: game.currentPlayer,
    gameState: game.gameState,
    players: game.players,
    dieValue: game.dieValue,
    
    // Actions
    rollDie,
    startNewGame,
    clearAllData,
    dismissError,
    
    // UI state
    isLoading,
    error,
  };
};
