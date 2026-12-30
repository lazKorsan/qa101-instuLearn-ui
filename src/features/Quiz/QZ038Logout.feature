@Quiz
Feature: US038 - Logout

  @QZ038TC01
  Scenario: QZ038 TC01 - Kullanici basariyla cikis yapabilmeli
    * Quiz kullanicisi "BASE_URL" sayfasina gider
    * Quiz kullanicisi login sayfasina gider
    * Quiz kullanicisi kayitli "MAIL" ve "PASSWORD" bilgileriyle giris yapar
    * Quiz kullanicisi basariyla giris yaptigini dogrular
    * Quiz kullanicisi "logout" elementine tiklar
    * Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular
      | login |
      | register |