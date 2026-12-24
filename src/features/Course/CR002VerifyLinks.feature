@Course
  Feature: Anasayfadaki linklerin gorunur ve aktif oldugunu dogrulama

    @CR002VerifyLinksTC01
    Scenario: Site ust barinda kolay linkler (Categories, Home, Courses, Instructors, Store,Blog)
            goruntulenmeli.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi anasayfada Categories,Home,Courses,Instructors,Store,Blog linklerini goruntuler

    @CR002VerifyLinksTC02
    Scenario Outline: Kolay linkler  (Categories, Home, Courses, Instructors, Store,Blog)
              ilgili sayfaya yonlendirme yapmali.Acılan sayfalarda filtreleme ikonları
              (Upcoming,Free,Discount,Download,Newest,Type,More Actions) görünür ve aktif olmalı.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "<linkAdi>" linkini tiklar
      * Course kullanicisi acilan sayfada "<filtreler>" seceneklerinin gorunur ve aktif oldugunu dogrular

      Examples:

        | linkAdi    | filtreler                                                      |
        | Categories |                                                                |
        | Home       |                                                                |
        | Courses    | Upcoming, Free, Discount, Download, Newest, Type, More Options |
        | Instructors|                                                                |
        | Store      | Free, Discount, Type                                           |
        | Blog       |                                                                |

      @CR002VerifyLinksTC03
      Scenario: Site logosu sayfanin sol ustunde bulunmali ve tiklaninca ana sayfa yenilenmeli.

        * Course kullanicisi "BASE_URL" sayfasina giris yapar
        * Course kullanicisi site logosunun sayfanin sol ust kosesinde gorunur oldugunu dogrular
        * Course kullanicisi site logosuna tiklar
        * Course kullanicisi ansayfaya yonlendirildigini dogrular

        @CR002VerifyLinksTC04
        Scenario: Card ve Notifications buttonları görünür ve aktif olmalı.

          * Course kullanicisi "BASE_URL" sayfasina giris yapar
          * Course kullanicisi card ve notifications butonlarinin gorunur ve aktif oldugunu dogrular


    @CR002VerifyLinksTC05
    Scenario: Search Text Box goruntulenmeli ve arama yapilabilmeli.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi search text box'i goruntuler ve arama yapar

    @CR002VerifyLinksTC06
    Scenario: Start learning ikonu görünür olmalı ve tıklandıgında ilgili sayfaya yonlendirmeli

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi start learning ikonunu goruntuler ve tiklar
      * Course kullanicisi log in sayfasina yonlendirildigini dogrular

    @CR002VerifyLinksTC07
    Scenario Outline: Login | Register linkleri görünür olmalı ve tıklandıgında ilgili sayfaya yönlendirilmeli

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "<link>" linkinin gorunur oldugunu dogrular
      * Course kullanicisi "<link>" butonuna tiklar
      * Course kullanicisi "<beklenenUrl>" sayfasina yonlendirildigini dogrular


      Examples:
      | link     | beklenenUrl                       |
      | Login    | https://qa.instulearn.com/login   |
      | Register | https://qa.instulearn.com/register|













