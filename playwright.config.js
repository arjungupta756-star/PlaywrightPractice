// @ts-check
import { defineConfig, devices } from '@playwright/test';


export default defineConfig({
  testDir: './tests',
  reporter: 'html',
  timeout : 30*1000,

  expect:
  {
    timeout:5000
  },

  use:
  {
    browserName: 'chromium',
    headless : false,
    screenshot: 'on', //only-on-failure
    trace : 'on'
  }

});

