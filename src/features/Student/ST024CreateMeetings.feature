@Student
Feature: Kayıtlı bir kullanıcı olarak toplantılarımı yönetebilecegim bir sayfa olmasını istiyorum

  @ST024CreateMeetings
  Scenario: Meetings sayfasinda yeni meeting olusturabilmeliyim
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "NAME" ve "PASSWORD" degerleri ile instructor hesabi olusturur
    * Student kullanicisi kayit islemi sonrasi panel sayfasina gider
    * Student kullanicisi dynamic degerler ile meetings olusturur