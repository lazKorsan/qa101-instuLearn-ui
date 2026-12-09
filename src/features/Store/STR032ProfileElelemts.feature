@Visitor
Feature: As a registered user, I want to have a section in my dashboard where I can view my profile information.

  @STR032ProfileElelemtsTC01
  Scenario: Verify that the About, Courses, Articles, Badges, and Reserve a Meeting elements are visible
    * The visitor navigates to "BASE_URL"
    * The visitor creates an Instructor account using the "NAME" and "PASSWORD" values
    * The visitor verifies the visibility of the "About", "Courses", "Articles", "Badges", and "Reserve a meeting" elements on the Profile page


  @STR032ProfileElelemtsTC02
  Scenario: Verify that the My Profile link in the Dashboard sidebar is visible and enabled
    * The visitor navigates to "BASE_URL"
    * The visitor logs in to the website using the "MAIL" and "PASSWORD" values
    * The visitor clicks the "My Profile" button and verifies that they are on the "profile" page


