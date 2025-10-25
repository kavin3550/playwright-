// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',                        // where your tests live
  timeout: 60 * 1000,                        // global timeout
  retries: 1,                                // retry failed tests once
  globalSetup: require.resolve('./global.setup.js'), // global login setup

  reporter: [
    ['list'],                                // console output
    ['html', { open: 'never' }],             // HTML report
    ['json', { outputFile: 'report.json' }], // JSON report
    ['junit', { outputFile: 'results.xml' }],// JUnit (for CI/CD)
  ],

  use: {
    headless: false,                         // show browser, set true for CI/CD
    storageState: './storageState.json',     // use logged-in session
    screenshot: 'only-on-failure',           // take screenshot only if test fails
    trace: 'retain-on-failure',              // keep trace on failure
    video: 'retain-on-failure',              // record video on failure
  },

  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
    {
      name: 'firefox',
      use: { browserName: 'firefox' },
    },
    {
      name: 'webkit',
      use: { browserName: 'webkit' },
    },
  ],
});
