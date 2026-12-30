@Quiz
Feature: US004 - Register

  @QZ004TC01
  Scenario: QZ004 TC01 - Ust barda Register linki gorunur ve aktif olmali
    * Quiz kullanicisi "BASE_URL" sayfasina gider
    * Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular
      | register |
    * Quiz kullanicisi asagidaki elementlerin aktif oldugunu dogrular
      | register |

  @QZ004TC02
  Scenario: QZ004 TC02 - Resim, Signup formu ve Signup butonu gorunur, buton aktif olmali
    * Quiz kullanicisi sitenin "register" sayfasina gider
    * Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular
      | login image |
      | register page signup heading |
      | register page signup button  |
    * Quiz kullanicisi asagidaki elementlerin aktif oldugunu dogrular
      | register page signup button |

  @QZ004TC03
  Scenario Outline: QZ004 TC03 - "<hesap turu>" secenegi gorunur ve secilebilir olmali
    * Quiz kullanicisi sitenin "register" sayfasina gider
    * Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular
      | <hesap turu> |
    * Quiz kullanicisi "<hesap turu>" secenegini secer
    * Quiz kullanicisi "<hesap turu>" seceneginin secili oldugunu dogrular

    Examples:
      | hesap turu |
      | student account button |
      | instructor account button |
      | organization account button |

  @QZ004TC09
  Scenario: QZ004 TC09 - Login sayfasina gecis yapilabilmeli
    * Quiz kullanicisi sitenin "register" sayfasina gider
    * Quiz kullanicisi "form login link" elementine tiklar
    * Quiz kullanicisi sayfa adresinin "/login" icerdigini dogrular