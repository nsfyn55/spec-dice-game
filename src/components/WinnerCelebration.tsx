import React from 'react';
import { Player } from '../types/game';

interface WinnerCelebrationProps {
  winner: Player;
  onNewGame: () => void;
}

const WinnerCelebration: React.FC<WinnerCelebrationProps> = ({ winner, onNewGame }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-md mx-4 text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-3xl font-bold text-green-600 mb-4">
          {winner.name} Wins!
        </h2>
        <p className="text-lg text-gray-600 mb-6">
          Congratulations! {winner.name} rolled the same number twice in a row!
        </p>
        <div className="text-sm text-gray-500 mb-6">
          Total Wins: {winner.totalWins}
        </div>
        <button
          onClick={onNewGame}
          className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold text-lg transition-colors duration-200"
        >
          Play Again
        </button>
      </div>
    </div>
  );
};

export default WinnerCelebration;
