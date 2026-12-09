@Course
  Feature: Logout linki gorunur ve aktif olmali

  @CR038LogoutLinkTC01
  Scenario: Dashboard sayfamda 'Logout' linki görünür ve aktif olmalı

    * Course kullanicisi "BASE_URL" sayfasina giris yapar
    * Course kullanicisi "login" linkini tiklar
    * Course kullanicisi "gecerliMail" ve "gecerliPassword" bilgilerini girer
    * Course kullanicisi "login2" butonuna tiklar
    * Course kullanicisi dashboard yazisini goruntuler
    * Course kullanicisi ekranin sol tarafindaki dashboard menusunde "Logout" linkinin gorunur ve aktif oldugunu dogrular

  @CR038LogoutLinkTC02
  Scenario: Linke tıklandıgında basarılı sekilde Logout olunabilmelidir.

    * Course kullanicisi "BASE_URL" sayfasina giris yapar
    * Course kullanicisi "login" linkini tiklar
    * Course kullanicisi "gecerliMail" ve "gecerliPassword" bilgilerini girer
    * Course kullanicisi "login2" butonuna tiklar
    * Course kullanicisi dashboard menusunden "Logout" linkini tiklar
    * Course kullanicisi 'Transform Your Future with Instulearn' yazisini goruntuler

    @CR038LogoutLinkTC03
  Scenario: Anasayfa profil ikonuna tıklandıgında 'Logout' linki görunur aktif olmalidir.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "login" linkini tiklar
      * Course kullanicisi "gecerliMail" ve "gecerliPassword" bilgilerini girer
      * Course kullanicisi "login2" butonuna tiklar
      * Course kullanicisi profil ikonuna tiklar
      * Course kullanicisi acilan menuden "Logout" linkinin gorunur ve aktif oldugunu dogrular

    @CR038LogoutLinkTC04
  Scenario: Linke tıklandıgında basarılı sekilde Logout olunabilmelidir.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "login" linkini tiklar
      * Course kullanicisi "gecerliMail" ve "gecerliPassword" bilgilerini girer
      * Course kullanicisi "login2" butonuna tiklar
      * Course kullanicisi profil ikonuna tiklar
      * Course kullanicisi acilan menuden "Logout" linkine tiklar
      * Course kullanicisi 'Transform Your Future with Instulearn' yazisini goruntuler
