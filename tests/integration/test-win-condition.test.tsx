import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, beforeEach } from '@jest/globals';

// These will be imported from the actual implementation
import GameBoard from '../../src/components/GameBoard';
import WinnerCelebration from '../../src/components/WinnerCelebration';
import { useGameState } from '../../src/hooks/useGameState';

// Mock the hooks and components that will be implemented
jest.mock('../../src/hooks/useGameState');
jest.mock('../../src/components/GameBoard');
jest.mock('../../src/components/WinnerCelebration');

describe('Win Condition Integration Tests', () => {
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
  });

  describe('Win Detection', () => {
    it('should detect when player rolls same number twice in a row', async () => {
      const mockRollDie = jest.fn().mockResolvedValue({
        success: true,
        playerId: 1,
        rolledValue: 4,
        isWinner: true,
        gameState: 'GAME_OVER',
        nextPlayer: 1
      });

      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 1,
        gameState: 'WAITING_FOR_ROLL',
        players: [
          { id: 1, name: 'Player 1', previousRoll: 4, isWinner: false, totalWins: 0 },
          { id: 2, name: 'Player 2', previousRoll: 3, isWinner: false, totalWins: 0 }
        ],
        dieValue: null,
        rollDie: mockRollDie,
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      render(<GameBoard />);

      // Click roll button
      const rollButton = screen.getByRole('button', { name: /roll die/i });
      fireEvent.click(rollButton);

      // Wait for win detection
      await waitFor(() => {
        expect(mockRollDie).toHaveBeenCalledTimes(1);
      });

      // Update mock to reflect win state
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 1,
        gameState: 'GAME_OVER',
        players: [
          { id: 1, name: 'Player 1', previousRoll: 4, isWinner: true, totalWins: 1 },
          { id: 2, name: 'Player 2', previousRoll: 3, isWinner: false, totalWins: 0 }
        ],
        dieValue: 4,
        rollDie: mockRollDie,
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      // Re-render with win state
      render(<GameBoard />);

      // Verify win condition is displayed
      expect(screen.getByText('🎉 Player 1 wins! (rolled 4 twice in a row)')).toBeInTheDocument();
      expect(screen.getByText('Game Over')).toBeInTheDocument();
    });

    it('should not detect win on first roll', () => {
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 1,
        gameState: 'WAITING_FOR_ROLL',
        players: [
          { id: 1, name: 'Player 1', previousRoll: null, isWinner: false, totalWins: 0 },
          { id: 2, name: 'Player 2', previousRoll: null, isWinner: false, totalWins: 0 }
        ],
        dieValue: 4,
        rollDie: jest.fn(),
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      render(<GameBoard />);

      // First roll should not trigger win
      expect(screen.queryByText(/wins/i)).not.toBeInTheDocument();
      expect(screen.getByText('Game 1 - Player 2\'s turn')).toBeInTheDocument();
    });

    it('should not detect win when different numbers are rolled', () => {
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 1,
        gameState: 'WAITING_FOR_ROLL',
        players: [
          { id: 1, name: 'Player 1', previousRoll: 4, isWinner: false, totalWins: 0 },
          { id: 2, name: 'Player 2', previousRoll: 3, isWinner: false, totalWins: 0 }
        ],
        dieValue: 2, // Different from previous roll (4)
        rollDie: jest.fn(),
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      render(<GameBoard />);

      // Different numbers should not trigger win
      expect(screen.queryByText(/wins/i)).not.toBeInTheDocument();
      expect(screen.getByText('Game 1 - Player 2\'s turn')).toBeInTheDocument();
    });
  });

  describe('Winner Celebration', () => {
    it('should show celebration animation when player wins', () => {
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 1,
        gameState: 'GAME_OVER',
        players: [
          { id: 1, name: 'Player 1', previousRoll: 4, isWinner: true, totalWins: 1 },
          { id: 2, name: 'Player 2', previousRoll: 3, isWinner: false, totalWins: 0 }
        ],
        dieValue: 4,
        rollDie: jest.fn(),
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      render(<WinnerCelebration />);

      // Verify celebration is displayed
      expect(screen.getByText('🎉 Congratulations Player 1!')).toBeInTheDocument();
      expect(screen.getByText('You rolled 4 twice in a row!')).toBeInTheDocument();
      expect(screen.getByText('Starting new game...')).toBeInTheDocument();
    });

    it('should display correct win message for different numbers', () => {
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 2,
        currentPlayer: 2,
        gameState: 'GAME_OVER',
        players: [
          { id: 1, name: 'Player 1', previousRoll: 3, isWinner: false, totalWins: 0 },
          { id: 2, name: 'Player 2', previousRoll: 6, isWinner: true, totalWins: 1 }
        ],
        dieValue: 6,
        rollDie: jest.fn(),
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      render(<WinnerCelebration />);

      // Verify correct win message
      expect(screen.getByText('🎉 Congratulations Player 2!')).toBeInTheDocument();
      expect(screen.getByText('You rolled 6 twice in a row!')).toBeInTheDocument();
    });

    it('should show confetti animation during celebration', () => {
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 1,
        gameState: 'GAME_OVER',
        players: [
          { id: 1, name: 'Player 1', previousRoll: 4, isWinner: true, totalWins: 1 },
          { id: 2, name: 'Player 2', previousRoll: 3, isWinner: false, totalWins: 0 }
        ],
        dieValue: 4,
        rollDie: jest.fn(),
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      render(<WinnerCelebration />);

      // Verify confetti animation elements
      expect(screen.getByTestId('confetti-container')).toBeInTheDocument();
      expect(screen.getByTestId('celebration-message')).toBeInTheDocument();
    });
  });

  describe('Win Statistics', () => {
    it('should update win count correctly', () => {
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 3,
        currentPlayer: 1,
        gameState: 'WAITING_FOR_ROLL',
        players: [
          { id: 1, name: 'Player 1', previousRoll: null, isWinner: false, totalWins: 2 },
          { id: 2, name: 'Player 2', previousRoll: null, isWinner: false, totalWins: 0 }
        ],
        dieValue: null,
        rollDie: jest.fn(),
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      render(<GameBoard />);

      // Verify win counts are displayed correctly
      expect(screen.getByText('Player 1 - Wins: 2')).toBeInTheDocument();
      expect(screen.getByText('Player 2 - Wins: 0')).toBeInTheDocument();
    });

    it('should show current game number', () => {
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 5,
        currentPlayer: 2,
        gameState: 'WAITING_FOR_ROLL',
        players: [
          { id: 1, name: 'Player 1', previousRoll: null, isWinner: false, totalWins: 2 },
          { id: 2, name: 'Player 2', previousRoll: null, isWinner: false, totalWins: 2 }
        ],
        dieValue: null,
        rollDie: jest.fn(),
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      render(<GameBoard />);

      // Verify game number is displayed
      expect(screen.getByText('Game 5 - Player 2\'s turn')).toBeInTheDocument();
    });
  });

  describe('Game State Transitions', () => {
    it('should transition from WAITING_FOR_ROLL to GAME_OVER on win', () => {
      const { rerender } = render(<GameBoard />);

      // Initial state
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 1,
        gameState: 'WAITING_FOR_ROLL',
        players: [
          { id: 1, name: 'Player 1', previousRoll: 4, isWinner: false, totalWins: 0 },
          { id: 2, name: 'Player 2', previousRoll: 3, isWinner: false, totalWins: 0 }
        ],
        dieValue: null,
        rollDie: jest.fn(),
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      rerender(<GameBoard />);
      expect(screen.getByText('Game 1 - Player 1\'s turn')).toBeInTheDocument();

      // After win
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 1,
        gameState: 'GAME_OVER',
        players: [
          { id: 1, name: 'Player 1', previousRoll: 4, isWinner: true, totalWins: 1 },
          { id: 2, name: 'Player 2', previousRoll: 3, isWinner: false, totalWins: 0 }
        ],
        dieValue: 4,
        rollDie: jest.fn(),
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      rerender(<GameBoard />);
      expect(screen.getByText('Game Over')).toBeInTheDocument();
      expect(screen.getByText('🎉 Player 1 wins!')).toBeInTheDocument();
    });

    it('should transition from GAME_OVER to NEW_GAME automatically', async () => {
      const mockStartNewGame = jest.fn();

      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 1,
        gameState: 'GAME_OVER',
        players: [
          { id: 1, name: 'Player 1', previousRoll: 4, isWinner: true, totalWins: 1 },
          { id: 2, name: 'Player 2', previousRoll: 3, isWinner: false, totalWins: 0 }
        ],
        dieValue: 4,
        rollDie: jest.fn(),
        startNewGame: mockStartNewGame,
        isLoading: false,
        error: null
      });

      render(<GameBoard />);

      // Wait for automatic new game start
      await waitFor(() => {
        expect(mockStartNewGame).toHaveBeenCalledTimes(1);
      }, { timeout: 3000 });

      // Update mock to reflect new game state
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 2,
        currentPlayer: 1,
        gameState: 'NEW_GAME',
        players: [
          { id: 1, name: 'Player 1', previousRoll: null, isWinner: false, totalWins: 1 },
          { id: 2, name: 'Player 2', previousRoll: null, isWinner: false, totalWins: 0 }
        ],
        dieValue: null,
        rollDie: jest.fn(),
        startNewGame: mockStartNewGame,
        isLoading: false,
        error: null
      });

      // Re-render with new game state
      render(<GameBoard />);
      expect(screen.getByText('Game 2 - Player 1\'s turn')).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('should handle multiple consecutive wins correctly', () => {
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 10,
        currentPlayer: 1,
        gameState: 'WAITING_FOR_ROLL',
        players: [
          { id: 1, name: 'Player 1', previousRoll: null, isWinner: false, totalWins: 7 },
          { id: 2, name: 'Player 2', previousRoll: null, isWinner: false, totalWins: 2 }
        ],
        dieValue: null,
        rollDie: jest.fn(),
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      render(<GameBoard />);

      // Verify high win counts are handled correctly
      expect(screen.getByText('Player 1 - Wins: 7')).toBeInTheDocument();
      expect(screen.getByText('Player 2 - Wins: 2')).toBeInTheDocument();
      expect(screen.getByText('Game 10 - Player 1\'s turn')).toBeInTheDocument();
    });

    it('should reset player win states for new game', () => {
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 2,
        currentPlayer: 1,
        gameState: 'NEW_GAME',
        players: [
          { id: 1, name: 'Player 1', previousRoll: null, isWinner: false, totalWins: 1 },
          { id: 2, name: 'Player 2', previousRoll: null, isWinner: false, totalWins: 0 }
        ],
        dieValue: null,
        rollDie: jest.fn(),
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      render(<GameBoard />);

      // Verify players are reset for new game
      expect(screen.getByText('Previous roll: None')).toBeInTheDocument();
      expect(screen.getAllByText('Previous roll: None')).toHaveLength(2);
      expect(screen.queryByText(/wins/i)).not.toBeInTheDocument();
    });
  });
});

