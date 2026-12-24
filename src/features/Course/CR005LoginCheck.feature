@Course
  Feature: Login linki gorunur ve islevsel olmali

  @CR005LoginCheckTC01
  Scenario: Ana sayfa ust barinda Login linki gorunur ve aktif olmali.

    * Course kullanicisi "BASE_URL" sayfasina giris yapar
    * Course kullanicisi "login" linkinin gorunur ve aktif oldugunu dogrular

    @CR005LoginCheckTC02
  Scenario: Login sayfasinin sol bolumunde ilgili resim gorunur olmali.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "login" linkini tiklar
      * Course kullanicisi sayfasinin sol bolumunde resmi goruntuler

    @CR005LoginCheckTC03
  Scenario: Login sayfasinin sag bolumunde Login formu ve text(Log in to your account) gorunur olmali.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "login" linkini tiklar
      * Course kullanicisi sayfasinin sag bolumunde login formunu ve 'Log in to your account' yazisini gorunur oldugunu dogrular

    @CR005LoginCheckTC04
  Scenario: Login form içinde email ve password textboxlar görünür ve aktif olmalı

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "login" linkini tiklar
      * Course kullanicisi login formunda email ve password kutularinin gorunur ve aktif oldugunu dogrular

    @CR005LoginCheckTC05
  Scenario: Login formunun altinda Login butonu gorunur ve aktif olmali.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "login" linkini tiklar
      * Course kullanicisi login formunun alt kisminda login butonunun gorunur ve aktif oldugunu dogrular

    @CR005LoginCheckTC06
  Scenario: Login sayfasindan Forgot your password? sayfasina gecis yapilabilmeli.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "login" linkini tiklar
      * Course kullanicisi "Forgot your password" yazisini goruntuler ve tiklar
      * Course kullanicisi "Password Recovery" yazisini goruntuler

    @CR005LoginCheckTC07
  Scenario: Login sayfasindan Register sayfasina gecis yapilabilmeli.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "login" linkini tiklar
      * Course kullanicisi login formunun alt kisminda "Signup" linkini goruntuler ve tiklar
      * Course kullanicisi signup formunu goruntuler

    @CR005LoginCheckTC08
  Scenario: Login formuna gecersiz bilgiler girilip signIn butonuna tiklandiginda hata mesajlari goruntulenmeli.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "login" linkini tiklar
      * Course kullanicisi "gecersiz_Mail" ve "gecersiz_Password" bilgilerini girer
      * Course kullanicisi "login button" butonuna tiklar
      * Course kullanicisi 'The selected email is invalid.' ve 'The password field is required.' hata mesajlarini goruntuler

    @CR005LoginCheckTC09
  Scenario: Login formuna gecerli bilgiler girilip Login butonuna tiklandiginda sisteme giris yapilabilmeli.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "login" linkini tiklar
      * Course kullanicisi "GECERLI_MAIL" ve "GECERLI_PASSWORD" bilgilerini girer
      * Course kullanicisi "login button" butonuna tiklar
      * Course kullanicisi "dashboard" yazisini goruntuler