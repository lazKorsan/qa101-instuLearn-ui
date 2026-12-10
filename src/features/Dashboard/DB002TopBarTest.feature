@Dashboard
Feature: Bir ziyaretci olarak sitenin ust barindaki elementleri kullanabilmek istiyorum.

  Background:
    * Dashboard kullanicisi "BASE_URL" anasayfasina gider ve erisebildigini dogrular

  @DB002TopBarTestTC01
  Scenario: Site ust barinda kolay linkler goruntulenmeli
    * Dashboard kullanicisi "Categories, Home, Courses, Instructors, Store, Blog" elementlerinin gorunur oldugunu dogrular

  @DB002TopBarTestTC02
  Scenario: Kolay linkler ilgili sayfaya yonlendirmeli ve Courses sayfasinda filtreler aktif olmali
    * Dashboard kullanicisi "Courses" elementine tiklar ve "/classes" sayfasina gittigini dogrular
    * Dashboard kullanicisi "Instructors" elementine tiklar ve "/instructors" sayfasina gittigini dogrular
    * Dashboard kullanicisi "Store" elementine tiklar ve "/products" sayfasina gittigini dogrular
    * Dashboard kullanicisi "Blog" elementine tiklar ve "/blog" sayfasina gittigini dogrular
    * Dashboard kullanicisi "Home" elementine tiklar ve "instulearn.com/?$" sayfasina gittigini dogrular
    * Dashboard kullanicisi "Courses" elementine tiklar ve "/classes" sayfasina gittigini dogrular
    * Dashboard kullanicisi "Upcoming, Free, Discount, Download, Sort" elementlerinin aktif oldugunu dogrular
    * Dashboard kullanicisi "Sort, Type, More options" elementlerinin gorunur oldugunu dogrular

  @DB002TopBarTestTC03
  Scenario: Site logosu sol ustte olmali ve tiklaninca ana sayfa yenilenmeli
    * Dashboard kullanicisi "Logo" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi logonun sayfanin sol ustunde oldugunu dogrular
    * Dashboard kullanicisi logoya tiklar ve ana sayfanin yenilendigini dogrular

  @DB002TopBarTestTC04
  Scenario: Cart ve Notifications butonlari gorunur ve aktif olmali
    * Dashboard kullanicisi "Cart, Notifications" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi "Cart, Notifications" elementlerinin aktif oldugunu dogrular

  @DB002TopBarTestTC05
  Scenario: Search Text Box goruntulenmeli ve arama yapilabilmeli
    * Dashboard kullanicisi "Search" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi "Search" elementlerinin aktif oldugunu dogrular
    * Dashboard kullanicisi "Java" kelimesi ile arama yapar
    * Dashboard kullanicisi "Java" icin arama sonuclarinin goruntulendigini dogrular

  @DB002TopBarTestTC06
  Scenario: Start learning gorunur olmali ve ilgili sayfaya yonlendirmeli
    * Dashboard kullanicisi "Start learning" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi "Start learning" elementine tiklar ve "/login" sayfasina gittigini dogrular

  @DB002TopBarTestTC07
  Scenario: Login ve Register linkleri gorunur olmali ve yonlendirmeli
    * Dashboard kullanicisi "Login, Register" elementlerinin gorunur oldugunu dogrular
    * Dashboard kullanicisi "Login" elementine tiklar ve "/login" sayfasina gittigini dogrular
    * Dashboard kullanicisi "Register" elementine tiklar ve "/register" sayfasina gittigini dogrular