@Visitor
Feature: As a user, I want to have a section in the homepage body where I can browse and purchase products related to my courses.

  @STR005ScrollTestTC01
  Scenario: Verify that product cards are displayed under the "Store Products" heading in the homepage body section
    * The visitor navigates to "BASE_URL"
    * The visitor finds the "Store Products Explore" text element and verifies that it is visible
    * The visitor prints the product details to the console


  @STR005ScrollTestTC02
  Scenario: Verify that the All Products button is visible and enabled and displays all products when clicked
    * The visitor navigates to "BASE_URL"
    * The visitor finds the "All Products" text element and verifies that it is visible
    * The visitor clicks the "All Products" button and verifies that the current page URL contains "products"
    * The visitor prints the product details to the console