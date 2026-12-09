@Visitor
Feature: As a user, I want to log in to the website using my registered email and password.

  @STR005LoginTestTC01
  Scenario: Verify that the Login Form elements are visible on the Login page
    * The visitor navigates to "BASE_URL"
    * The visitor clicks the "Login" button and verifies that the current page URL contains "login"
    * The visitor verifies that the "Login IMG" element is visible
    * The visitor verifies that the "Login Form" element is visible
    * The visitor verifies that the "Login Email Box" element is visible
    * The visitor verifies that the "Login Password Box" element is visible
    * The visitor verifies that the "forgot your password" element is visible


  @STR005LoginTestTC02
  Scenario: Positive Login Test
  Verify that the user can log in to the website by entering valid credentials into the Login form and clicking the Login button.
    * The visitor navigates to "BASE_URL"
    * The visitor logs in to the website using the "MAIL" and "PASSWORD" values
    * The visitor verifies that the current page URL contains "panel"


  @STR005LoginTestTC03
  Scenario: Negative Login Test with an Invalid Email
    * The visitor navigates to "BASE_URL"
    * The visitor attempts to log in to the website using the invalid email "ahmet2222222@instuLearn.com" and the "PASSWORD" value
    * The visitor verifies that login was unsuccessful by checking the visibility of the "The selected email is invalid." text element

  @STR005LoginTestTC04
  Scenario: Negative Login Test with an Invalid Password
    * The visitor navigates to "BASE_URL"
    * The visitor attempts to log in to the website using the "MAIL" and the invalid password "insti" values
    * The visitor verifies that login was unsuccessful by checking the visibility of the "The password must be at least 6 characters." text element











