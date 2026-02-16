// spec: specs/spanish-word-buddy-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Core Navigation and UI', () => {
  test('Navigation between main sections works correctly', async ({ page }) => {
    // Navigate to the application and wait for initial load
    await page.goto('https://spanish-word-buddy.vercel.app/');

    // Wait for the application to fully load
    await new Promise(f => setTimeout(f, 3 * 1000));

    // 1. Click on the 'Words' button
    await page.getByRole('button', { name: 'Words' }).click();

    // Verify search functionality is visible
    await expect(page.getByRole('textbox', { name: 'Search in English or Spanish...' })).toBeVisible();

    // Verify word categories and statistics are displayed
    await expect(page.getByText('All Words (394)')).toBeVisible();

    // 2. Click on the 'Test' button
    await page.getByRole('button', { name: 'Test' }).click();

    // Verify Test selection screen is displayed
    await expect(page.getByRole('heading', { name: 'Choose Test Mode' })).toBeVisible();

    // Verify EN → ES Typing test mode option is available
    await expect(page.getByRole('button', { name: 'EN → ES Typing See English, type the Spanish translation' })).toBeVisible();

    // Verify Cloze Deletion test mode option is available
    await expect(page.getByRole('button', { name: 'Cloze Deletion Fill in the missing word in the sentence' })).toBeVisible();

    // Verify Multiple Choice test mode option is available
    await expect(page.getByRole('button', { name: 'Multiple Choice (by Group) Pick the right answer from similar difficulty words' })).toBeVisible();

    // 3. Click on the 'Vocabulary' button
    await page.getByRole('button', { name: 'Vocabulary' }).click();

    // Verify flashcard interface is displayed with card counter
    await expect(page.getByText('Card 1 of 286')).toBeVisible();

    // Verify progress indicators are visible - Known counter
    await expect(page.getByText('Known: 0')).toBeVisible();

    // Verify progress indicators are visible - Learning counter
    await expect(page.getByText('Learning: 0')).toBeVisible();
  });
});