@Quiz
Feature: US005 - Login

  Background:
    * Quiz kullanicisi "BASE_URL" sayfasina gider
    * Quiz kullanicisi login sayfasina gider

  @QZ005TC01
  Scenario: QZ005 TC01 - Login sayfasi elemanlari gorunur, kutular ve buton aktif olmali
    * Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular
      | login image |
      | login form text |
      | email box |
      | password box |
      | login button |
      | forgot password |

    * Quiz kullanicisi asagidaki elementlerin aktif oldugunu dogrular
      | email box |
      | password box |
      | login button |

  @QZ005TC02
  Scenario: QZ005 TC02 - Gecerli bilgilerle giris yapilabilmeli
    * Quiz kullanicisi kayitli "MAIL" ve "PASSWORD" bilgileriyle giris yapar
    * Quiz kullanicisi basariyla giris yaptigini dogrular

  @QZ005TC03
  Scenario: QZ005 TC03 - Kayitli olmayan email ile giris yapilamamali
    * Quiz kullanicisi "yanlis.kullanici@instulearn.com" emaili ve "YanlisSifre123" sifresiyle giris yapmayi dener
    * Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular
      | invalid email error |

  @QZ005TC04
  Scenario: QZ005 TC04 - Signup linki register sayfasina yonlendirmeli
    * Quiz kullanicisi "signup" elementine tiklar
    * Quiz kullanicisi sayfa adresinin "register" icerdigini dogrular

  @QZ005TC04
  Scenario: QZ005 TC04 - Forgot your password linki yeni sekmede acilmali
    * Quiz kullanicisi "forgot password" linkinin yeni sekmede "/forget-password" sayfasini actigini dogrular