@Student
Feature: Site ziyaretcisi olarak genel yonledirme butonlarını gorebilmek sitiyorum

  @ST002VerifyElementsTC01
  Scenario: Site ust barinda kolay linkler (Categories, Home, Courses, Instructors, Store,Blog) goruntulenmeli.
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

