const { test, expect} = require('@playwright/test');
//const { snapshot } = require('node:test');



test('record to file', async ({page, context}) => {
  
  await context.tracing.start(
  {
    snapshots:true,
    screenshots: true
  });

  await page.goto('https://www.saucedemo.com');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
   await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.locator('[data-test="logout-sidebar-link"]').click();
  await page.close();

    await context.tracing.stop(
  {
  path: 'test1_trace.zip'
  })
  
})