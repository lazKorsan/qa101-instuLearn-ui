Feature: siteye kayit olabilmek istiyorum
  @ST003DynamicRegisterTC01
  Scenario: Gecerli bilgiler siteye ogrenci kaydı yapabilmek istiyorum
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "NAME" ve "PASSWORD" degerleri ile siteye kayit olur
    * Student kullanicisi Become instructor butonun gorunulugunu dogrular