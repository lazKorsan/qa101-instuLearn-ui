@Quiz
Feature: US003 - Ana sayfa govdesi

  @QZ003TC01
  Scenario: QZ003 TC01 - Baslik, arama kutusu ve Search butonu gorunur, kutu ve buton aktif olmali
    * Quiz kullanicisi "BASE_URL" sayfasina gider
    * Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular
      | body heading |
      | body search box |
      | body search button |
    * Quiz kullanicisi asagidaki elementlerin aktif oldugunu dogrular
      | body search box |
      | body search button |