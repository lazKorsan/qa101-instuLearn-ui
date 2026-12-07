@Student
Feature: Kayıtlı bir Kullanıcı olarak (Student) Bilgilerimi Instructor olarak degistirebilecegim bir sayfa istiyorum.

  @ST039BecomeInstructorTC01
  Scenario: Gerekli form bilgileri doldurularak (Account type,Payout account,Identity scan) basarılı bir sekilde ınstructor olunabilmelidir.
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "NAME" ve "PASSWORD" degerleri ile hesap olusturur
    * Student kullanicisi ogrenci hesabini instructor hesabina yukseltir
    * Student kullanicisi role degisikligini "Create a new course" butonu ve "login" page uzantısı ile dogrular
