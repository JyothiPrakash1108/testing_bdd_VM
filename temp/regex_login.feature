Feature: Login Functionality

Scenario: Login with valid credentials
Given User is on login page
When user enters username as "<username>"
And user enters password as "<password>"
And user clicks on login button 
Then user is logged in successfully
And user is able to navigate to products page
Examples:
|username                   |  password     |
|standard_user              | secret_sauce  |
|performane_glitch_user     | secret_sauce  |
|problem_user               | secret_sauce  |
|error_user                 | secret_sauce  |
|visual_user                | secret_sauce  |