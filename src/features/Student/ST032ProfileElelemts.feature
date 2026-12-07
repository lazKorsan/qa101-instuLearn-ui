@Student
Feature: Kayıtlı bir kullanıcı olarak dashboardumda profil bilgilerimi görüntüleyebilecegim bir alan olmasını istiyorum.

  @ST032ProfileElelemtsTC01
  Scenario: About,Courses,Instructors,Articles,Badges,Reserve a meeting  bilgileri görüntülenmelidir.
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "NAME" ve "PASSWORD" bilgileri ile Instructor hesabi olusturur
    * Student kullanicisi profile sayfasi "About" ve "Courses" ve "Articles" ve "Badges" ve "Reserve a meeting" elementlerinin gorunurlugunu dogrular

  @ST032ProfileElelemtsTC02
  Scenario: Dashboard sidebar'da My Profile' linki görunur ve aktif olmalıdır.
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "MAIL" ve "PASSWORD" degerleri ile siteye giris yapar
    * Student kullanicisi "My Profile" butona tiklar ve "profile" sayfasinda oldugunu dogrular
