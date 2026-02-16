// spec: specs/spanish-word-buddy-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Core Navigation and UI', () => {
  test('Application loads successfully', async ({ page }) => {
    // 1. Navigate to https://spanish-word-buddy.vercel.app/
    await page.goto('https://spanish-word-buddy.vercel.app/');

    // Wait for the loading state to transition to the main interface within 5 seconds
    await new Promise(f => setTimeout(f, 5 * 1000));

    // Verify the main heading '¡Aprende!' is visible
    await expect(page.getByRole('heading', { name: '¡Aprende!' })).toBeVisible();

    // Verify the subtitle 'Spanish Flashcards' is displayed
    await expect(page.getByText('Spanish Flashcards')).toBeVisible();

    // 2. Verify all main navigation elements are present
    // Verify 'Vocabulary' navigation button is visible
    await expect(page.getByRole('button', { name: 'Vocabulary' })).toBeVisible();

    // Verify 'Words' navigation button is visible
    await expect(page.getByRole('button', { name: 'Words' })).toBeVisible();

    // Verify 'Test' navigation button is visible
    await expect(page.getByRole('button', { name: 'Test' })).toBeVisible();
  });
});