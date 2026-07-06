
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'html',

  //Run login once
  globalSetup: require.resolve('./global-setup'),

  use: {
    storageState: 'storageState.json',
    trace: 'on-first-retry',
    video: 'on',

    headless: false,
    launchOptions: {
      slowMo: 700, // 700ms delay per action
    },
  },

  projects: [
    {
      name: 'Google Chrome (system)',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
        video: 'retain-on-failure'
      },
    },

    // Uncomment if needed
    // {
    //   name: 'Microsoft Edge (system)',
    //   use: {
    //     ...devices['Desktop Edge'],
    //     channel: 'msedge',
    //   },
    // },
    // {
    //   name: 'Firefox (system)',
    //   use: {
    //     ...devices['Desktop Firefox'],
    //     channel: 'firefox',
    //   },
    // },
  ],
});
