import { test, expect } from '@playwright/test';

test('should load the dice rolling game', async ({ page }) => {
  await page.goto('/');
  
  // Check that the title is visible
  await expect(page.getByText('🎲 Dice Rolling Game')).toBeVisible();
  
  // Check that the coming soon message is visible
  await expect(page.getByText('Coming Soon - Implementation in Progress')).toBeVisible();
});

test('should be responsive on mobile', async ({ page }) => {
  await page.goto('/');
  
  // Set mobile viewport
  await page.setViewportSize({ width: 375, height: 667 });
  
  // Check that content is still visible on mobile
  await expect(page.getByText('🎲 Dice Rolling Game')).toBeVisible();
});

