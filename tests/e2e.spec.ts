import { test, expect } from '@playwright/test';
test('sign-in screen exposes demo roles and labelled inputs', async ({ page }) => {
  await page.goto('http://127.0.0.1:5173');
  await expect(page.getByRole('heading', { name: /good to have/i })).toBeVisible();
  await expect(page.getByLabel('Email address')).toBeVisible();
  await expect(page.getByRole('button', { name: /organizer/i })).toBeVisible();
});
