import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

/**
 * Login test suite
 * Generated via Playwright MCP server from user story:
 * "As a registered user, I want to log in with valid credentials so I can access my account."
 * Refined with GitHub Copilot suggestions.
 */
test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should login successfully with valid credentials', async () => {
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.expectLoginSuccess();
  });

  test('should show error for invalid credentials', async () => {
    await loginPage.login('invalid_user', 'wrong_pass');
    await loginPage.expectLoginError('Username and password do not match');
  });

  test('should show error when username is empty', async () => {
    await loginPage.login('', 'secret_sauce');
    await loginPage.expectLoginError('Username is required');
  });

  test('should show error when password is empty', async () => {
    await loginPage.login('standard_user', '');
    await loginPage.expectLoginError('Password is required');
  });

  test('should mask password input', async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
    await expect(page.getByLabel('Password')).toHaveAttribute('type', 'password');
  });
});
