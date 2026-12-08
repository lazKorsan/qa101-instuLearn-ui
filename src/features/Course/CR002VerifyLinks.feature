@Course
  Feature: Anasayfadaki linklerin gorunur ve aktif oldugunu dogrulama

    @CR002VerifyLinksTC01
    Scenario: Site ust barinda kolay linkler (Categories, Home, Courses, Instructors, Store,Blog)
            goruntulenmeli.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi anasayfada Categories,Home,Courses,Instructors,Store,Blog linklerini goruntuler

    @CR002VerifyLinksTC02
    Scenario: Kolay linkler  (Categories, Home, Courses, Instructors, Store,Blog)
              ilgili sayfaya yonlendirme yapmali.Acılan sayfalarda filtreleme ikonları
              (Upcoming,Free,Discount,Download,Newest,Type,More Actions) görünür ve aktif olmalı.






