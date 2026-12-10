@Student
Feature: Kayıtlı bir kullanıcı olarak(Student) sitede finansal işlemlerimi gorup yonetebilecegim bir alan olmasını istiyorum

  @ST045ChargeAmountTC01
  Scenario: 'Charge Account' linkine tıklandıgında odeme yontemi ve tutar girilerek charge degeri cuzdana tanımlanabilmeli
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "NAME" ve "PASSWORD" degerleri ile hesap olusturur
    * Student kullanıcısı Charge Account formunu 2000 ; "4242424242424242"; "1235"; "321" ve "ahmet" bilgileri ile doldurur.
    * Student kullanicisi status sayfasinda "Congratulations!" yazi elemnti ve "My Panel" butonunun gorunurlulugunu dogrular
    * Student kullanicisi Account Balance alaninda tutarinin 2000 oldugunu dogrular

  @ST045ChargeAmountTC02
  Scenario Outline: Fiancial Modul elemanlarinin gorunrluk testi
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "NAME" ve "PASSWORD" degerleri ile hesap olusturur
    * Student kullanicisi financial Modul "<el1>"; "<el2>"; "<el3>"; "<el4>"; "<el5>" elemanlarinin gorunur oldugunu dogrular
    Examples:
      | el1       | el2               | el3     | el4       | el5            |
      | Financial | Financial summary | Pay Out | Subscribe | Charge Account |

  @ST045ChargeAmountTC03
  Scenario: Financial Documents Listesinin konsola yazdırılmasi
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "STUDENT_MAIL" ve "PASSWORD" degerleri ile siteye giris yapar
    * Student kullanicisi Financial Documents bilgilerini konsola yazdirir

  @ST045ChargeAmountTC04
  Scenario: İdendity and Financial sayfasinda bilgilerimi doldurabilmeliyim
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "NAME" ve "PASSWORD" degerleri ile hesap olusturur
    * Student kullanicisi identity and financial formunu doldurur
    * Student kullanicisi "Request done successfully!" mesaji ile formun dolduruldugunu dogrular

  @ST045ChargeAmountTC05
  Scenario: Tanımlanan hesap silinebilmeli
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "NAME" ve "PASSWORD" degerleri ile hesap olusturur
    * Student kullanicisi tanimli hesabi siler
    * Student kullanicisi "Request done successfully!" mesaji ile hesabin silindigini dogrular

  @ST045ChargeAmountTC06
  Scenario: Uyelik planı secilip,yeni plan olusturulabilmeli
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "NAME" ve "PASSWORD" degerleri ile hesap olusturur
    * Student kullanicisi "Bronze"; "Gold" yada "Silver" uyeliklerinden birini secerek uyelik olusturur
    * Student kullanicisi "My active plan" yazi elementi ile uyelik olustugunu dogrular






