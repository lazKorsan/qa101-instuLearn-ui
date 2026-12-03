@Dashboard
Feature: Bir ziyaretci olarak URL girildiginde ana sayfaya erisebilmek istiyorum.

 @DB001HomePageTestTC01
 Scenario: URL girildiginde ana sayfa erisilebilir olmali
  * Dashboard kullanicisi "BASE_URL" anasayfasina gider ve erisebildigini dogrular

 @DB001HomePageTestTC02
 Scenario: Siteye girerken title "Home | InstuLearn" olmali
  * Dashboard kullanicisi "BASE_URL" anasayfasina gider ve erisebildigini dogrular
  * Dashboard kullanicisi sayfa title'inin "Home | InstuLearn" oldugunu dogrular