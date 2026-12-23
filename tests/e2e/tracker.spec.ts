import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Man Dan FC Streak Tracker', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('shows the seeded losing streak and table delta', async ({ page }) => {
    await expect(page.getByTestId('streak-value')).toHaveText('4');
    await expect(page.getByTestId('delta-summary')).toContainText('3 points behind');
  });

  test('streak grows on a defeat and resets on a draw', async ({ page }) => {
    const streak = page.getByTestId('streak-value');
    await page.getByRole('button', { name: 'Simulate defeat' }).click();
    await expect(streak).toHaveText('5');
    await page.getByRole('button', { name: 'Simulate draw' }).click();
    await expect(streak).toHaveText('0');
    await page.getByRole('button', { name: 'Simulate defeat' }).click();
    await expect(streak).toHaveText('1');
  });

  test('wins move the team level with, then above, 2nd from bottom', async ({ page }) => {
    const delta = page.getByTestId('delta-summary');
    await page.getByRole('button', { name: 'Simulate win' }).click();
    await expect(delta).toContainText('level on points');
    await expect(page.getByTestId('streak-value')).toHaveText('0');
    await page.getByRole('button', { name: 'Simulate win' }).click();
    await expect(delta).toContainText(/are 2nd from bottom/);
  });

  test('like button toggles aria-pressed', async ({ page }) => {
    const like = page.getByRole('button', { name: /^Like reaction from/ }).first();
    await expect(like).toHaveAttribute('aria-pressed', 'false');
    await like.click();
    await expect(like).toHaveAttribute('aria-pressed', 'true');
  });

  test('validates and posts a fan reaction', async ({ page }) => {
    await page.getByRole('button', { name: 'Post reaction' }).click();
    await expect(page.getByRole('alert')).toContainText('Please enter your name');
    await page.getByLabel('Your name').fill('Hung');
    await page.getByLabel('Your reaction').fill('Proud of the lads tonight');
    await page.getByRole('button', { name: 'Post reaction' }).click();
    await expect(page.getByText('Proud of the lads tonight')).toBeVisible();
    await expect(page.getByRole('alert')).toHaveCount(0);
  });

  test('has no detectable WCAG 2.2 AA violations', async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  });
});