# Data Model: Dice Rolling Game

**Date**: 2025-01-27  
**Feature**: 001-i-want-to  
**Status**: Design Complete

## Entities

### Die
Represents a single 6-sided die with random value generation capability.

**Attributes**:
- `value: int` - Current rolled value (1-6)
- `sides: int` - Number of sides (constant: 6)

**Methods**:
- `roll() -> int` - Generate random value 1-6, update value attribute
- `get_value() -> int` - Return current value without rolling

**Validation Rules**:
- Value must be between 1 and 6 (inclusive)
- Sides must equal 6 (immutable)

**State Transitions**:
- Initial state: value = None
- After roll: value = random integer 1-6

### Player
Represents a game participant with turn tracking and win state.

**Attributes**:
- `id: int` - Unique player identifier (1 or 2)
- `previous_roll: Optional[int]` - Last rolled value (None if no previous roll)
- `is_winner: bool` - Whether player won current game (default: False)
- `name: str` - Player display name (default: "Player {id}")

**Methods**:
- `update_roll(value: int) -> None` - Update previous_roll with new value
- `check_win_condition(value: int) -> bool` - Return True if value matches previous_roll
- `reset_for_new_game() -> None` - Clear previous_roll and is_winner
- `set_winner() -> None` - Mark player as winner

**Validation Rules**:
- ID must be 1 or 2
- Previous roll must be 1-6 or None
- Name must be non-empty string

**State Transitions**:
- Initial: previous_roll=None, is_winner=False
- After roll: previous_roll=rolled_value, is_winner=check_win_condition()
- After win: is_winner=True
- New game: previous_roll=None, is_winner=False

### Game
Represents the current game session with players and game state.

**Attributes**:
- `players: List[Player]` - Two players (index 0 and 1)
- `current_player_index: int` - Index of player whose turn it is (0 or 1)
- `game_state: GameState` - Current state (WAITING_FOR_ROLL, GAME_OVER, NEW_GAME)
- `die: Die` - Single die instance
- `game_number: int` - Sequential game number (starts at 1)

**Methods**:
- `get_current_player() -> Player` - Return active player
- `switch_turns() -> None` - Alternate between players
- `roll_die() -> int` - Roll die and process result
- `check_game_over() -> bool` - Check if current player won
- `start_new_game() -> None` - Reset for next game
- `get_game_status() -> dict` - Return current game state summary

**Validation Rules**:
- Exactly 2 players required
- Current player index must be 0 or 1
- Game state must be valid enum value
- Game number must be positive integer

**State Transitions**:
- Initial: WAITING_FOR_ROLL, current_player_index=0, game_number=1
- After roll: Check win condition, switch turns or end game
- After win: GAME_OVER, then NEW_GAME
- New game: WAITING_FOR_ROLL, increment game_number, reset players

## Enums

### GameState
Enumeration of possible game states.

**Values**:
- `WAITING_FOR_ROLL` - Ready for current player to roll
- `GAME_OVER` - Game finished, player won
- `NEW_GAME` - Transitioning to new game

## Relationships

### Game → Players (1:2)
- Game contains exactly 2 Player instances
- Players are referenced by index (0, 1)

### Game → Die (1:1)
- Game contains exactly 1 Die instance
- Die is shared between players

### Player → Die (M:1)
- Players take turns using the same Die
- No direct relationship, mediated through Game

## Data Flow

### Roll Sequence
1. Game.get_current_player() → Player
2. Game.roll_die() → Die.roll() → int
3. Player.check_win_condition(rolled_value) → bool
4. If win: Player.set_winner(), Game.game_state = GAME_OVER
5. If no win: Player.update_roll(), Game.switch_turns()

### New Game Sequence
1. Game.start_new_game() called
2. All Player.reset_for_new_game()
3. Game.game_state = WAITING_FOR_ROLL
4. Game.game_number += 1
5. Game.current_player_index = 0

## Validation Summary

### Input Validation
- Die values: 1-6 inclusive
- Player IDs: 1 or 2
- Game states: Valid enum values
- Player names: Non-empty strings

### Business Logic Validation
- Exactly 2 players per game
- Turn alternation enforced
- Win condition: consecutive identical rolls
- Game state consistency maintained

### Error Conditions
- Invalid die values (should not occur with proper random generation)
- Invalid player operations (out of turn, invalid state)
- Game state corruption (should not occur with proper state management)

## Testing Considerations

### Unit Test Coverage
- Die roll randomness and value validation
- Player win condition logic
- Game turn management and state transitions
- New game reset functionality

### Integration Test Coverage
- Complete game flow from start to win
- Multiple consecutive games
- Turn alternation correctness
- State consistency across operations

### Edge Cases
- First roll of game (no previous roll to compare)
- Rapid consecutive games
- Game state queries during transitions

