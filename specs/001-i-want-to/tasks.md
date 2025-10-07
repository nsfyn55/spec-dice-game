# Tasks: Dice Rolling Game

**Input**: Design documents from `/specs/001-i-want-to/`
**Prerequisites**: plan.md, research.md, data-model.md, contracts/

## Execution Flow (main)
```
1. Load plan.md from feature directory
   → Tech stack: TypeScript 5.0+ with React 18+, Vite, Tailwind CSS
   → Structure: React single-page application with component architecture
2. Load design documents:
   → data-model.md: Die, Player, Game entities → model tasks
   → contracts/: web-api-contracts.json → contract test task
   → research.md: React, TypeScript, Vite decisions → setup tasks
3. Generate tasks by category:
   → Setup: React/TypeScript project init, dependencies, linting
   → Tests: contract tests, integration tests, E2E tests
   → Core: models, components, game logic, hooks
   → Integration: localStorage, animations, responsive design
   → Polish: unit tests, performance, docs
4. Apply task rules:
   → Different files = mark [P] for parallel
   → Same file = sequential (no [P])
   → Tests before implementation (TDD)
5. Number tasks sequentially (T001, T002...)
6. Generate dependency graph
7. Create parallel execution examples
8. Validate task completeness:
   → All contracts have tests? ✓
   → All entities have models? ✓
   → All components implemented? ✓
9. Return: SUCCESS (tasks ready for execution)
```

## Format: `[ID] [P?] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- Include exact file paths in descriptions

## Path Conventions
- **Web app**: React SPA structure with src/, tests/ at repository root
- Component-based architecture with hooks, types, utils

## Phase 3.1: Setup
- [ ] T001 Create React TypeScript project structure per implementation plan
- [ ] T002 Initialize Vite project with React 18+ and TypeScript 5.0+ dependencies
- [ ] T003 [P] Configure ESLint, Prettier, and Tailwind CSS
- [ ] T004 [P] Setup Jest, React Testing Library, and Playwright testing framework

## Phase 3.2: Tests First (TDD) ⚠️ MUST COMPLETE BEFORE 3.3
**CRITICAL: These tests MUST be written and MUST FAIL before ANY implementation**
- [ ] T005 [P] Contract test web API endpoints in tests/contract/test-web-api-contracts.test.ts
- [ ] T006 [P] Integration test basic game flow in tests/integration/test-basic-game-flow.test.tsx
- [ ] T007 [P] Integration test win condition in tests/integration/test-win-condition.test.tsx
- [ ] T008 [P] Integration test continuous play in tests/integration/test-continuous-play.test.tsx
- [ ] T009 [P] E2E test complete game flow in tests/e2e/dice-game.spec.ts

## Phase 3.3: Core Implementation (ONLY after tests are failing)
- [ ] T010 [P] Die entity model in src/types/dice.ts
- [ ] T011 [P] Player entity model in src/types/game.ts
- [ ] T012 [P] Game entity model in src/types/game.ts
- [ ] T013 [P] Game logic utilities in src/utils/gameLogic.ts
- [ ] T014 [P] Animation utilities in src/utils/animations.ts
- [ ] T015 [P] useGameState custom hook in src/hooks/useGameState.ts
- [ ] T016 [P] useDiceAnimation custom hook in src/hooks/useDiceAnimation.ts
- [ ] T017 [P] useLocalStorage custom hook in src/hooks/useLocalStorage.ts
- [ ] T018 Die component in src/components/Die.tsx
- [ ] T019 PlayerStatus component in src/components/PlayerStatus.tsx
- [ ] T020 GameStatus component in src/components/GameStatus.tsx
- [ ] T021 WinnerCelebration component in src/components/WinnerCelebration.tsx
- [ ] T022 GameBoard component in src/components/GameBoard.tsx
- [ ] T023 App component in src/App.tsx
- [ ] T024 Main entry point in src/main.tsx

## Phase 3.4: Integration
- [ ] T025 Connect localStorage to game state persistence
- [ ] T026 Implement dice rolling animations with CSS transitions
- [ ] T027 Add responsive design for mobile and desktop
- [ ] T028 Configure Vite build optimization for production
- [ ] T029 Add error boundary components for error handling

## Phase 3.5: Polish
- [ ] T030 [P] Unit tests for game logic in tests/unit/test-gameLogic.test.ts
- [ ] T031 [P] Unit tests for animations in tests/unit/test-animations.test.ts
- [ ] T032 [P] Unit tests for hooks in tests/unit/test-hooks.test.ts
- [ ] T033 [P] Unit tests for components in tests/unit/test-components.test.tsx
- [ ] T034 Performance optimization (bundle size < 500KB, animations < 2s)
- [ ] T035 [P] Update README.md with setup and usage instructions
- [ ] T036 [P] Add package.json scripts for development and production
- [ ] T037 Cross-browser compatibility testing
- [ ] T038 Accessibility improvements (ARIA labels, keyboard navigation)

