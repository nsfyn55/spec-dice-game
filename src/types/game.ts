// Core game types and interfaces
export interface Player {
  id: number;
  name: string;
  previousRoll: number | null;
  isWinner: boolean;
  totalWins: number;
}

export type GameState = 'WAITING_FOR_ROLL' | 'GAME_OVER' | 'NEW_GAME';

export interface Game {
  gameNumber: number;
  gameState: GameState;
  currentPlayer: number;
  players: Player[];
  dieValue: number | null;
}

// API Response types
export interface RollResponse {
  success: boolean;
  player_id: number;
  player_name: string;
  rolled_value: number;
  is_winner: boolean;
  game_state: GameState;
  next_player: number;
  game_number: number;
  animation_duration: number;
}

export interface StatusResponse {
  success: boolean;
  game_number: number;
  game_state: GameState;
  current_player: number;
  players: PlayerStatus[];
}

export interface PlayerStatus {
  id: number;
  name: string;
  previous_roll: number | null;
  is_winner: boolean;
  total_wins: number;
}

export interface NewGameResponse {
  success: boolean;
  message: string;
  game_number: number;
  current_player: number;
}

export interface SaveResponse {
  success: boolean;
  message: string;
}

export interface LoadResponse {
  success: boolean;
  game_state: Game;
}

export interface ErrorResponse {
  success: false;
  error: string;
  user_message: string;
}

// Game configuration
export const GAME_CONFIG = {
  PLAYER_COUNT: 2,
  DICE_SIDES: 6,
  ANIMATION_DURATION: 2000,
  CELEBRATION_DURATION: 3000,
  AUTO_NEW_GAME_DELAY: 2000,
} as const;

// Default game state
export const createInitialGame = (): Game => ({
  gameNumber: 1,
  gameState: 'NEW_GAME',
  currentPlayer: 1,
  players: [
    {
      id: 1,
      name: 'Player 1',
      previousRoll: null,
      isWinner: false,
      totalWins: 0,
    },
    {
      id: 2,
      name: 'Player 2',
      previousRoll: null,
      isWinner: false,
      totalWins: 0,
    },
  ],
  dieValue: null,
});

// Game state transitions
export const GAME_STATE_TRANSITIONS = {
  NEW_GAME: 'WAITING_FOR_ROLL',
  WAITING_FOR_ROLL: 'WAITING_FOR_ROLL', // Continue rolling
  GAME_OVER: 'NEW_GAME', // After celebration
} as const;

// Utility functions
export const createErrorResponse = (error: string, user_message: string): ErrorResponse => ({
  success: false,
  error,
  user_message,
});

export const createSuccessResponse = <T>(data: Omit<T, 'success'>): T => ({
  success: true,
  ...data,
} as T);
