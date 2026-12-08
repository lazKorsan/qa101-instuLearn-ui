@Student
  Feature: Kayıtlı bir kullanıcı olarak sitenin anasayfasında kursları görebilmek ,bilgi alabilmek ve kurs seçebilecegim bir sayfa olmasını istiyorum
    @ST033PurchaseCourseTC01
    Scenario: Kursu satın alma işlemi basarıyla gerceklesmeli
      * Student kullanicisi "BASE_URL" sayfasina gider
      * Student kullanicisi "NAME" ve "PASSWORD" degerleri ile hesap olusturur
      * Student kullanicisi "Python" course satin alir ve course satin alindigini dogrular
