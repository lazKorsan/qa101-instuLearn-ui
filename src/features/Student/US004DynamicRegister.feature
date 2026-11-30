@Student
  Feature: Dogru bilgilerle siteye kayit olabilmek istiyorum
    @US004DynamicRegister
    Scenario: Dogru bilgilerle siteye dinaik olarak giris yapabilmek istiyorum.
      * Student kullanicisi "BASE_URL" sayfasina gider
      * Student kullanicisi "NAME" ve "PASSWORD" degerleri ile rondomly siteye kayit olur
      * Student kullanicisi Transform Your Future yazi elementinin gorunurlugu dogrular