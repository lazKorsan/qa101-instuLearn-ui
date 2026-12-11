@Student
Feature: Kayıtlı bir kullanıcı olarak tüm bildirimleri görebilecegim bir sayfa olmasını istiyorum

  @ST037NotificationsTC01
  Scenario: Notifications sayfasi elementlerin gorunrluk testi
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "NAME" ve "PASSWORD" degerleri ile hesap olusturur
    * Student kullanicisi "Python" kurs secer
    * Student kullanicisi "Add to Cart" ve "Buy now" butonlarına tiklar
    * Student kullanicisi "Stripe" odeme methodunu secer
    * Student kullanicisi "Payment" odeme formunu doldurur
    * Student kullanicisi "Congratulations" ve "My panel" butonlarinin gorunrlugunu dogrular "panel" sayfasina gider
    * Student kullanicisi "Notifications" buton "Notifications" yazi elementi ve "Mark all notifications as read" butonunun gorunurlugunu dogrular
    * Student kullanicisi "Mark all notifications as read" butonunun aktivesini "Kirimizi dairecik" elementinin silinmesi ile dogrular

