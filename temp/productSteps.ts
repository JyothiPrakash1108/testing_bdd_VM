import {test , expect} from '@playwright/test';
import { createBdd} from 'playwright-bdd';
const { Given, When, Then } = createBdd();
/*
    Created By : Jyothi Prakash
    Reviewed By : Kunal
    Description : Adding valid product to the cart
*/

Given('User is on login page', async ({a}) => {
  await a.goto()
});

When('user enters username as {string}', async ({}, arg) => {
  // Step: When user enters username as "standard_user"
  // From: tests\features\product.feature:5:1
});

When('user enters password as {string}', async ({}, arg) => {
  // Step: And user enters password as "secret_sauce"
  // From: tests\features\product.feature:6:1
});

When('user clicks on login button', async ({}) => {
  // Step: And user clicks on login button
  // From: tests\features\product.feature:7:1
});

Then('user is logged in successfully', async ({}) => {
  // Step: Then user is logged in successfully
  // From: tests\features\product.feature:8:1
});

Then('user is able to navigate to products page', async ({}) => {
  // Step: And user is able to navigate to products page
  // From: tests\features\product.feature:9:1
});

Given('the user is logged in', async ({}) => {
  // Step: Given the user is logged in
  // From: tests\features\product.feature:12:1
});

When('the user clicks on {string}', async ({}, arg) => {
  // Step: When the user clicks on "Add to Cart"
  // From: tests\features\product.feature:13:1
});

Then('the product is added to the cart successfully', async ({}) => {
  // Step: Then the product is added to the cart successfully
  // From: tests\features\product.feature:14:1
});


/*
    Created By : Jyothi Prakash
    Reviewed By : Kunal
    Description : Adding valid product to the cart
*/


Given('User is on login page', async ({}) => {
  // Step: Given User is on login page
  // From: tests\features\product.feature:4:1
});

When('user enters username as {string}', async ({}, arg) => {
  // Step: When user enters username as "standard_user"
  // From: tests\features\product.feature:5:1
});

When('user enters password as {string}', async ({}, arg) => {
  // Step: And user enters password as "secret_sauce"
  // From: tests\features\product.feature:6:1
});

When('user clicks on login button', async ({}) => {
  // Step: And user clicks on login button
  // From: tests\features\product.feature:7:1
});

Then('user is logged in successfully', async ({}) => {
  // Step: Then user is logged in successfully
  // From: tests\features\product.feature:8:1
});

Then('user is able to navigate to products page', async ({}) => {
  // Step: And user is able to navigate to products page
  // From: tests\features\product.feature:9:1
});

Given('the user is logged in', async ({}) => {
  // Step: Given the user is logged in
  // From: tests\features\product.feature:12:1
});

When('the user clicks on {string}', async ({}, arg) => {
  // Step: When the user clicks on "Add to Cart"
  // From: tests\features\product.feature:13:1
});

Then('the product is added to the cart successfully', async ({}) => {
  // Step: Then the product is added to the cart successfully
  // From: tests\features\product.feature:14:1
});

Given('user have a product in cart', async ({}) => {
  // Step: And user have a product in cart
  // From: tests\features\product.feature:18:1
});
