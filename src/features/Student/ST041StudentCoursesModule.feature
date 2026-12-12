@Student
Feature: Kayıtlı bir kullanıcı (Student) olarak kurslarımı gorup yonetebilecegim bir sayfa olmasını istiyorum

  @STO41StudentCoursesModulETC01
  Scenario Outline: Listeden Secilen kursun faturası goruntulenebilmeli
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "STUDENT_MAIL" ve "PASSWORD" degerleri ile siteye giris yapar
    * Student kullanicisi "<el1>" butonu ve "<el2>" yazi elementinin gorunurlugu ile faturaya ulasilabildigini dogrular
    Examples:
      | el1          | el2           |
      | My purchases | Order Summary |

  @STO41StudentCoursesModulETC02
  Scenario Outline: Kurs videolarına erisim saglanabilmeli
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "STUDENT_MAIL" ve "PASSWORD" degerleri ile siteye giris yapar
    * Student kullanicisi "<btn>" butonun gorunurlugu ve "<url>" uzantısı ile videolara erisilebildigini dogrular
    Examples:
      | btn         | url             |
      | Course Page | Python-Training |

  @STO41StudentCoursesModulETC03
  Scenario: Kurs videolarına erisim saglanabilmeli
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "STUDENT_MAIL" ve "PASSWORD" degerleri ile siteye giris yapar
    * Student kullanicisi Favorites sayfasinda favori kurslari listelere