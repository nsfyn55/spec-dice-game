import React from 'react';
import { useGameState } from '../hooks/useGameState';
import WinnerCelebration from './WinnerCelebration';

const GameBoard: React.FC = () => {
  const {
    gameNumber,
    currentPlayer,
    gameState,
    players,
    dieValue,
    rollDie,
    startNewGame,
    clearAllData,
    isLoading,
    error,
    dismissError,
  } = useGameState();

  const currentPlayerData = players.find(p => p.id === currentPlayer);
  const isGameOver = gameState === 'GAME_OVER';
  const canRoll = gameState === 'WAITING_FOR_ROLL' && !isLoading;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Dice Rolling Game</h1>
        <p className="text-lg text-gray-600">Game #{gameNumber}</p>
      </div>

      {/* Error Display */}
      {error && (
        <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          <div className="flex justify-between items-center">
            <span>{error}</span>
            <button
              onClick={dismissError}
              className="text-red-500 hover:text-red-700 font-bold"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Winner Celebration */}
      {isGameOver && (
        <WinnerCelebration
          winner={players.find(p => p.isWinner)!}
          onNewGame={startNewGame}
        />
      )}

      {/* Game Status */}
      <div className="text-center mb-8">
        {!isGameOver && (
          <div className="text-2xl font-semibold text-gray-700 mb-4">
            {gameState === 'WAITING_FOR_ROLL' && (
              <span>{currentPlayerData?.name}'s Turn</span>
            )}
          </div>
        )}
      </div>

      {/* Dice Display */}
      <div className="flex justify-center mb-8">
        <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center text-4xl font-bold text-gray-700 border-4 border-gray-300">
          {dieValue || '?'}
        </div>
      </div>

      {/* Players */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {players.map((player) => (
          <div
            key={player.id}
            className={`p-6 rounded-lg border-2 ${
              player.id === currentPlayer && !isGameOver
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 bg-gray-50'
            } ${player.isWinner ? 'border-green-500 bg-green-50' : ''}`}
          >
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-2">{player.name}</h3>
              <div className="text-lg mb-2">
                Last Roll: {player.previousRoll || 'None'}
              </div>
              <div className="text-lg mb-2">
                Total Wins: {player.totalWins}
              </div>
              {player.isWinner && (
                <div className="text-green-600 font-bold text-xl">🎉 Winner! 🎉</div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={rollDie}
          disabled={!canRoll}
          className={`px-8 py-3 rounded-lg font-semibold text-lg ${
            canRoll
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-gray-400 text-gray-200 cursor-not-allowed'
          } transition-colors duration-200`}
        >
          {isLoading ? 'Rolling...' : 'Roll Die'}
        </button>

        <button
          onClick={startNewGame}
          className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold text-lg transition-colors duration-200"
        >
          New Game
        </button>

        <button
          onClick={clearAllData}
          className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold text-lg transition-colors duration-200"
        >
          Clear All Data
        </button>
      </div>
    </div>
  );
};

export default GameBoard;
