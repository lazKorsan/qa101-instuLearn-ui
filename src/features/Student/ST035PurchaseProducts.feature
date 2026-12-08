@Student
Feature: Kayıtlı bir kullanıcı olarak sitenin anasayfasında Urunleri görebilmek ve urun satın alabilmek için  bir sayfa olmasını istiyorum

  @ST035PurchaseProductsTC01
  Scenario Outline: Store sayfasi elementlerinin gorunurluk testi
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "MAIL" ve "PASSWORD" degerleri ile siteye giris yapar
    * Student kullanicisi Store sayfasi "<el1>" ve "<el2>" ve "<el3>" ve "<el4>" elementlerinin gorunurlugunu dogrular
    Examples:
      | el1   | el2      | el3             | el4    |
      | Store | Products | Search in store | Search |

  @ST035PurchaseProductsTC02
  Scenario Outline: Store sayfasi filitreleme elemanlari testi
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi store sayfasinda "<filter>" elemanlarinin islevlerini dogrular
    Examples:
      | filter   |
      | Free     |
      | Discount |