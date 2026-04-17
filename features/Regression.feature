Feature: Ecommerce

Scenario: Register a new user
    Given launch the ecommerce application
    When new user is registered with the user details 
    Then new user should be created and login should be successful with that user

@test
Scenario: Login to the ecommerce platform
    Given launch the ecommerce application
    When the email "mownika.n6@gmail.com" and password "Mownika123#" are given for login
    Then user should be logged in successfully