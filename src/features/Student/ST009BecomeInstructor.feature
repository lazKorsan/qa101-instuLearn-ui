@Student
Feature: Anasayfa body bölümünde  Become an instructor basligi ve elementlerini gorebilmeliyim.

  @ST009BecomeInstructorTC01
  Scenario Outline: Anasayfa body bölümünde  Become an instructor basligi ve elementlerini gorunurluk testi
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi body bolumunde "<el1>" ve "<el2>" ve "<el3>" ve "<el4>" elementlerinin gorunurlugunu dogrular
    Examples:
      | el1                  | el2                        | el3                  | el4                  |
      | Become an instructor | Are you interested to be a | Become an Instructor | Become an instructor |

  @ST009BecomeInstructorTC02
  Scenario: Anasayfa Body Bolumu Becamo Instructor Butonu Yonlendirme testi
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "Become an Instructor" butonu bulur ve tiklar "login" sayfasinda oldugunu dogrular


