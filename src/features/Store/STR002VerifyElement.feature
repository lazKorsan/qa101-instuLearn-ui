
Feature: Website Navigation Buttons Visibility

  As a website visitor
  I want to see the general navigation buttons
  So that I can easily navigate through the website

  @STR002VerifyElementsTC01
  Scenario: Verify that the top navigation bar displays all navigation links
    * The visitor navigates to "BASE_URL"
    * The "Home" button should be visible and enabled
    * The "Courses" button should be visible and enabled
    * The "Instructors" button should be visible and enabled
    * The "Store" button should be visible and enabled
    * The "Blog" button should be visible and enabled