import { test, expect } from '@playwright/test';
import { LoginPage, SignupPage } from './fixtures/page-objects';
import { testUser, invalidCredentials, weakPasswords } from './fixtures/test-data';

test.describe('Login Page', () => {
  test('should display login form with all elements', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await expect(page.getByRole('heading', { name: /schedula/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /login/i })).toBeVisible();
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.signupLink).toBeVisible();
    await expect(loginPage.forgotPasswordLink).toBeVisible();
  });

  test('should show error with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(invalidCredentials.email, invalidCredentials.password);

    await expect(loginPage.errorAlert).toBeVisible();
  });

  test('should show error with empty fields', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // Try to submit with empty fields
    await loginPage.loginButton.click();

    // HTML5 validation should prevent submission
    await expect(loginPage.emailInput).toHaveAttribute('required', '');
  });

  test('should navigate to signup page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.signupLink.click();

    await expect(page).toHaveURL(/\/signup/);
  });

  test('should navigate to forgot password page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.forgotPasswordLink.click();

    await expect(page).toHaveURL(/\/forgot-password/);
  });

  test('should show loading state during login attempt', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.emailInput.fill(testUser.email);
    await loginPage.passwordInput.fill(testUser.password);
    await loginPage.loginButton.click();

    // Button should show loading state
    await expect(loginPage.loginButton).toBeDisabled();
  });
});

test.describe('Signup Page', () => {
  test('should display signup form with all elements', async ({ page }) => {
    const signupPage = new SignupPage(page);
    await signupPage.goto();

    await expect(page.getByRole('heading', { name: /schedula/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /sign up/i })).toBeVisible();
    await expect(signupPage.firstNameInput).toBeVisible();
    await expect(signupPage.lastNameInput).toBeVisible();
    await expect(signupPage.emailInput).toBeVisible();
    await expect(signupPage.passwordInput).toBeVisible();
    await expect(signupPage.confirmPasswordInput).toBeVisible();
    await expect(signupPage.signupButton).toBeVisible();
    await expect(signupPage.loginLink).toBeVisible();
  });

  test('should show error when passwords do not match', async ({ page }) => {
    const signupPage = new SignupPage(page);
    await signupPage.goto();

    await signupPage.signup(
      testUser.firstName,
      testUser.lastName,
      `test-${Date.now()}@example.com`,
      testUser.password,
      'DifferentPassword123!'
    );

    await expect(signupPage.errorAlert).toBeVisible();
    await expect(signupPage.errorAlert).toContainText(/passwords do not match/i);
  });

  test('should navigate to login page', async ({ page }) => {
    const signupPage = new SignupPage(page);
    await signupPage.goto();
    await signupPage.loginLink.click();

    await expect(page).toHaveURL(/\/login/);
  });

  test('should require all fields', async ({ page }) => {
    const signupPage = new SignupPage(page);
    await signupPage.goto();

    // Try to submit with empty fields
    await signupPage.signupButton.click();

    // HTML5 validation should prevent submission
    await expect(signupPage.firstNameInput).toHaveAttribute('required', '');
  });

  test('should show loading state during signup attempt', async ({ page }) => {
    const signupPage = new SignupPage(page);
    await signupPage.goto();

    const uniqueEmail = `test-${Date.now()}@example.com`;
    await signupPage.signup(
      testUser.firstName,
      testUser.lastName,
      uniqueEmail,
      testUser.password
    );

    // Button should show loading state briefly
    await expect(signupPage.signupButton).toBeDisabled();
  });
});

test.describe('Password Reset', () => {
  test('should display forgot password form', async ({ page }) => {
    await page.goto('/forgot-password');

    await expect(page.getByRole('heading', { name: /schedula/i })).toBeVisible();
    await expect(page.locator('#email')).toBeVisible();
    await expect(page.getByRole('button', { name: /reset|send|submit/i })).toBeVisible();
  });

  test('should navigate back to login', async ({ page }) => {
    await page.goto('/forgot-password');

    await page.getByRole('link', { name: /login|back/i }).click();
    await expect(page).toHaveURL(/\/login/);
  });
});
