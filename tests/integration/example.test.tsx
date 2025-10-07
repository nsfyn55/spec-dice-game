import { render, screen } from '@testing-library/react';
import App from '../../src/App';

describe('App Integration Test', () => {
  it('should render the dice rolling game title', () => {
    render(<App />);
    expect(screen.getByText('Dice Rolling Game')).toBeInTheDocument();
  });

  it('should render the game number', () => {
    render(<App />);
    expect(screen.getByText('Game #1')).toBeInTheDocument();
  });
});
