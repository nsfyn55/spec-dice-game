# 🎲 Spec Dice Game

A modern, two-player dice rolling game built with React and TypeScript. The first player to roll the same number twice in a row wins!

## 🚀 Quickstart

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

### Run the App in 3 Steps

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open your browser to http://localhost:5173
```

That's it! The game will load and you can start playing immediately.

### Quick Play Guide

1. **Player 1** starts first - click the "Roll Die" button
2. The die animates and shows your roll result
3. **Player 2** takes their turn automatically
4. **First player to roll the same number twice in a row wins!**
5. A new game starts automatically after each win

---

## 📖 Table of Contents

- [Game Rules](#-game-rules)
- [Features](#-features)
- [Project Structure](#-project-structure)
- [Available Scripts](#-available-scripts)
- [Development](#-development)
- [Testing](#-testing)
- [Tech Stack](#-tech-stack)
- [Deployment](#-deployment)

---

## 🎯 Game Rules

- Two players take turns rolling a single 6-sided die
- The first player to roll the same number **twice in a row** wins
- Games continue automatically after each win
- Player 1 always starts each new game
- Game state persists across browser sessions

### Example Game Flow

```
Player 1 rolls: 4
Player 2 rolls: 3
Player 1 rolls: 4  ← Player 1 wins! (rolled 4 twice in a row)
🎉 Celebration animation plays
New game starts automatically
```

---

## ✨ Features

### Core Gameplay
- ✅ Turn-based dice rolling with smooth animations
- ✅ Automatic win detection for consecutive identical rolls
- ✅ Continuous play - new games start automatically
- ✅ Win celebration animations

### User Interface
- ✅ Beautiful gradient design with modern UI
- ✅ Responsive layout - works on mobile, tablet, and desktop
- ✅ Real-time game status updates
- ✅ Visual indicators for current player's turn
- ✅ Game history and statistics

### Technical Features
- ✅ Local storage persistence
- ✅ TypeScript for type safety
- ✅ Comprehensive test coverage (unit, integration, E2E)
- ✅ ESLint + Prettier for code quality
- ✅ Performance optimized bundle

---

## 📁 Project Structure

```
spec-dice-game/
├── src/
│   ├── api/              # API layer for game operations
│   │   └── gameAPI.ts
│   ├── components/       # React components
│   │   ├── GameBoard.tsx
│   │   └── WinnerCelebration.tsx
│   ├── hooks/           # Custom React hooks
│   │   └── useGameState.ts
│   ├── types/           # TypeScript type definitions
│   │   └── game.ts
│   ├── utils/           # Utility functions
│   │   ├── gameLogic.ts
│   │   └── storage.ts
│   ├── styles/          # Global styles
│   │   └── globals.css
│   ├── App.tsx          # Main app component
│   └── main.tsx         # App entry point
├── tests/
│   ├── unit/            # Unit tests
│   ├── integration/     # Integration tests
│   ├── e2e/            # End-to-end tests (Playwright)
│   └── contract/       # API contract tests
├── specs/              # Feature specifications
│   └── 001-i-want-to/  # Initial feature spec
└── public/             # Static assets
```

---

## 🔧 Available Scripts

### Development

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Type checking
npm run type-check
```

### Code Quality

```bash
# Run ESLint
npm run lint

# Auto-fix ESLint issues
npm run lint:fix

# Format code with Prettier
npm run format

# Check code formatting
npm run format:check
```

### Testing

```bash
# Run all unit and integration tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage report
npm run test:coverage

# Run only integration tests
npm run test:integration

# Run end-to-end tests
npm run test:e2e

# Run E2E tests in UI mode
npm run test:e2e:ui

# Run performance tests (requires dev server running)
npm run test:performance
```

---

## 💻 Development

### Setting Up Your Development Environment

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd spec-dice-game
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the dev server**
   ```bash
   npm run dev
   ```

4. **Make your changes and test**
   ```bash
   npm test
   npm run lint
   ```

### Development Best Practices

- **Type Safety**: All code is written in TypeScript - ensure you add proper types
- **Testing**: Write tests for new features (unit, integration, and E2E)
- **Code Quality**: Run `npm run lint:fix` and `npm run format` before committing
- **Component Structure**: Keep components small and focused on a single responsibility
- **State Management**: Use the `useGameState` hook for game state management

### Key Files to Know

- **`src/components/GameBoard.tsx`** - Main game interface
- **`src/hooks/useGameState.ts`** - Game state management hook
- **`src/utils/gameLogic.ts`** - Core game logic and win detection
- **`src/utils/storage.ts`** - Local storage persistence
- **`src/api/gameAPI.ts`** - API layer for game operations

---

## 🧪 Testing

This project has comprehensive test coverage across multiple levels:

### Unit Tests
Test individual functions and utilities in isolation.

```bash
npm test -- unit
```

### Integration Tests
Test component interactions and game flow.

```bash
npm run test:integration
```

Tests include:
- Basic game flow
- Win condition detection
- Continuous play functionality
- Turn management

### End-to-End Tests
Test the complete application in a real browser using Playwright.

```bash
npm run test:e2e
```

E2E tests cover:
- Complete game flow from start to win
- User interactions and animations
- Cross-browser compatibility

### Contract Tests
Verify API contracts and data structures.

```bash
npm test -- contract
```

### Coverage Report

```bash
npm run test:coverage
```

This generates a detailed coverage report in the `coverage/` directory.

---

## 🛠 Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework

### Testing
- **Jest** - Unit and integration testing
- **Testing Library** - React component testing
- **Playwright** - End-to-end testing
- **Lighthouse** - Performance testing

### Code Quality
- **ESLint** - JavaScript/TypeScript linting
- **Prettier** - Code formatting
- **TypeScript Compiler** - Type checking

---

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Deploy to Static Hosting

The app is a static site and can be deployed to any static hosting service:

#### Vercel
```bash
npm install -g vercel
vercel
```

#### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

#### GitHub Pages
```bash
npm run build
# Then push the dist/ directory to gh-pages branch
```

### Production Checklist

- [ ] Run `npm run type-check` - no type errors
- [ ] Run `npm test` - all tests passing
- [ ] Run `npm run lint` - no linting errors
- [ ] Run `npm run build` - build succeeds
- [ ] Test production build locally with `npm run preview`
- [ ] Check bundle size is reasonable (< 500KB gzipped)
- [ ] Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- [ ] Test on mobile devices

---

## 📊 Performance

### Bundle Size
- Target: < 500KB gzipped
- Code splitting for optimal loading
- Tree shaking for unused code elimination

### Animation Performance
- Smooth 60fps animations
- Dice roll animation completes in < 2 seconds
- No frame drops during transitions

### Offline Support
- Game state persists in localStorage
- Works offline after initial load
- No server dependencies

---

## 🤝 Contributing

1. Create a feature branch from the main branch
2. Make your changes with tests
3. Run the test suite and linting
4. Submit a pull request

### Feature Development Process

This project follows a specification-driven development process:

1. **Spec**: Feature specifications are in `specs/` directory
2. **Plan**: Each spec has an associated plan with tasks
3. **Develop**: Implement according to the spec
4. **Test**: Write comprehensive tests at all levels
5. **Review**: Ensure all acceptance criteria are met

---

## 📝 License

This project is private and not currently licensed for public use.

---

## 🙏 Acknowledgments

Built as a demonstration of specification-driven development with modern web technologies.

---

## 📮 Support

For questions or issues, please open an issue in the repository.

---

**Enjoy the game! 🎲**

