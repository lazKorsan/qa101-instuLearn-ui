@Student
Feature: Kayıtlı bir kullanıcı olarak siteden guvenli sekilde cıkıs yapmak istiyorum.

  @ST038LogoutTC01V1
  Scenario: Dashboard sayfamda 'Logout' linke tikladigimda cikis yapabilmeliyim
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "MAIL" ve "PASSWORD" degerleri ile siteye giris yapar
    * Student kullanicisi panel sayfasinda "Log out" butona tiklar ve "Start learning" butonun gorunurlugu ile cikis yapildigini dogrular

  @ST038LogoutTC01V2
  Scenario Outline: Dashboard sayfamda 'Logout' linke tikladigimda cikis yapabilmeliyim
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "MAIL" ve "PASSWORD" degerleri ile siteye giris yapar
    * Student kullanicisi panel sayfasinda "<elementName1>" butona tiklar ve "<elementName2>" butonun gorunurlugu ile cikis yapildigini dogrular
    Examples:
      | elementName1 | elementName2   |
      | Log out      | Start learning |

  @ST038LogoutTC02
  Scenario: Home page sayfamdan 'Log out' linkine tikladigimda cikis yapabilmeliyim
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "MAIL" ve "PASSWORD" degerleri ile siteye giris yapar
    * Student kullanicisi anaSayfada "Log out" butona tiklar ve "Start learning" butonun gorunurlugu ile cikis yapildigini dogrular

  @ST038LogoutTC02V2
  Scenario Outline: Home page sayfamdan 'Log out' linkine tikladigimda cikis yapabilmeliyim
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "MAIL" ve "PASSWORD" degerleri ile siteye giris yapar
    * Student kullanicisi anaSayfada "<el1>" butona tiklar ve "<el2>" butonun gorunurlugu ile cikis yapildigini dogrular
    Examples:
      | el1     | el2            |
      | Log out | Start learning |




