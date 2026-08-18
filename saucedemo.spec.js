import {test} from '@playwright/test';
test ("SauceDemo jenkins", async ({page}) =>{
await page.goto("https://www.saucedemo.com/");
await page.locator('//input[@id="user-name"]');
await page.locator('//input[@id="password"]');
await page.getByRole('//input[@id="login-button"]');
await page.waitForTimeout(5000);


});