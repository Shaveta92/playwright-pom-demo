// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { on } from 'events';


export default defineConfig({
  testDir: './tests/demo',
  
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    browserName:'chromium',
    headless:false,
    screenshot:'on'

  }

  
});
