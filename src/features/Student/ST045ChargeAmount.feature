@Student
Feature: Kayıtlı bir kullanıcı olarak(Student) sitede finansal işlemlerimi gorup yonetebilecegim bir alan olmasını istiyorum

  @ST045ChargeAmountTC01
  Scenario: 'Charge Account' linkine tıklandıgında odeme yontemi ve tutar girilerek charge degeri cuzdana tanımlanabilmeli
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "NAME" ve "PASSWORD" degerleri ile hesap olusturur
    * Student kullanıcısı Charge Account formunu 2000 ; "4242424242424242"; "1235"; "321" ve "ahmet" bilgileri ile doldurur.
    * Student kullanicisi status sayfasinda "Congratulations!" yazi elemnti ve "My Panel" butonunun gorunurlulugunu dogrular
    * Student kullanicisi Account Balance alaninda tutarinin 2000 oldugunu dogrular
