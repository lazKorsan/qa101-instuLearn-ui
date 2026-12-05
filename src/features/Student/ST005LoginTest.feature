@Student
Feature: Bir kullanici olarak siteye kaydoldugum email ve password bilgilerimle login olabilmek istiyorum.

  @ST005LoginTestTC01
  Scenario: Login Page sayfasinda LoginForm elementlerinin gorunur olmasini istiyorum
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "Login" butona tiklar ve "login" sayfasinda oldugunu dogrular
    * Student kullanicisi "Login IMG" elementinin gorunur oldugunu dogrular
    * Student kullanicisi "Login Form" elementinin gorunur oldugunu dogrular
    * Student kullanicisi "Login Email Box" elementinin gorunur oldugunu dogrular
    * Student kullanicisi "Login Password Box" elementinin gorunur oldugunu dogrular
    * Student kullanicisi "forgot your password" elementinin gorunur oldugunu dogrular

  @ST005LoginTestTC02
  Scenario: Pozitive Login Test
  Login formuna gecerli bilgiler girilip Login butonuna tiklandiginda sisteme giris yapilabilmeli.
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "MAIL" ve "PASSWORD" degerleri ile siteye giris yapar
    * Student kullanicisi "panel" sayfasinda oldugunu dogrular

  @ST005LoginTestTC03
  Scenario: Negative Login Test Hatali mail
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi hatali mail "ahmet2222222@instuLearn.com" ve "PASSWORD" degerleri ile siteye giris yapar
    * Student kullanicisi "The selected email is invalid." yazi elementi giris yapilamadigini dogrular

  @ST005LoginTestTC04
  Scenario: Negative Login Test Hatali password
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "MAIL" ve hatali password "insti" degerleri ile siteye giris yapar
    * Student kullanicisi "The password must be at least 6 characters." yazi elementi giris yapilamadigini dogrular


