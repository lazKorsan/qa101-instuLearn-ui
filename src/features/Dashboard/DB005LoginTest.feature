@Dashboard @DB005LoginTest
Feature: Bir kullanici olarak siteye kaydoldugum email ve password bilgilerimle login olabilmek istiyorum.

  @DB005LoginTestTC01
  Scenario: Ana sayfa ust barinda Login linki gorunur ve aktif olmali
    * Dashboard kullanicisi "BASE_URL" anasayfasina gider ve erisebildigini dogrular
    * Dashboard kullanicisi "Login" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi "Login" elementlerinin aktif oldugunu dogrular
    * Dashboard kullanicisi "Login" elementine tiklar ve "/login" sayfasina gittigini dogrular

  @DB005LoginTestTC02
  Scenario: Login sayfasinin sol bolumunde ilgili resim gorunur olmali
    * Dashboard kullanicisi "login" sayfasina gider
    * Dashboard kullanicisi "Login image" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi "Login image" elementinin sayfanin "left" tarafinda oldugunu dogrular

  @DB005LoginTestTC03
  Scenario: Login sayfasinin sag bolumunde Login formu ve "Log in to your account" yazisi gorunur olmali
    * Dashboard kullanicisi "login" sayfasina gider
    * Dashboard kullanicisi "Login title, Login email, Login password" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi "Login title" elementinin sayfanin "right" tarafinda oldugunu dogrular

  @DB005LoginTestTC04
  Scenario: Login form icinde email ve password textboxlar gorunur ve aktif olmali
    * Dashboard kullanicisi "login" sayfasina gider
    * Dashboard kullanicisi "Login email, Login password" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi "Login email, Login password" elementlerinin aktif oldugunu dogrular
    * Dashboard kullanicisi "Login email, Login password" elementlerinin yazilabilir oldugunu dogrular

  @DB005LoginTestTC05
  Scenario: Login formunun altinda Login butonu gorunur ve aktif olmali
    * Dashboard kullanicisi "login" sayfasina gider
    * Dashboard kullanicisi "Login button" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi "Login button" elementlerinin aktif oldugunu dogrular
    * Dashboard kullanicisi "Login button" elementinin "Login password" elementinin altinda oldugunu dogrular

  @DB005LoginTestTC06
  Scenario: Login sayfasindan Forgot your password? sayfasina gecis yapilabilmeli
    * Dashboard kullanicisi "login" sayfasina gider
    * Dashboard kullanicisi "Forgot password" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi "Forgot password" elementine tiklar ve yeni sekmede "/forget-password" sayfasinin acildigini dogrular

  @DB005LoginTestTC07
  Scenario: Login sayfasindan Register sayfasina gecis yapilabilmeli
    * Dashboard kullanicisi "login" sayfasina gider
    * Dashboard kullanicisi "Signup link" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi "Signup link" elementine tiklar ve "/register" sayfasina gittigini dogrular

  @DB005LoginTestTC08
  Scenario: Login formuna gecersiz bilgiler girilip Login butonuna tiklandiginda hata mesajlari goruntulenmeli
    * Dashboard kullanicisi "login" sayfasina gider
    * Dashboard kullanicisi "Login button" elementine tiklar
    * Dashboard kullanicisi "/login" sayfasinda kaldigini dogrular
    * Dashboard kullanicisi "The email field is required." mesajinin gorundugunu dogrular
    * Dashboard kullanicisi "The password field is required." mesajinin gorundugunu dogrular
    * Dashboard kullanicisi login formunu "nihan@test.com", "yanlis123" degerleri ile doldurur
    * Dashboard kullanicisi "Login button" elementine tiklar
    * Dashboard kullanicisi "/login" sayfasinda kaldigini dogrular
    * Dashboard kullanicisi "The selected email is invalid." mesajinin gorundugunu dogrular

  @DB005LoginTestTC09
  Scenario: Login formuna gecerli bilgiler girilip Login butonuna tiklandiginda sisteme giris yapilabilmeli
    * Dashboard kullanicisi "login" sayfasina gider
    * Dashboard kullanicisi login formunu "MAIL", "PASSWORD" degerleri ile doldurur
    * Dashboard kullanicisi "Login button" elementine tiklar
    * Dashboard kullanicisi "/panel" sayfasina yonlendirildigini dogrular