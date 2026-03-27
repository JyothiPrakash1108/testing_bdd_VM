import {test,expect} from '@playwright/test';
import { createBdd } from 'playwright-bdd';
const {Given,When,Then} = createBdd();


Given('User is on login page', async ({page}) => {
  await page.goto("https://www.saucedemo.com/");
});

When('user enters username as {string}', async ({page}, arg: string) => {
  await page.getByPlaceholder("Username").fill(arg);
});

When('user enters password as {string}', async ({page}, arg: string) => {
  await page.getByPlaceholder("Password").fill(arg);
});

When('user clicks on login button', async ({page}) => {
  await page.locator("#login-button").click();
});

Then('user is logged in successfully', async ({page}) => {
  var url = await page.url();
  console.log("URL  "+url);
  await page.waitForTimeout(3000);
  await expect(url).toBe("https://www.saucedemo.com/inventory.html");
});

Then('user is able to navigate to products page', async ({page}) => {
    var actual_name =  await page.getByText("Products").textContent();
    await expect(actual_name).toBe("Products");
});

