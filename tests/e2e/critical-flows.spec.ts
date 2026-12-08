import { expect, test } from '@playwright/test';

test.describe('Critical Starter Kit Flows', () => {
  test('renders home page and navigates to component showcase', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    await page.getByRole('link', { name: 'Components' }).first().click();
    await expect(page).toHaveURL(/\/showcase/);
    await expect(page.getByRole('heading', { name: 'Component Showcase' })).toBeVisible();
  });

  test('redirects unauthenticated user from protected dashboard to login and supports mock login/logout', async ({
    page,
  }) => {
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/login\?redirect=%2Fdashboard/);
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();

    await page.getByLabel(/Email/i).fill('qa@example.com');
    await page.locator('#password').fill('valid-password');
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page).toHaveURL(/\/dashboard/);
    await expect(page.getByText('qa@example.com')).toBeVisible();

    await page.getByRole('button', { name: 'Sign out' }).click();
    await expect(page).toHaveURL(/\/login/);
  });

  test('returns 200 OK from health check endpoint', async ({ request }) => {
    const response = await request.get('/api/health');
    expect(response.ok()).toBe(true);
    const body = (await response.json()) as { status: string };
    expect(body.status).toBe('ok');
  });
});
