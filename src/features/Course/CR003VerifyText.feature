@Course
   Feature: Anasayfada sayfa bilgilendirme metninin gorunur ve arama kutusunu aktif oldugunu dogrulama

     @CR003VerifyTextTC01
     Scenario: Anasayfa body bölümünde 'Transform Your Future with InstuLearn...' baslıgı görünür olmalı

       * Course kullanicisi "BASE_URL" sayfasina giris yapar
       * Course kullanicisi body bolumunde 'Transform Your Future with Instulearn...' basligini goruntuler

     @CR003VerifyTextTC02
     Scenario: Anasayfa body bolumunde search box gorunur ve aktif olmalı

       * Course kullanicisi "BASE_URL" sayfasina giris yapar
       * Course kullanicisi body bolumunde search box gorunur ve aktif oldugunu dogrular

     @CR003VerifyTextTC03
     Scenario: Search butonu gorunur ve aktif olmalı

       * Course kullanicisi "BASE_URL" sayfasina giris yapar
       * Course kullanicisi body bolumunde search butonunun gorunur ve aktif oldugunu dogrular