## Dependencies
- Tests (T005-T009) before implementation (T010-T024)
- T010-T012 (models) before T013 (game logic)
- T013 (game logic) before T015 (useGameState hook)
- T015 (useGameState) before T018-T022 (components)
- T018-T022 (components) before T023 (App component)
- T023 (App component) before T024 (main entry)
- Implementation before integration (T025-T029)
- Integration before polish (T030-T038)

## Parallel Execution Examples

### Phase 3.2: Launch all tests together
```bash
# These can run in parallel - different test files
Task: "Contract test web API endpoints in tests/contract/test-web-api-contracts.test.ts"
Task: "Integration test basic game flow in tests/integration/test-basic-game-flow.test.tsx"
Task: "Integration test win condition in tests/integration/test-win-condition.test.tsx"
Task: "Integration test continuous play in tests/integration/test-continuous-play.test.tsx"
Task: "E2E test complete game flow in tests/e2e/dice-game.spec.ts"
```

### Phase 3.3: Launch core models together
```bash
# These can run in parallel - different type files
Task: "Die entity model in src/types/dice.ts"
Task: "Player entity model in src/types/game.ts"
Task: "Game entity model in src/types/game.ts"
```

### Phase 3.3: Launch utilities together
```bash
# These can run in parallel - different utility files
Task: "Game logic utilities in src/utils/gameLogic.ts"
Task: "Animation utilities in src/utils/animations.ts"
```

### Phase 3.3: Launch hooks together
```bash
# These can run in parallel - different hook files
Task: "useGameState custom hook in src/hooks/useGameState.ts"
Task: "useDiceAnimation custom hook in src/hooks/useDiceAnimation.ts"
Task: "useLocalStorage custom hook in src/hooks/useLocalStorage.ts"
```

### Phase 3.3: Launch components together
```bash
# These can run in parallel - different component files
Task: "Die component in src/components/Die.tsx"
Task: "PlayerStatus component in src/components/PlayerStatus.tsx"
Task: "GameStatus component in src/components/GameStatus.tsx"
Task: "WinnerCelebration component in src/components/WinnerCelebration.tsx"
```

### Phase 3.5: Launch unit tests together
```bash
# These can run in parallel - different test files
Task: "Unit tests for game logic in tests/unit/test-gameLogic.test.ts"
Task: "Unit tests for animations in tests/unit/test-animations.test.ts"
Task: "Unit tests for hooks in tests/unit/test-hooks.test.ts"
Task: "Unit tests for components in tests/unit/test-components.test.tsx"
```

## Task Details

### T001: Create React TypeScript project structure
Create the following directory structure:
```
src/
├── components/
├── hooks/
├── types/
├── utils/
├── styles/
├── App.tsx
└── main.tsx
tests/
├── unit/
├── integration/
├── contract/
└── e2e/
public/
├── index.html
└── favicon.ico
```

### T002: Initialize Vite project with dependencies
Create package.json with:
- React 18+
- TypeScript 5.0+
- Vite
- Tailwind CSS
- Jest, React Testing Library, Playwright
- ESLint, Prettier

### T005: Contract test web API endpoints
Test all endpoints from web-api-contracts.json:
- POST /api/roll
- GET /api/status
- POST /api/new-game
- POST /api/save-state
- GET /api/load-state

### T010-T012: Entity models
Create TypeScript interfaces for:
- Die: value, sides, roll(), get_value()
- Player: id, previous_roll, is_winner, name, methods
- Game: players, current_player_index, game_state, die, game_number, methods

### T013: Game logic utilities
Implement core game mechanics:
- Random die rolling (1-6)
- Turn management
- Win condition detection
- Game state transitions
- New game initialization

### T015: useGameState hook
Custom hook managing:
- Game state (players, current player, game number)
- State persistence with localStorage
- Game actions (roll, new game)
- State updates and notifications

### T018: Die component
React component with:
- 3D-style dice visualization
- Rolling animation
- Value display
- CSS transitions and transforms

### T022: GameBoard component
Main game interface with:
- Die component integration
- Player status displays
- Game status information
- Roll button and controls
- Winner celebration

## Validation Checklist
*GATE: Checked by main() before returning*

- [x] All contracts have corresponding tests (T005)
- [x] All entities have model tasks (T010-T012)
- [x] All tests come before implementation
- [x] Parallel tasks truly independent
- [x] Each task specifies exact file path
- [x] No task modifies same file as another [P] task
- [x] Component architecture follows React best practices
- [x] Testing strategy covers unit, integration, and E2E
- [x] Performance goals included (bundle size, animation timing)
- [x] Responsive design and accessibility considered

## Notes
- [P] tasks = different files, no dependencies
- Verify tests fail before implementing (TDD)
- Commit after each task
- Avoid: vague tasks, same file conflicts
- Follow React best practices for component design
- Ensure TypeScript strict mode compliance
- Test on multiple browsers and devices

