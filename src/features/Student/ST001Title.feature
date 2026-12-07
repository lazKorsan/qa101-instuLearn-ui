@Student
Feature: Bir kullanici olarak site ana sayfasina erisim saglayabilmek istiyorum.

  @ST001TitleTC01
  Scenario: Siteye girerken title'ın ' Home | InstuLearn ' olduğundan emin olunmalıdır.
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi sayfanin url ini dogrular
    * Student kullanicisi title ın "Home | InstuLearn" oldugunu dogrular