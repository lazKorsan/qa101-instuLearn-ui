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
