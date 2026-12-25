@Quiz
Feature: US002 - Ust bar elemanlari

  @QZ002TC01
  Scenario: QZ002 TC01 - Ust bar linkleri ve logo gorunur olmali
    * Quiz kullanicisi "BASE_URL" sayfasina gider
    * Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular
      | home        |
      | courses     |
      | instructors |
      | store       |
      | blog        |
      | site logo   |

  @QZ002TC03
  Scenario: QZ002 TC03 - Sepet ve bildirim ikonlari ziyaretci icin gorunur ama pasif olmali
    * Quiz kullanicisi "BASE_URL" sayfasina gider
    * Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular
      | cart |
      | notifications |
    * Quiz kullanicisi asagidaki elementlerin pasif oldugunu dogrular
      | cart |
      | notifications |