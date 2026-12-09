@Student
Feature: Site ziyaretcisi olarak genel yonledirme butonlarını gorebilmek sitiyorum

  @ST002VerifyElementsTC01
  Scenario: Site ust barinda kolay linkler (Categories, Home, Courses, Instructors, Store,Blog) goruntulenmeli
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "Home" butonunun gorunur ve aktif olduğunu doğrular
    * Student kullanicisi "Courses" butonunun gorunur ve aktif olduğunu doğrular
    * Student kullanicisi "Instructors" butonunun gorunur ve aktif olduğunu doğrular
    * Student kullanicisi "Store" butonunun gorunur ve aktif olduğunu doğrular
    * Student kullanicisi "Blog" butonunun gorunur ve aktif olduğunu doğrular

  @ST002VerifyElementsTC02
  Scenario Outline: Kolay linkler ilgli sayfaya yonlendirebilmeli
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "<elementName>" butona tiklar ve "<expectedUrl>" sayfasinda oldugunu dogrular
    Examples:
      | elementName | expectedUrl |
      | Courses     | newest      |
      | Instructors | instructors |
      | Store       | products    |
      | Blog        | blog        |

  @ST002VerifyElementsTC03
  Scenario: Courses sayfasinda (Upcoming,Free,Discount,Download,Newest,Type,More Actions) görünür ve aktif olmalı.
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi Courses sayfasinda "Upcoming" radio butonun gorunur ve aktif oldugunu dogrular
    * Student kullanicisi Courses sayfasinda "Free" radio butonun gorunur ve aktif oldugunu dogrular
    * Student kullanicisi Courses sayfasinda "Discount" radio butonun gorunur ve aktif oldugunu dogrular
    * Student kullanicisi Courses sayfasinda "Download" radio butonun gorunur ve aktif oldugunu dogrular

  @ST002VerifyElementsTC04
  Scenario: AnaSayfada bulunan Cart ve Notifications butonları gorunur fakat pasif olmalı
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi ziyaretci icin "Card" butonunun gorunur fakat pasif oldugunu dogrular
    * Student kullanicisi ziyaretci icin "Notifications" butonunun gorunur fakat pasif oldugunu dogrular

  @ST002VerifyElementsTC05
  Scenario: Search Text Box goruntulenmeli ve arama yapilabilmeli.
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi searchBox kutusunda "Math" aramasi yapar
    * Student kullanicisi "Math" arama sayfasinda oldugunu dogrular
    * Student kullanicisi aram sonuc yazisini ve urun sayisini konsola yazdirir
    * Student kullanicisi arama sonuc yazısındaki sayi ile bulunan urun sayisinin esit oldugunu dogrular

  @ST002VerifyElementsTC05v2
  Scenario: Search Text Box goruntulenmeli ve arama yapilabilmeli.
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi searchBox kutusunda "Python" aramasi yapar
    * Student kullanicisi "Python" arama sayfasinda oldugunu dogrular
    * Student kullanicisi "Python" arama sonuc yazisini ve urun sayisini konsola yazdirir
    * Student kullanicisi arama sonuc yazısındaki sayi ile bulunan urun sayisinin esit oldugunu dogrular

  @ST002VerifyElementsTC06
  Scenario: Start learning ikonu görünür olmalı ve tıklandıgında ilgili sayfaya yonlendirmeli
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "Start learning" butona tiklar ve "login" sayfasinda oldugunu dogrular

  @ST002VerifyElementsTC07
  Scenario Outline: Kolay linkler ilgli sayfaya yonlendirebilmeli
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "<elementName>" butona tiklar ve "<expectedUrl>" sayfasinda oldugunu dogrular
    Examples:
      | elementName | expectedUrl |
      | Login       | login       |
      | Register    | register    |










