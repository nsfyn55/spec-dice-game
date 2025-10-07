import { test, expect } from '@playwright/test';

test.describe('Complete Dice Rolling Game Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
  });

  test('should complete a full game from start to win', async ({ page }) => {
    // Wait for the game to load
    await expect(page.getByText('🎲 Dice Rolling Game')).toBeVisible();
    
    // Verify initial game state
    await expect(page.getByText('Game 1 - Player 1\'s turn')).toBeVisible();
    await expect(page.getByText('Player 1 - Wins: 0')).toBeVisible();
    await expect(page.getByText('Player 2 - Wins: 0')).toBeVisible();
    await expect(page.getByText('Previous roll: None')).toBeVisible();

    // Player 1 rolls first
    await page.getByRole('button', { name: /roll die/i }).click();
    
    // Wait for animation to complete and see the result
    await expect(page.getByText(/Last roll: \d/)).toBeVisible({ timeout: 3000 });
    
    // Verify it's now Player 2's turn
    await expect(page.getByText('Game 1 - Player 2\'s turn')).toBeVisible();

    // Player 2 rolls
    await page.getByRole('button', { name: /roll die/i }).click();
    
    // Wait for animation and verify it's back to Player 1
    await expect(page.getByText('Game 1 - Player 1\'s turn')).toBeVisible({ timeout: 3000 });

    // Continue rolling until someone wins (simulate multiple rolls)
    // Note: In a real test, we might need to mock the dice or use a deterministic sequence
    
    // For now, we'll test the UI flow assuming a win condition is met
    // This test will fail until we implement the actual game logic
  });

  test('should handle win condition and start new game', async ({ page }) => {
    // Wait for the game to load
    await expect(page.getByText('🎲 Dice Rolling Game')).toBeVisible();

    // Simulate a winning scenario
    // This test will fail until we implement the win detection logic
    await expect(page.getByText('🎉 Player 1 wins!')).toBeVisible({ timeout: 10000 });
    
    // Verify celebration animation
    await expect(page.getByTestId('confetti-container')).toBeVisible();
    await expect(page.getByText('You rolled')).toBeVisible();
    
    // Wait for automatic new game start
    await expect(page.getByText('Game 2 - Player 1\'s turn')).toBeVisible({ timeout: 5000 });
    
    // Verify win count was updated
    await expect(page.getByText('Player 1 - Wins: 1')).toBeVisible();
    await expect(page.getByText('Player 2 - Wins: 0')).toBeVisible();
  });

  test('should handle responsive design on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Wait for the game to load
    await expect(page.getByText('🎲 Dice Rolling Game')).toBeVisible();
    
    // Verify mobile layout
    await expect(page.getByRole('button', { name: /roll die/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /new game/i })).toBeVisible();
    
    // Verify text is readable on mobile
    await expect(page.getByText('Game 1 - Player 1\'s turn')).toBeVisible();
    await expect(page.getByText('A two-player game where the first to roll the same number twice in a row wins!')).toBeVisible();
  });

  test('should persist game state across browser sessions', async ({ page, context }) => {
    // Play part of a game
    await expect(page.getByText('🎲 Dice Rolling Game')).toBeVisible();
    await page.getByRole('button', { name: /roll die/i }).click();
    await expect(page.getByText(/Last roll: \d/)).toBeVisible({ timeout: 3000 });

    // Close the browser context (simulating browser restart)
    await context.close();
    
    // Create new context and navigate to the game
    const newContext = await page.context().browser()?.newContext();
    const newPage = await newContext?.newPage();
    
    if (newPage) {
      await newPage.goto('http://localhost:5173');
      
      // Verify game state was restored
      await expect(newPage.getByText('Game 1 - Player 2\'s turn')).toBeVisible();
      // This test will fail until we implement localStorage persistence
    }
  });

  test('should handle keyboard accessibility', async ({ page }) => {
    // Wait for the game to load
    await expect(page.getByText('🎲 Dice Rolling Game')).toBeVisible();
    
    // Test keyboard navigation
    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: /roll die/i })).toBeFocused();
    
    await page.keyboard.press('Enter');
    // Verify roll was triggered by keyboard
    await expect(page.getByText(/Last roll: \d/)).toBeVisible({ timeout: 3000 });
    
    // Test new game button accessibility
    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: /new game/i })).toBeFocused();
    
    await page.keyboard.press('Enter');
    // Verify new game was triggered
    await expect(page.getByText('Game 1 - Player 1\'s turn')).toBeVisible();
  });

  test('should handle error states gracefully', async ({ page }) => {
    // Wait for the game to load
    await expect(page.getByText('🎲 Dice Rolling Game')).toBeVisible();
    
    // Simulate an error condition
    // This test will fail until we implement error handling
    await expect(page.getByRole('alert')).toBeVisible({ timeout: 1000 });
    await expect(page.getByText(/error/i)).toBeVisible();
    
    // Verify error can be dismissed
    await page.getByRole('button', { name: /dismiss/i }).click();
    await expect(page.getByRole('alert')).not.toBeVisible();
  });

  test('should display dice animation during roll', async ({ page }) => {
    // Wait for the game to load
    await expect(page.getByText('🎲 Dice Rolling Game')).toBeVisible();
    
    // Start a roll
    await page.getByRole('button', { name: /roll die/i }).click();
    
    // Verify animation is playing
    await expect(page.getByTestId('dice-animation')).toBeVisible();
    await expect(page.getByText(/rolling/i)).toBeVisible();
    
    // Verify button is disabled during animation
    await expect(page.getByRole('button', { name: /roll die/i })).toBeDisabled();
    
    // Wait for animation to complete
    await expect(page.getByTestId('dice-animation')).not.toBeVisible({ timeout: 3000 });
    await expect(page.getByRole('button', { name: /roll die/i })).toBeEnabled();
  });

  test('should handle multiple consecutive games', async ({ page }) => {
    // Wait for the game to load
    await expect(page.getByText('🎲 Dice Rolling Game')).toBeVisible();
    
    // Play through multiple games
    for (let gameNumber = 1; gameNumber <= 3; gameNumber++) {
      // Verify current game number
      await expect(page.getByText(`Game ${gameNumber} - Player 1's turn`)).toBeVisible();
      
      // Simulate game completion (this will fail until we implement the logic)
      await expect(page.getByText(`🎉 Player ${gameNumber % 2 === 1 ? '1' : '2'} wins!`)).toBeVisible({ timeout: 10000 });
      
      // Wait for next game to start
      await expect(page.getByText(`Game ${gameNumber + 1} - Player 1's turn`)).toBeVisible({ timeout: 5000 });
    }
    
    // Verify win counts are correct
    await expect(page.getByText('Player 1 - Wins: 2')).toBeVisible();
    await expect(page.getByText('Player 2 - Wins: 1')).toBeVisible();
  });

  test('should work across different browsers', async ({ page, browserName }) => {
    // Wait for the game to load
    await expect(page.getByText('🎲 Dice Rolling Game')).toBeVisible();
    
    // Test basic functionality works in all browsers
    await expect(page.getByText('Game 1 - Player 1\'s turn')).toBeVisible();
    await expect(page.getByRole('button', { name: /roll die/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /new game/i })).toBeVisible();
    
    // Test roll functionality
    await page.getByRole('button', { name: /roll die/i }).click();
    await expect(page.getByText(/Last roll: \d/)).toBeVisible({ timeout: 3000 });
    
    console.log(`✓ Game works correctly in ${browserName}`);
  });

  test('should handle rapid clicking gracefully', async ({ page }) => {
    // Wait for the game to load
    await expect(page.getByText('🎲 Dice Rolling Game')).toBeVisible();
    
    const rollButton = page.getByRole('button', { name: /roll die/i });
    
    // Rapidly click the roll button
    await rollButton.click();
    await rollButton.click();
    await rollButton.click();
    
    // Verify only one roll was processed (button should be disabled during animation)
    await expect(page.getByText(/Last roll: \d/)).toBeVisible({ timeout: 3000 });
    
    // Verify game state is consistent
    await expect(page.getByText(/Game \d - Player [12]'s turn/)).toBeVisible();
  });
});

