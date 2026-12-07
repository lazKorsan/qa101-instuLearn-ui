@Student
Feature: Bir kullanici olarak anasayfa body bölümünde  eğitimlerimle ilgili ürünleri inceleyip satın alabilecegim bir alan olmasını istiyorum.

  @ST005ScrollTestTC01
  Scenario: Anasayfa body bölümünde Store Products baslıgı altında ürünlerin kartlari goruntulenebilmelidir
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "Store Products Explore" yazi elementini bulur ve gorunurlugunu dogrular
    * Student kullanicisi urunlerin ozelliklerini konsola yazdirir

  @ST005ScrollTestTC02
  Scenario: All product butonu görünür ve aktif olmalıdır.Tıklandığında tum ürünler listelenmelidir.
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "All Products" yazi elementini bulur ve gorunurlugunu dogrular
    * Student kullanicisi "All Products" butona tiklar ve "products" sayfasinda oldugunu dogrular
    * Student kullanicisi urunlerin ozelliklerini konsola yazdirir



