@Visitor
Feature: As a user, I want to be able to register on the website so that I can use its features

  @STR004RegisterTC01
  Scenario: Verify that the registration form elements are visible on the Register page
    * The visitor navigates to "BASE_URL"
    * The visitor clicks the "Register" button and verifies that the current page URL contains "register"
    * The visitor verifies that the "Register IMG" element is visible
    * The visitor verifies that the "Register Form" element is visible
    * The visitor verifies that the "Register Submit" element is visible
    * The visitor verifies that the "Register Student" element is visible
    * The visitor verifies that the "Register Instructor" element is visible
    * The visitor verifies that the "Register Organization" element is visible
    * The visitor verifies that the "Register Email" element is visible
    * The visitor verifies that the "Register Full Name" element is visible
    * The visitor verifies that the "Register Password" element is visible
    * The visitor verifies that the "Register Confirm Password" element is visible
    * The visitor verifies that the "Register Check Box" element is visible
    * The visitor verifies that the "Register Sub Login Button" element is visible
    * The visitor clicks the "Register Sub Login Button" button and verifies that the current page URL contains "login"

  @STR004RegisterTC02
  Scenario: Positive Visitor Registration
  As a user, I want to create a student account
    * The visitor navigates to "BASE_URL"
    * The visitor creates an account using the "NAME" and "PASSWORD" values
    * The visitor verifies that the account has been created by checking the visibility of the "Become instructor" button
    * The visitor saves the account details in the log file

  @STR004RegisterTC03
  Scenario: Negative Visitor Registration with an Invalid Email
    * The visitor navigates to "BASE_URL"
    * The visitor creates an account using an invalid email with the "NAME" and "PASSWORD" values
    * The visitor verifies that registration was unsuccessful by checking the visibility of the "The email must be a valid" text element

  @STR004RegisterTC04
  Scenario: Negative Visitor Registration with an Invalid Password
    * The visitor navigates to "BASE_URL"
    * The visitor creates an account using "ahmet" and the invalid password "insti"
    * The visitor verifies that registration was unsuccessful by checking the visibility of the "The password must be at least" text element