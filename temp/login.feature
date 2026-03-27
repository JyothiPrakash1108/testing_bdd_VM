Feature: Login Functionality

Scenario: Login with valid credentials
Given User is on login page
When user enters username as "standard_user"
And user enters password as "secret_sauce"
And user clicks on login button 
Then user is logged in successfully
And user is able to navigate to products page

Scenario: Login with glitch user credentials
Given User is on login page
When user enters username as "performance_glistch_user"
And user enters password as "secret_sauce"
And user clicks on login button 
Then user is logged in successfully
And user is able to navigate to products page