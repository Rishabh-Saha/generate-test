import { test, expect } from '@playwright/test';

test.describe('Spanish Word Buddy', () => {
  test('loads core UI', async ({ page }) => {
    await page.goto('https://spanish-word-buddy.vercel.app/');

    await expect(page).toHaveTitle('Spanish Connection');

    await expect(page.getByRole('heading', { name: '¡Aprende!' })).toBeVisible();
    await expect(page.getByText('Spanish Flashcards')).toBeVisible();

    await expect(page.getByRole('button', { name: 'Vocabulary' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Words' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Test' })).toBeVisible();

    await expect(page.getByText(/Card \d+ of \d+/)).toBeVisible();
    await expect(page.getByText(/^Known:/)).toBeVisible();
    await expect(page.getByText(/^Learning:/)).toBeVisible();
  });

  test('can reveal translation', async ({ page }) => {
    await page.goto('https://spanish-word-buddy.vercel.app/');

    const card = page.getByText('Tap to reveal translation').locator('..');
    await expect(card).toBeVisible();

    await card.click();

    await expect(page.getByText('English')).toBeVisible();
    await expect(page.getByRole('heading', { name: /\(Puerto Rican artist\)/ })).toBeVisible();
  });

  test('action buttons are available', async ({ page }) => {
    await page.goto('https://spanish-word-buddy.vercel.app/');

    const stillLearning = page.getByRole('button', { name: 'Still Learning' });
    const iKnowThis = page.getByRole('button', { name: 'I Know This' });

    await expect(stillLearning).toBeVisible();
    await expect(iKnowThis).toBeVisible();
    await expect(stillLearning).toBeEnabled();
    await expect(iKnowThis).toBeEnabled();

    await expect(page.getByRole('button', { name: 'Reset All' })).toBeVisible();
  });
});
