@Student
Feature: Bir kullanici olarak sitenin fonksiyonlarindan faydalanabilmek icin siteye kayit olabilmek istiyorum.

  @ST004RegisterTC01
  Scenario: Register sayfasinda registerForm elemntlerinin gorunur olmasini istiyorum
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "Register" butona tiklar ve "register" sayfasinda oldugunu dogrular
    * Student kullanicisi "Register IMG" elementinin gorunur oldugunu dogrular
    * Student kullanicisi "Register Form" elementinin gorunur oldugunu dogrular
    * Student kullanicisi "Register Submit" elementinin gorunur oldugunu dogrular
    * Student kullanicisi "Register Student" elementinin gorunur oldugunu dogrular
    * Student kullanicisi "Register Instructor" elementinin gorunur oldugunu dogrular
    * Student kullanicisi "Register Organization" elementinin gorunur oldugunu dogrular
    * Student kullanicisi "Register Email" elementinin gorunur oldugunu dogrular
    * Student kullanicisi "Register Full Name" elementinin gorunur oldugunu dogrular
    * Student kullanicisi "Register Password" elementinin gorunur oldugunu dogrular
    * Student kullanicisi "Register Confirm Password" elementinin gorunur oldugunu dogrular
    * Student kullanicisi "Register Check Box" elementinin gorunur oldugunu dogrular
    * Student kullanicisi "Register Sub Login Button" elementinin gorunur oldugunu dogrular
    * Student kullanicisi "Register Sub Login Button" butona tiklar ve "login" sayfasinda oldugunu dogrular

  @ST004RegisterTC02
  Scenario: Pozitive Student Register
  Bir kullanici olarak student kaydi olusturabilmek istiyorum
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "NAME" ve "PASSWORD" degerleri ile hesap olusturur
    * Student kullanicisi "Become instructor" butonun gornurlugu ile hesap olustugunu dogrular
    * Student kullanicisi hesap bilgilerini kayt defterine isler

  @ST004RegisterTC03
  Scenario: Negative Student Register Hatali Mail
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi hatali "NAME" ve "PASSWORD" degerleri ile hesap olusturur
    * Student kullanicisi "The email must be a valid" yazi elementi ile kayt olunamadigini dogrular

  @ST004RegisterTC04
  Scenario: Negative Student Register Hatali Password
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "ahmet" ve hatali password "insti" degerleri ile hesap olusturur
    * Student kullanicisi "The password must be at least" yazi elementi ile kayt olunamadigini dogrular



