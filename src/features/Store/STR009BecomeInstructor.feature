@Visitor
Feature: As a visitor, I should be able to see the Become an Instructor heading and its elements in the homepage body section

  @STR009BecomeInstructorTC01
  Scenario Outline: Verify the visibility of the Become an Instructor heading and its elements in the homepage body section
    * The visitor navigates to "BASE_URL"
    * The visitor verifies the visibility of the "<el1>", "<el2>", "<el3>", and "<el4>" elements in the body section

    Examples:
      | el1                  | el2                        | el3                  | el4                  |
      | Become an instructor | Are you interested to be a | Become an Instructor | Become an instructor |

  @STR009BecomeInstructorTC02
  Scenario: Verify that the Become an Instructor button in the homepage body section redirects to the login page
    * The visitor navigates to "BASE_URL"
    * The visitor finds and clicks the "Become an Instructor" button and verifies that the current page URL contains "login"