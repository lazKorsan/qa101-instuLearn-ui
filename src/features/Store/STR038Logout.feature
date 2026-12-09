@Visitor
Feature: As a registered user, I want to log out of the website securely.

  @STR038LogoutTC01V1
  Scenario: Verify that the user can log out by clicking the Logout link on the Dashboard page
    * The visitor navigates to "BASE_URL"
    * The visitor logs in to the website using the "MAIL" and "PASSWORD" values
    * The visitor clicks the "Log out" button on the Dashboard page and verifies that they have logged out by checking the visibility of the "Start learning" button


  @STR038LogoutTC01V2
  Scenario Outline: Verify that the user can log out by clicking the Logout link on the Dashboard page
    * The visitor navigates to "BASE_URL"
    * The visitor logs in to the website using the "MAIL" and "PASSWORD" values
    * The visitor clicks the "<elementName1>" button on the Dashboard page and verifies that they have logged out by checking the visibility of the "<elementName2>" button

    Examples:
      | elementName1 | elementName2   |
      | Log out      | Start learning |



  @STR038LogoutTC02
  Scenario: Verify that the user can log out by clicking the Log out link on the Home page
    * The visitor navigates to "BASE_URL"
    * The visitor logs in to the website using the "MAIL" and "PASSWORD" values
    * The visitor clicks the "Log out" button on the Home page and verifies that they have logged out by checking the visibility of the "Start learning" button


  @STR038LogoutTC02V2
  Scenario Outline: Verify that the user can log out by clicking the Log out link on the Home page
    * The visitor navigates to "BASE_URL"
    * The visitor logs in to the website using the "MAIL" and "PASSWORD" values
    * The visitor clicks the "<el1>" button on the Home page and verifies that they have logged out by checking the visibility of the "<el2>" button

    Examples:
      | el1     | el2            |
      | Log out | Start learning |








