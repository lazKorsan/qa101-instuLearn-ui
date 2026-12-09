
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


  @STR002VerifyElementsTC02
  Scenario Outline: Verify that the quick links navigate to the correct pages
    * The visitor navigates to "BASE_URL"
    * The visitor clicks the "<elementName>" button and verifies that the current page URL contains "<expectedUrl>"

    Examples:
      | elementName | expectedUrl |
      | Courses     | newest      |
      | Instructors | instructors |
      | Store       | products    |
      | Blog        | blog        |


  @STR002VerifyElementsTC03
  Scenario: Verify that the Courses page filters and options are visible and enabled
    * The visitor navigates to "BASE_URL"
    * The visitor verifies that the "Upcoming" radio button is visible and enabled on the Courses page
    * The visitor verifies that the "Free" radio button is visible and enabled on the Courses page
    * The visitor verifies that the "Discount" radio button is visible and enabled on the Courses page
    * The visitor verifies that the "Download" radio button is visible and enabled on the Courses page


  @STR002VerifyElementsTC04
  Scenario: Verify that the Cart and Notifications buttons on the homepage are visible but disabled
    * The visitor navigates to "BASE_URL"
    * The visitor verifies that the "Card" button is visible but disabled
    * The visitor verifies that the "Notifications" button is visible but disabled


  @STR002VerifyElementsTC05
  Scenario: Verify that the search text box is visible and searches can be performed
    * The visitor navigates to "BASE_URL"
    * The visitor searches for "Math" in the search box
    * The visitor verifies that they are on the "Math" search results page
    * The visitor prints the search results text and the number of products to the console
    * The visitor verifies that the number in the search results text matches the number of products found


  @STR002VerifyElementsTC06
  Scenario: Verify that the Start Learning button is visible and redirects to the appropriate page when clicked
    * The visitor navigates to "BASE_URL"
    * The visitor clicks the "Start learning" button and verifies that the current page URL contains "login"


  @STR002VerifyElementsTC07
  Scenario Outline: Verify that the quick links navigate to the correct pages
    * The visitor navigates to "BASE_URL"
    * The visitor clicks the "<elementName>" button and verifies that the current page URL contains "<expectedUrl>"

    Examples:
      | elementName | expectedUrl |
      | Login       | login       |
      | Register    | register    |

