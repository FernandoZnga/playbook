/**
 * Test data and fixtures for Schedula E2E tests
 */

export const testUser = {
  email: process.env.TEST_USER_EMAIL || 'test@schedula.dev',
  password: process.env.TEST_USER_PASSWORD || 'Test123!@#',
  firstName: process.env.TEST_USER_FIRST_NAME || 'Test',
  lastName: process.env.TEST_USER_LAST_NAME || 'User',
};

export const invalidCredentials = {
  email: 'invalid@example.com',
  password: 'WrongPassword123!',
};

export const weakPasswords = [
  'short1!',           // Too short
  'nouppercase1!',     // No uppercase
  'NOLOWERCASE1!',     // No lowercase
  'NoNumbers!',        // No numbers
  'NoSpecialChar1',    // No special characters
];

export const activityTypes = [
  'DOCTOR_APPOINTMENT',
  'CALL',
  'MEETING',
  'GYM',
  'GROCERY_RUN',
  'STUDY_SESSION',
  'PAY_BILLS',
  'CAR_MAINTENANCE',
  'DENTIST_APPOINTMENT',
  'HAIRCUT',
  'WORKOUT',
  'LUNCH_MEETING',
  'TEAM_STANDUP',
  'CLIENT_CALL',
  'PERSONAL_TIME',
  'OTHER',
] as const;

export const completionOutcomes = [
  'COMPLETED_OK',
  'NO_SHOW',
  'DID_NOT_ANSWER',
  'CANCELLED',
  'FAILED',
] as const;

export const sampleActivities = {
  scheduled: {
    title: 'Test Scheduled Activity',
    activityType: 'MEETING',
    notes: 'This is a test activity',
  },
  recorded: {
    title: 'Test Recorded Activity',
    activityType: 'CALL',
    notes: 'This is a completed activity',
    completionOutcome: 'COMPLETED_OK',
  },
};
