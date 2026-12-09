@Visitor
Feature: As a registered user, I want a page where I can reset my password when I forget it.

  @STR017ForgotPasswordTC01
  Scenario: Verify the visibility of the Forgot Your Password page elements
    * The visitor navigates to "BASE_URL"
    * The visitor verifies the visibility of the "Forgot your password", "Password Recovery", "Email", "Reset Password", and "Request done successfully" elements


  @STR017ForgotPasswordTC02
  Scenario: Verify that the user can navigate from the Forgot Password page to the Login page
    * The visitor navigates to "BASE_URL"
    * The visitor verifies that they are redirected from the "Forgot Password" page to the "Login" page