@Student
Feature: Kayitli bir kullanici olarak şifremi unuttugumda işlem yapabilecegim bir sayfa istiyorum.

  @ST017ForgotPasswordTC01
  Scenario: Forgot your Password elementleri gorunurluk testi
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "Forgot your password" ve "Password Recovery" ve "Email" ve "Reset Password" ve "Request done successfully" elementlerinin gorunurluk testlerini yapar

  @ST017ForgotPasswordTC02
  Scenario: forget-password sayfasından Login sayfasına geçiş yapılabilmelidir.
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "forgot password" sayfasindan "login" sayfasina yonlendirildigini dogrular
