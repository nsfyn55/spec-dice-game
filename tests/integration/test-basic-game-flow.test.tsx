import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, beforeEach } from '@jest/globals';

// These will be imported from the actual implementation
import GameBoard from '../../src/components/GameBoard';
import { useGameState } from '../../src/hooks/useGameState';

// Mock the hooks that will be implemented
jest.mock('../../src/hooks/useGameState');

describe('Basic Game Flow Integration Tests', () => {
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
  });

  describe('Game Initialization', () => {
    it('should display initial game state correctly', () => {
      // Mock the useGameState hook to return initial state
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 1,
        gameState: 'WAITING_FOR_ROLL',
        players: [
          { id: 1, name: 'Player 1', previousRoll: null, isWinner: false, totalWins: 0 },
          { id: 2, name: 'Player 2', previousRoll: null, isWinner: false, totalWins: 0 }
        ],
        dieValue: null,
        rollDie: jest.fn(),
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      // This test will fail until we implement GameBoard component
      render(<GameBoard />);

      // Verify initial game state is displayed
      expect(screen.getByText('Game #1')).toBeInTheDocument();
      expect(screen.getByText("Player 1's Turn")).toBeInTheDocument();
      expect(screen.getByText('Player 1')).toBeInTheDocument();
      expect(screen.getByText('Player 2')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /roll die/i })).toBeInTheDocument();
    });

    it('should show "no previous roll" for both players initially', () => {
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 1,
        gameState: 'WAITING_FOR_ROLL',
        players: [
          { id: 1, name: 'Player 1', previousRoll: null, isWinner: false, totalWins: 0 },
          { id: 2, name: 'Player 2', previousRoll: null, isWinner: false, totalWins: 0 }
        ],
        dieValue: null,
        rollDie: jest.fn(),
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      render(<GameBoard />);

      // Check that both players show "no previous roll"
      expect(screen.getAllByText('Last Roll: None')).toHaveLength(2);
    });
  });

  describe('Dice Rolling Flow', () => {
    it('should handle first roll correctly', async () => {
      const mockRollDie = jest.fn();
      
      // Mock initial state
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 1,
        gameState: 'WAITING_FOR_ROLL',
        players: [
          { id: 1, name: 'Player 1', previousRoll: null, isWinner: false, totalWins: 0 },
          { id: 2, name: 'Player 2', previousRoll: null, isWinner: false, totalWins: 0 }
        ],
        dieValue: null,
        rollDie: mockRollDie,
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      const { rerender } = render(<GameBoard />);

      // Click the roll button
      const rollButton = screen.getByRole('button', { name: /roll die/i });
      fireEvent.click(rollButton);

      // Verify rollDie was called
      expect(mockRollDie).toHaveBeenCalledTimes(1);

      // Update mock to simulate the roll result
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 2,
        gameState: 'WAITING_FOR_ROLL',
        players: [
          { id: 1, name: 'Player 1', previousRoll: 4, isWinner: false, totalWins: 0 },
          { id: 2, name: 'Player 2', previousRoll: null, isWinner: false, totalWins: 0 }
        ],
        dieValue: 4,
        rollDie: mockRollDie,
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      // Re-render with updated state
      rerender(<GameBoard />);

      // Verify it's now Player 2's turn
      expect(screen.getByText("Player 2's Turn")).toBeInTheDocument();
    });

    it('should display rolled value after roll', async () => {
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 2,
        gameState: 'WAITING_FOR_ROLL',
        players: [
          { id: 1, name: 'Player 1', previousRoll: 4, isWinner: false, totalWins: 0 },
          { id: 2, name: 'Player 2', previousRoll: null, isWinner: false, totalWins: 0 }
        ],
        dieValue: 4,
        rollDie: jest.fn(),
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      render(<GameBoard />);

      // Check that the rolled value is displayed
      expect(screen.getByText('Last Roll: 4')).toBeInTheDocument();
    });

    it('should switch turns after each roll', async () => {
      const mockRollDie = jest.fn();

      // Start with Player 1's turn
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 1,
        gameState: 'WAITING_FOR_ROLL',
        players: [
          { id: 1, name: 'Player 1', previousRoll: null, isWinner: false, totalWins: 0 },
          { id: 2, name: 'Player 2', previousRoll: null, isWinner: false, totalWins: 0 }
        ],
        dieValue: null,
        rollDie: mockRollDie,
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      const { rerender } = render(<GameBoard />);

      // Verify it's Player 1's turn
      expect(screen.getByText("Player 1's Turn")).toBeInTheDocument();

      // After Player 1 rolls, it should be Player 2's turn
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 2,
        gameState: 'WAITING_FOR_ROLL',
        players: [
          { id: 1, name: 'Player 1', previousRoll: 4, isWinner: false, totalWins: 0 },
          { id: 2, name: 'Player 2', previousRoll: null, isWinner: false, totalWins: 0 }
        ],
        dieValue: null,
        rollDie: mockRollDie,
        startNewGame: jest.fn(),
        isLoading: false,
        error: null
      });

      rerender(<GameBoard />);

      // Verify it's now Player 2's turn
      expect(screen.getByText("Player 2's Turn")).toBeInTheDocument();
    });
  });

  describe('UI State Management', () => {
    it('should disable roll button during animation', () => {
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 1,
        gameState: 'WAITING_FOR_ROLL',
        players: [
          { id: 1, name: 'Player 1', previousRoll: null, isWinner: false, totalWins: 0 },
          { id: 2, name: 'Player 2', previousRoll: null, isWinner: false, totalWins: 0 }
        ],
        dieValue: null,
        rollDie: jest.fn(),
        startNewGame: jest.fn(),
        isLoading: true, // Simulating animation state
        error: null
      });

      render(<GameBoard />);

      // Roll button should be disabled during animation
      const rollButton = screen.getByRole('button', { name: /rolling/i });
      expect(rollButton).toBeDisabled();
    });

    it('should show loading state during roll', () => {
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 1,
        gameState: 'WAITING_FOR_ROLL',
        players: [
          { id: 1, name: 'Player 1', previousRoll: null, isWinner: false, totalWins: 0 },
          { id: 2, name: 'Player 2', previousRoll: null, isWinner: false, totalWins: 0 }
        ],
        dieValue: null,
        rollDie: jest.fn(),
        startNewGame: jest.fn(),
        isLoading: true,
        error: null
      });

      render(<GameBoard />);

      // Should show loading indicator
      expect(screen.getByText('Rolling...')).toBeInTheDocument();
    });

    it('should handle errors gracefully', () => {
      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 1,
        gameState: 'WAITING_FOR_ROLL',
        players: [
          { id: 1, name: 'Player 1', previousRoll: null, isWinner: false, totalWins: 0 },
          { id: 2, name: 'Player 2', previousRoll: null, isWinner: false, totalWins: 0 }
        ],
        dieValue: null,
        rollDie: jest.fn(),
        startNewGame: jest.fn(),
        isLoading: false,
        error: 'Failed to roll die'
      });

      render(<GameBoard />);

      // Should display error message
      expect(screen.getByText('Failed to roll die')).toBeInTheDocument();
    });
  });

  describe('Game Controls', () => {
    it('should have new game button', () => {
      const mockStartNewGame = jest.fn();

      (useGameState as jest.Mock).mockReturnValue({
        gameNumber: 1,
        currentPlayer: 1,
        gameState: 'WAITING_FOR_ROLL',
        players: [
          { id: 1, name: 'Player 1', previousRoll: null, isWinner: false, totalWins: 0 },
          { id: 2, name: 'Player 2', previousRoll: null, isWinner: false, totalWins: 0 }
        ],
        dieValue: null,
        rollDie: jest.fn(),
        startNewGame: mockStartNewGame,
        isLoading: false,
        error: null
      });

      render(<GameBoard />);

      // Should have new game button
      const newGameButton = screen.getByRole('button', { name: /new game/i });
      expect(newGameButton).toBeInTheDocument();

      // Click new game button
      fireEvent.click(newGameButton);
      expect(mockStartNewGame).toHaveBeenCalledTimes(1);
    });

    it('should show game statistics', () => {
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

      // Should show game number and win counts
      expect(screen.getByText('Game #3')).toBeInTheDocument();
      expect(screen.getByText('Total Wins: 2')).toBeInTheDocument();
      expect(screen.getByText('Total Wins: 0')).toBeInTheDocument();
    });
  });
});
