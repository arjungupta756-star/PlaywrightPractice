
Feature: Ecommerce


@Regression
Scenario: Order Place Validation

Given User login to system with "ArjunG756@gmail.com" and "ArjuMeen@1234g"
When product "ZARA COAT 3" is added
Then verify product "ZARA COAT 3" added
When user fills in the order details
Then verify order is created

@Validation
Scenario Outline: Validate multi login
Given User login to system with "<username>" and "<password>"
Then happy user

Examples:
|username|password|
|ArjunG756@gmail.com|ArjuMeen@1234g|
|ArjunG756@gmail.com|ArjuMeen@1234g12|