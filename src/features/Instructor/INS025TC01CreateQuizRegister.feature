@Instructors
Feature: Kayıtlı bir kullanıcı olarak sınav oluşturup sınavları yönetebileceğim bir sayfa olmasını istiyorum

  @INS025TC01CreateQuizRegister
  Scenario: Instructor rolu ile yeni Quiz olusturabilmeliyim
    * Instructor kullanicisi soru havuzu olusturur
    * Instructor kullanicisi soru havuzundan bir soru secer
    * Instructor kullanicisi homePage sayfasina gider
    * Instructor kullanicisi "NAME" ve "PASSWORD" degerleri ile instructor hesabi olusturur
    * Instructor kullanicisi "Create a new course" butonun gorunurlugu ile kayit islemini dogrular
    * Instructor kullanicisi test sonucu olusan verileri kayit defterine isler
    * Instructor kullanicisi panel sayfasina gider
    * Instructor kullanicisi Quiz olusturma sayfasina gider
    * Instructor kullanicisi Quiz olusturma formunu doldurur
    * Instructor kullanicisi coktan secmeli soru ekler
    * Instructor kullanicisi soru-cevap ekler
    * Instructor kullanicisi Quiz kayt eder
    * Instructor kullanicisi Quiz Listesi sayfasina gider ve Quiz olustugunu dogrular
    * Instructor kullanicisi test sonunda ozet tablo sunar

  @ST025TC02_CreateQuiz_login
  Scenario: Instructor kullanicisi yeni Quiz olusturabilmeli
    * Instructor kullanicisi soru havuzu olusturur
    * Instructor kullanicisi soru havuzundan bir soru secer
    * Instructor kullanicisi homePage sayfasina gider
    * Instructor kullanicisi "MAIL" ve "PASSWORD" degerleri ile giris yapar
    * Instructor kullanicisi Quiz olusturma sayfasina gider
    * Instructor kullanicisi Quiz olusturma formunu doldurur
    * Instructor kullanicisi coktan secmeli soru ekler
    * Instructor kullanicisi soru-cevap ekler
    * Instructor kullanicisi Quiz kayt eder
    * Instructor kullanicisi Quiz Listesi sayfasina gider ve Quiz olustugunu dogrular
    * Instructor kullanicisi Quiz listesini konsola yazdirir

  @ST025TC03_QuizList
  Scenario: Instructor kullanicisi olarak olusturulan Quiz listesini gorebilmek istiyorum
    * Instructor kullanicisi homePage sayfasina gider
    * Instructor kullanicisi "MAIL" ve "PASSWORD" degerleri ile giris yapar
    * Instructor kullanicisi Quiz Listeleme sayfasina gider
    * Instructor kullanicisi Quiz listesini konsola yazdirir