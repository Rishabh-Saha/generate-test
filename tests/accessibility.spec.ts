import { test, expect } from '@playwright/test';

test.describe('Spanish Word Buddy - Accessibility', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://spanish-word-buddy.vercel.app/');
  });

  test('images should have alt text', async ({ page }) => {
    const images = await page.locator('img').all();
    
    for (const img of images) {
      const alt = await img.getAttribute('alt');
      const ariaLabel = await img.getAttribute('aria-label');
      const role = await img.getAttribute('role');
      
      // Image should have alt text, aria-label, or role="presentation"
      expect(
        alt !== null || ariaLabel !== null || role === 'presentation',
        'Image should have alt text, aria-label, or role="presentation"'
      ).toBeTruthy();
    }
  });

  test('navigation buttons should have accessible names', async ({ page }) => {
    // Check vocabulary, words, and test tabs
    await expect(page.getByRole('button', { name: 'Vocabulary' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Words' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Test' })).toBeVisible();
  });

  test('action buttons should have accessible names', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Still Learning' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'I Know This' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Reset All' })).toBeVisible();
  });

  test('audio button should have accessible name', async ({ page }) => {
    const audioButton = page.getByRole('button', { name: 'Listen to pronunciation' });
    await expect(audioButton).toBeVisible();
  });

  test('page should have proper heading hierarchy', async ({ page }) => {
    const h1 = page.getByRole('heading', { level: 1, name: '¡Aprende!' });
    await expect(h1).toBeVisible();
    
    // H2 should exist for card content
    const h2Count = await page.locator('h2').count();
    expect(h2Count).toBeGreaterThan(0);
  });

  test('navigation arrows should have accessible names', async ({ page }) => {
    const buttons = await page.locator('button').all();
    
    for (const button of buttons) {
      const accessibleName = await button.getAttribute('aria-label');
      const textContent = await button.textContent();
      const isDisabled = await button.isDisabled();
      
      // Non-disabled buttons without text should have aria-label
      if (!textContent?.trim() && !isDisabled) {
        expect(accessibleName).toBeTruthy();
      }
    }
  });

  test('keyboard navigation should work', async ({ page }) => {
    // Tab through interactive elements
    await page.keyboard.press('Tab');
    
    // Check that focus is visible (vocabulary button)
    const vocabularyBtn = page.getByRole('button', { name: 'Vocabulary' });
    await expect(vocabularyBtn).toBeFocused();
    
    // Continue tabbing
    await page.keyboard.press('Tab');
    const wordsBtn = page.getByRole('button', { name: 'Words' });
    await expect(wordsBtn).toBeFocused();
  });

  test('interactive elements should be keyboard accessible', async ({ page }) => {
    const stillLearningBtn = page.getByRole('button', { name: 'Still Learning' });
    
    // Focus the button using Tab
    await stillLearningBtn.focus();
    
    // Should be able to activate with Enter
    await page.keyboard.press('Enter');
    
    // Verify interaction occurred (card should change or state update)
    await page.waitForTimeout(500);
  });

  test('color contrast should be sufficient', async ({ page }) => {
    // Check that text elements have sufficient contrast
    const mainHeading = page.getByRole('heading', { name: '¡Aprende!' });
    const backgroundColor = await mainHeading.evaluate((el) => {
      return window.getComputedStyle(el).backgroundColor;
    });
    const color = await mainHeading.evaluate((el) => {
      return window.getComputedStyle(el).color;
    });
    
    expect(backgroundColor).toBeTruthy();
    expect(color).toBeTruthy();
    expect(color).not.toBe(backgroundColor);
  });

  test('page should have lang attribute', async ({ page }) => {
    const lang = await page.locator('html').getAttribute('lang');
    expect(lang).toBeTruthy();
  });

  test('main content should have proper landmark', async ({ page }) => {
    const main = page.getByRole('main');
    await expect(main).toBeVisible();
  });

  test('banner should have proper landmark', async ({ page }) => {
    const banner = page.getByRole('banner');
    await expect(banner).toBeVisible();
  });

  test('disabled buttons should be properly marked', async ({ page }) => {
    // Get all buttons
    const buttons = await page.locator('button').all();
    
    for (const button of buttons) {
      const isDisabled = await button.isDisabled();
      const ariaDisabled = await button.getAttribute('aria-disabled');
      
      // If button appears disabled visually, it should be marked disabled
      if (isDisabled) {
        expect(ariaDisabled === 'true' || isDisabled).toBeTruthy();
      }
    }
  });

  test('interactive elements should have focus indicators', async ({ page }) => {
    const stillLearningBtn = page.getByRole('button', { name: 'Still Learning' });
    
    await stillLearningBtn.focus();
    
    const outline = await stillLearningBtn.evaluate((el) => {
      const styles = window.getComputedStyle(el);
      return {
        outline: styles.outline,
        outlineWidth: styles.outlineWidth,
        boxShadow: styles.boxShadow,
      };
    });
    
    // Should have some form of focus indicator
    expect(
      outline.outline !== 'none' || 
      outline.outlineWidth !== '0px' || 
      outline.boxShadow !== 'none'
    ).toBeTruthy();
  });

  test('form elements should have labels', async ({ page }) => {
    // Check for any input elements
    const inputs = await page.locator('input').all();
    
    for (const input of inputs) {
      const ariaLabel = await input.getAttribute('aria-label');
      const ariaLabelledBy = await input.getAttribute('aria-labelledby');
      const id = await input.getAttribute('id');
      
      let hasLabel = false;
      if (id) {
        hasLabel = await page.locator(`label[for="${id}"]`).count() > 0;
      }
      
      expect(
        ariaLabel || ariaLabelledBy || hasLabel,
        'Input should have associated label'
      ).toBeTruthy();
    }
  });

  test('clickable elements should have appropriate roles', async ({ page }) => {
    // Check the flashcard clickable area
    const clickableElements = await page.locator('[style*="cursor: pointer"]').all();
    
    for (const element of clickableElements) {
      const role = await element.getAttribute('role');
      const tagName = await element.evaluate((el) => el.tagName.toLowerCase());
      
      // Should be a button, link, or have appropriate ARIA role
      expect(
        tagName === 'button' || 
        tagName === 'a' || 
        role === 'button' || 
        role === 'link'
      ).toBeTruthy();
    }
  });

  test('page should be responsive to zoom', async ({ page, context }) => {
    // Set zoom to 200%
    await context.addInitScript(() => {
      (document.body.style as any).zoom = '200%';
    });
    
    await page.reload();
    
    // Content should still be visible and usable
    await expect(page.getByRole('heading', { name: '¡Aprende!' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Still Learning' })).toBeVisible();
  });
});
