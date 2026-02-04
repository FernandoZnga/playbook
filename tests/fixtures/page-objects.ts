import { Page, Locator } from '@playwright/test';

/**
 * Page Object for Login page
 */
export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorAlert: Locator;
  readonly signupLink: Locator;
  readonly forgotPasswordLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.getByRole('button', { name: /login/i });
    this.errorAlert = page.getByRole('alert');
    this.signupLink = page.getByRole('link', { name: /sign up/i });
    this.forgotPasswordLink = page.getByRole('link', { name: /forgot password/i });
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

/**
 * Page Object for Signup page
 */
export class SignupPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly signupButton: Locator;
  readonly errorAlert: Locator;
  readonly successAlert: Locator;
  readonly loginLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('#firstName');
    this.lastNameInput = page.locator('#lastName');
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.confirmPasswordInput = page.locator('#confirmPassword');
    this.signupButton = page.getByRole('button', { name: /sign up/i });
    this.errorAlert = page.locator('.MuiAlert-standardError');
    this.successAlert = page.locator('.MuiAlert-standardSuccess');
    this.loginLink = page.getByRole('link', { name: /login/i });
  }

  async goto() {
    await this.page.goto('/signup');
  }

  async signup(firstName: string, lastName: string, email: string, password: string, confirmPassword?: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(confirmPassword ?? password);
    await this.signupButton.click();
  }
}

/**
 * Page Object for Dashboard page
 */
export class DashboardPage {
  readonly page: Page;
  readonly appTitle: Locator;
  readonly userDisplay: Locator;
  readonly logoutButton: Locator;
  readonly totalActivitiesCard: Locator;
  readonly scheduledCard: Locator;
  readonly completedCard: Locator;
  readonly addActivityButton: Locator;
  readonly listViewButton: Locator;
  readonly calendarViewButton: Locator;
  readonly showDeletedSwitch: Locator;
  readonly activityCards: Locator;
  readonly emptyMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.appTitle = page.getByRole('heading', { name: /schedula/i }).first();
    this.userDisplay = page.locator('.MuiToolbar-root').getByText(/\w+ \w+/);
    this.logoutButton = page.getByRole('button', { name: /logout/i });
    this.totalActivitiesCard = page.getByText('Total Activities').locator('..');
    this.scheduledCard = page.getByText('Scheduled').first().locator('..');
    this.completedCard = page.getByText('Completed').first().locator('..');
    this.addActivityButton = page.getByRole('button', { name: /add activity/i });
    this.listViewButton = page.getByRole('button', { name: /list/i });
    this.calendarViewButton = page.getByRole('button', { name: /calendar/i });
    this.showDeletedSwitch = page.getByLabel(/show deleted/i);
    this.activityCards = page.locator('.MuiCard-root').filter({ has: page.locator('.MuiChip-root') });
    this.emptyMessage = page.getByText(/no activities yet/i);
  }

  async goto() {
    await this.page.goto('/dashboard');
  }

  async logout() {
    await this.logoutButton.click();
  }

  async openAddActivityDialog() {
    await this.addActivityButton.click();
  }

  async switchToCalendarView() {
    await this.calendarViewButton.click();
  }

  async switchToListView() {
    await this.listViewButton.click();
  }
}

/**
 * Page Object for Add Activity Dialog
 */
export class AddActivityDialog {
  readonly page: Page;
  readonly dialog: Locator;
  readonly titleInput: Locator;
  readonly activityTypeSelect: Locator;
  readonly notesInput: Locator;
  readonly dateInput: Locator;
  readonly submitButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dialog = page.getByRole('dialog');
    this.titleInput = page.locator('#title');
    this.activityTypeSelect = page.locator('#activityType');
    this.notesInput = page.locator('#notes');
    this.dateInput = page.locator('input[type="datetime-local"]');
    this.submitButton = this.dialog.getByRole('button', { name: /add|create|save/i });
    this.cancelButton = this.dialog.getByRole('button', { name: /cancel/i });
  }

  async fillActivity(title: string, activityType: string, notes?: string) {
    await this.titleInput.fill(title);
    await this.activityTypeSelect.click();
    await this.page.getByRole('option', { name: new RegExp(activityType.replace(/_/g, ' '), 'i') }).click();
    if (notes) {
      await this.notesInput.fill(notes);
    }
  }

  async submit() {
    await this.submitButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }
}
