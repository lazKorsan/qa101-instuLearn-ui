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

  @QZ004TC04
  Scenario: QZ004 TC04 - Gecerli bilgilerle basarili kayit olunabilmeli
    * Quiz kullanicisi sitenin "register" sayfasina gider
    * Quiz kullanicisi "register email box" alanina benzersiz bir email yazar
    * Quiz kullanicisi formu asagidaki bilgilerle doldurur
      | full name box                | Quiz Test  |
      | register password box        | Test12345! |
      | register retype password box | Test12345! |
    * Quiz kullanicisi "terms checkbox" kutusunu isaretler
    * Quiz kullanicisi "register page signup button" elementine tiklar
    * Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular
      | become instructor |
    * Quiz kullanicisi asagidaki elementlerin gorunmedigini dogrular
      | login    |
      | register |

  @QZ004TC05
  Scenario: QZ004 TC05 - Zorunlu alanlar bos birakilirsa hata mesajlari gorunmeli
    * Quiz kullanicisi sitenin "register" sayfasina gider
    * Quiz kullanicisi "register page signup button" elementine tiklar
    * Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular
      | email error message |
      | full name error message |
      | password error message |
      | retype password error message |

  @QZ004TC06
  Scenario: QZ004 TC06 - Sartlar kutusu isaretlenmezse kayit olunamamali
    * Quiz kullanicisi sitenin "register" sayfasina gider
    * Quiz kullanicisi formu asagidaki bilgilerle doldurur
      | register email box           | quiz.test@example.com |
      | full name box                | Quiz Test             |
      | register password box        | Test12345!            |
      | register retype password box | Test12345!            |
    * Quiz kullanicisi "register page signup button" elementine tiklar
    * Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular
      | term error message |

  @QZ004TC07
  Scenario: QZ004 TC07 - Gecersiz email ile kayit olunamamali
    * Quiz kullanicisi sitenin "register" sayfasina gider
    * Quiz kullanicisi formu asagidaki bilgilerle doldurur
      | register email box           | quiztest |
      | full name box                | Quiz Test             |
      | register password box        | Test12345!            |
      | register retype password box | Test12345!            |
    * Quiz kullanicisi "terms checkbox" kutusunu isaretler
    * Quiz kullanicisi "register page signup button" elementine tiklar
    * Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular
      | email format error message |

  @QZ004TC08
  Scenario: QZ004 TC08 - Kisa sifre ile kayit olunamamali
    * Quiz kullanicisi sitenin "register" sayfasina gider
    * Quiz kullanicisi formu asagidaki bilgilerle doldurur
      | register email box           | quiz.test@example.com |
      | full name box                | Quiz Test             |
      | register password box        | Test1            |
      | register retype password box | Test1            |
    * Quiz kullanicisi "terms checkbox" kutusunu isaretler
    * Quiz kullanicisi "register page signup button" elementine tiklar
    * Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular
      | password length error message |

  @QZ004TC09
  Scenario: QZ004 TC09 - Login sayfasina gecis yapilabilmeli
    * Quiz kullanicisi sitenin "register" sayfasina gider
    * Quiz kullanicisi "form login link" elementine tiklar
    * Quiz kullanicisi sayfa adresinin "/login" icerdigini dogrular