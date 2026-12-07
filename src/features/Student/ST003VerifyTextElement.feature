@Student
Feature: Bir ziyaretci olarak site sloganını gorebilmeliyim

  @ST003VerifyTextElementTC01
  Scenario: Anasayfa body bölümünde 'Transform Your Future with InstuLearn...' baslıgı görünür olmalı.
    * Student kullanicisi "BASE_URL" sayfasina gider
    * Student kullanicisi "Transform Your Future with InstuLearn..." yazi elementinin gorunur oldugunu dogrular
    * Student kullanicisi "Search Box" kutusunun gorunur oldugunu dogrular
    * Student kullanicisi "Search" butonunun gorunur ve aktif olduğunu doğrular