@Course
  Feature: 'Forgot your password' linki gorunur ve islevsel olmali

    @CRForgotPasswordLinkTC01
  Scenario: Login sayfasında Forgot your password? linki gorunur ve aktif olmalı

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "login" linkini tiklar
      * Course kullanicisi 'Forgot your password' linkinin gorunur ve aktif oldugunu dogrular

    @CRForgotPasswordLinkTC02
  Scenario: forget-password sayfasında 'Password Recovery' texti gorunur olmalı

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "login" linkini tiklar
      * Course kullanicisi "Forgot your password" linkini tiklar
      * Course kullanicisi 'Password Recovery' yazisinin gorunur oldugunu dogrular

    @CRForgotPasswordLinkTC03
  Scenario: Email textbox gorunur ve aktif olmalı.Sisteme kayıtlı mail girildiğinde reset password gönderildiğine dair başarı mesajı görülmelidir

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "login" linkini tiklar
      * Course kullanicisi "Forgot your password" linkini tiklar
      * Course kullanicisi 'Password Recovery' yazisinin goruntuler
      * Course kullanicisi "gecerliMail" girer
      * Course kullanicisi "resetPassword" linkine tiklar
      * Course kullanicisi 'Request done successfully!' yazisini goruntuler

    @CRForgotPasswordLinkTC04
  Scenario: Reset Password Butonu gorunur ve aktif olmalıdır.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "login" linkini tiklar
      * Course kullanicisi "Forgot your password" linkini tiklar
      * Course kullanicisi "resetPassword" linkinin gorunur ve aktif oldugunu dogrular

    @CRForgotPasswordLinkTC05
  Scenario: forget-password sayfasından Login sayfasına geçiş yapılabilmelidir.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "login" linkini tiklar
      * Course kullanicisi "Forgot your password" linkini tiklar
      * Course kullanicisi formun alt kisminda login linkini goruntuler ve tiklar
      * Course kullanicisi 'Log in to your account' yazisini goruntuler