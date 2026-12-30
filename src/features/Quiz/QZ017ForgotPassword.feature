@Quiz
Feature: US017 - Sifremi unuttum

  @QZ017TC01
  Scenario: QZ017 TC01 - Login sayfasinda Forgot your password linki gorunur ve aktif olmali
    * Quiz kullanicisi "BASE_URL" sayfasina gider
    * Quiz kullanicisi login sayfasina gider
    * Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular
      | forgot password |
    * Quiz kullanicisi asagidaki elementlerin aktif oldugunu dogrular
      | forgot password |

  @QZ017TC02
  Scenario: QZ017 TC02 - Baslik, Email kutusu ve Reset Password butonu gorunur, kutu ve buton aktif olmali
    * Quiz kullanicisi sitenin "forget-password" sayfasina gider
    * Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular
      | password recovery heading |
      | email box |
      | reset password button |
    * Quiz kullanicisi asagidaki elementlerin aktif oldugunu dogrular
      | reset password button |
      | email box |

  @QZ017TC03
  Scenario: QZ017 TC03 - Kayitli mail ile sifre sifirlama talebinde basari mesaji gorunmeli
    * Quiz kullanicisi sitenin "forget-password" sayfasina gider
    * Quiz kullanicisi kayitli "MAIL" icin sifre sifirlama ister
    * Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular
      | email reset message |

  @QZ017TC04
  Scenario: QZ017 TC04 - Login sayfasina gecis yapilabilmeli
    * Quiz kullanicisi sitenin "forget-password" sayfasina gider
    * Quiz kullanicisi "form login link" elementine tiklar
    * Quiz kullanicisi sayfa adresinin "/login" icerdigini dogrular