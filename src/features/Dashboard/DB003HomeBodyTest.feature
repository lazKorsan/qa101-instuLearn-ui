@Dashboard
Feature: Bir ziyaretci olarak anasayfa body bolumundeki elementleri kullanabilmek istiyorum.

  Background:
    * Dashboard kullanicisi "BASE_URL" anasayfasina gider ve erisebildigini dogrular

  @DB003HomeBodyTestTC01
  Scenario: Anasayfa body bolumunde 'Transform Your Future with InstuLearn...' basligi gorunur olmali
    * Dashboard kullanicisi "Body title" elementlerinin gorunur oldugunu dogrular

  @DB003HomeBodyTestTC02
  Scenario: Anasayfa body bolumunde search box gorunur ve aktif olmali
    * Dashboard kullanicisi "Body search" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi "Body search" elementlerinin aktif oldugunu dogrular
    * Dashboard kullanicisi "Body search" elementlerinin yazilabilir oldugunu dogrular

  @DB003HomeBodyTestTC03
  Scenario: Search butonu gorunur ve aktif olmali
    * Dashboard kullanicisi "Body search button" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi "Body search button" elementlerinin aktif oldugunu dogrular