Feature: Product management

Background: User is logged in
Given User is on login page
When user enters username as "standard_user"
And user enters password as "secret_sauce"
And user clicks on login button 
Then user is logged in successfully
And user is able to navigate to products page

Scenario: User adds a product to the cart
Given the user is logged in
When the user clicks on "Add to Cart"
Then the product is added to the cart successfully

Scenario: Remove the product that is already added in cart
Given the user is logged in
And user have a product in cart
When user clicks on remove form cart
Then product is removed from the cart successfully