@Dashboard @DB004RegisterTest
Feature: Bir ziyaretci olarak siteye kayit olabilmek istiyorum.

  @DB004RegisterTestTC01
  Scenario: Ana sayfa ust barinda register linki gorunur ve aktif olmali
    * Dashboard kullanicisi "BASE_URL" anasayfasina gider ve erisebildigini dogrular
    * Dashboard kullanicisi "Register" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi "Register" elementlerinin aktif oldugunu dogrular
    * Dashboard kullanicisi "Register" elementine tiklar ve "/register" sayfasina gittigini dogrular

  @DB004RegisterTestTC02
  Scenario: Register sayfasinin sol bolumunde resim gorunur olmali
    * Dashboard kullanicisi "register" sayfasina gider
    * Dashboard kullanicisi "Register image" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi "Register image" elementinin sayfanin "left" tarafinda oldugunu dogrular

  @DB004RegisterTestTC03
  Scenario: Register sayfasinin sag bolumunde Signup formu gorunur olmali
    * Dashboard kullanicisi "register" sayfasina gider
    * Dashboard kullanicisi "Signup title, Email, Password, Retype password" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi "Signup title" elementinin sayfanin "right" tarafinda oldugunu dogrular

  @DB004RegisterTestTC04
  Scenario: Signup formunun altinda signup butonu gorunur ve aktif olmali
    * Dashboard kullanicisi "register" sayfasina gider
    * Dashboard kullanicisi "Signup" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi "Signup" elementlerinin aktif oldugunu dogrular
    * Dashboard kullanicisi "Signup" elementinin "Retype password" elementinin altinda oldugunu dogrular

  @DB004RegisterTestTC05
  Scenario: Account type butonlari gorunur ve secilebilir olmali
    * Dashboard kullanicisi "register" sayfasina gider
    * Dashboard kullanicisi "Student, Instructor, Organization" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi "Student" account type secenegini secer ve secildigini dogrular
    * Dashboard kullanicisi "Instructor" account type secenegini secer ve secildigini dogrular
    * Dashboard kullanicisi "Organization" account type secenegini secer ve secildigini dogrular

  @DB004RegisterTestTC06
  Scenario: Signup formunda Email, Full Name, Password ve Retype Password bos birakilamaz
    * Dashboard kullanicisi "register" sayfasina gider
    * Dashboard kullanicisi "Signup" elementine tiklar
    * Dashboard kullanicisi "/register" sayfasinda kaldigini dogrular
    * Dashboard kullanicisi "The email field is required." mesajinin gorundugunu dogrular
    * Dashboard kullanicisi "The full name field is required." mesajinin gorundugunu dogrular
    * Dashboard kullanicisi "The password field is required." mesajinin gorundugunu dogrular
    * Dashboard kullanicisi "The password confirmation field is required." mesajinin gorundugunu dogrular

  @DB004RegisterTestTC07
  Scenario: Register olabilmek icin terms checkbox'inin secilmesi zorunlu olmali
    * Dashboard kullanicisi "register" sayfasina gider
    * Dashboard kullanicisi register formunu "UNIQUE_EMAIL", "Nihan Test", "Test.12345!", "Test.12345!" degerleri ile doldurur
    * Dashboard kullanicisi "Signup" elementine tiklar
    * Dashboard kullanicisi "/register" sayfasinda kaldigini dogrular
    * Dashboard kullanicisi "The term field is required." mesajinin gorundugunu dogrular

  @DB004RegisterTestTC08
  Scenario: Email girisi gecerli email kriterlerini saglamali
    * Dashboard kullanicisi "register" sayfasina gider
    * Dashboard kullanicisi register formunu "nihantest", "Nihan Test", "Test.12345!", "Test.12345!" degerleri ile doldurur
    * Dashboard kullanicisi terms checkbox'ini isaretler
    * Dashboard kullanicisi "Signup" elementine tiklar
    * Dashboard kullanicisi "/register" sayfasinda kaldigini dogrular
    * Dashboard kullanicisi "The email must be a valid email address." mesajinin gorundugunu dogrular

  @DB004RegisterTestTC09
  Scenario: Password girisi gecerli sifre kriterlerini saglamali (min 8 karakter)
    * Dashboard kullanicisi "register" sayfasina gider
    * Dashboard kullanicisi register formunu "UNIQUE_EMAIL", "Nihan Test", "Ab.1", "Ab.1" degerleri ile doldurur
    * Dashboard kullanicisi terms checkbox'ini isaretler
    * Dashboard kullanicisi "Signup" elementine tiklar
    * Dashboard kullanicisi "/register" sayfasinda kaldigini dogrular
    * Dashboard kullanicisi "The password must be at least" ile baslayan hata mesajinin "The password must be at least 8 characters." oldugunu dogrular

  @DB004RegisterTestTC10
  Scenario: Signup sayfasindan Login sayfasina gecis yapilabilmeli
    * Dashboard kullanicisi "register" sayfasina gider
    * Dashboard kullanicisi "Form login" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi "Form login" elementine tiklar ve "/login" sayfasina gittigini dogrular