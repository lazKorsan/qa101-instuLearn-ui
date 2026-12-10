@Course
Feature: Kullanici anasayfaya giris yapabilmeli

  @CR001LoginTestTC001
  Scenario: URL girildiğinde ana sayfa erişilebilir olmalıdır.

    * Course kullanicisi "BASE_URL" sayfasina gider ve erisilebilir oldugunu goruntuler

  @CR001LoginTestTC002
  Scenario: Siteye girerken title'ın ' Home | InstuLearn ' olduğundan emin olunmalıdır.

    * Course kullanicisi "BASE_URL" sayfasina gider
    * Course kullanicisi sayfa basliginin "Home | InstuLearn" oldugunu dogrular

