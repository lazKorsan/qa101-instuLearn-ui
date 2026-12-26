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

  @QZ002TC02
  Scenario Outline: QZ002 TC02 - "<link>" linki dogru sayfaya yonlendirmeli
    * Quiz kullanicisi "BASE_URL" sayfasina gider
    * Quiz kullanicisi "<link>" elementine tiklar
    * Quiz kullanicisi sayfa adresinin "<adres>" icerdigini dogrular
    * Quiz kullanicisi "site logo" elementine tiklar
    * Quiz kullanicisi sayfanin url ini dogrular

    Examples:
      | link        | adres    |
      | courses     | /classes |
      | instructors | /instructors |
      | store       | /products |
      | blog        | /blog |

  @QZ002TC03
  Scenario: QZ002 TC03 - Sepet ve bildirim ikonlari ziyaretci icin gorunur ama pasif olmali
    * Quiz kullanicisi "BASE_URL" sayfasina gider
    * Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular
      | cart |
      | notifications |
    * Quiz kullanicisi asagidaki elementlerin pasif oldugunu dogrular
      | cart |
      | notifications |

  @QZ002TC04
  Scenario: QZ002 TC04 - Ust bardan arama yapilabilmeli
    * Quiz kullanicisi "BASE_URL" sayfasina gider
    * Quiz kullanicisi ust bardan "Math" aramasi yapar

  @QZ002TC05
  Scenario Outline: QZ002 TC05 - "<link>" linki gorunur olmali ve dogru sayfaya yonlendirmeli
    * Quiz kullanicisi "BASE_URL" sayfasina gider
    * Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular
      | <link> |
    * Quiz kullanicisi "<link>" elementine tiklar
    * Quiz kullanicisi sayfa adresinin "<adres>" icerdigini dogrular

    Examples:
      | link           | adres     |
      | start learning | /login    |
      | login          | /login    |
      | register       | /register |