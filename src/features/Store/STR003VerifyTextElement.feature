@Visitor
Feature: As a visitor, I should be able to see the website slogan

  @STR003VerifyTextElementTC01
  Scenario: Verify that the "Transform Your Future with InstuLearn..." heading is visible in the homepage body section
    * The visitor navigates to "BASE_URL"
    * The visitor verifies that the "Transform Your Future with InstuLearn..." text element is visible
    * The visitor verifies that the "Search Box" is visible
    * The visitor verifies that the "Search" button is visible and enabled