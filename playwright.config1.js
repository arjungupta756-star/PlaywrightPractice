// @ts-check
import { defineConfig, devices } from '@playwright/test';


export default defineConfig({
  testDir: './tests',
  reporter: 'html',
  timeout : 30*1000,
  retries:1,
  workers: 2,

  expect:
  {
    timeout:5000
  },
projects:
[
{
name: "chrome",
use:
{
browserName : 'chromium',
headless : false,
screenshot : 'only-on-failure',
trace: 'retain-on-failure',
//viewport : {width:720,height:720}
...devices["Desktop Chrome"],
permissions: ['geolocation'],
ignoreHttpsError : true,
video: 'on-first-retry'
}
},

{
name: "safari",
use:
{
  browserName : "webkit",
  headless : true,
screenshot : 'only-on-failure',
trace: 'retain-on-failure'
}
}

]
 
});

