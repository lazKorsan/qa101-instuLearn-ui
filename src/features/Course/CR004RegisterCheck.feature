@Course
  Feature: Register ve sayfadaki ilgili butonlarin aktif oldugunu dogrulama

    @CR004RegisterCheckTC01
    Scenario: Ana sayfa ust barinda register linki gorunur ve aktif olmali.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi anasayfa ust barinda register linkinin gorunur ve aktif oldugunu dogrular

    @CR004RegisterCheckTC02
    Scenario: Register sayfasinin sol bolumunde ilgili resim gorunur olmali.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "Register" butonuna tiklar
      * Course kullanicisi register sayfasinin sol tarafinda resmi gorunur oldugunu dogrular


    @CR004RegisterCheckTC03
    Scenario: Register sayfasinin sag bolumunde Signup formu gorunur olmali.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "Register" butonuna tiklar
      * Course kullanicisi register sayfasinin sag tarafinda Signup formunu goruntuler


    @CR004RegisterCheckTC04
    Scenario: Signup formunun altinda signup butonu gorunur ve aktif olmali.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "Register" butonuna tiklar
      * Course kullanicisi Signup formunun alt kisminda signup butonunun gorunur ve aktif oldugunu dogrular

    @CR004RegisterCheckTC05
    Scenario Outline: Signup formu içerisinde 'Account type' butonları (Student,Instructor,Organization) gorunur ve secilebilir olmalı

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "Register" butonuna tiklar
      * Course kullanicisi Account type bolumundeki "<accountType>" seceneginin gorunur ve secilebilir oldugunu dogrular

      Examples:

        | accountType  |
        | Student      |
        | Instructor   |
        | Organization |

      @CR004RegisterCheckTC06
      Scenario Outline: SignUp formu icerisinde bos birakilamaz alanlar ( Email ,Full Name, Password,  Retype Password) olmali.

        * Course kullanicisi "BASE_URL" sayfasina giris yapar
        * Course kullanicisi "Register" butonuna tiklar
        * Course kullanicisi SignUp formunda "<bosAlan>" alaninin zorunlu oldugunu dogrular

        Examples:

          | bosAlan         |
          | Email           |
          | Full Name       |
          | Password        |
          | Retype Password |

    @CR004RegisterCheckTC07
    Scenario: Register olabilmek icin 'I agree with terms & rules
              The term field is required.' checkBox'inin secilmesi zorunlu olmali.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "Register" butonuna tiklar
      * Course kullanicisi 'I agree with terms & rules' kutusunu isaretlemeden diger zorunlu alanlari doldurur
      * Course kullanicisi signup butonuna tiklar
      * Course kullanicisi "The term field is required." uyari mesajinin gorunur oldugunu dogrular


      @CR004RegisterCheckTC08
      Scenario: Email girisi icin girilen email  gecerli email kriterlerini saglamali

        * Course kullanicisi "BASE_URL" sayfasina giris yapar
        * Course kullanicisi "Register" butonuna tiklar
        * Course kullanicisi email kutusuna gecerli email adresini girer


    @CR004RegisterCheckTC09
    Scenario: Password girisi icin girilen sifre gecerli sifre (min 8 karakter) kriterleri saglamali.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "Register" butonuna tiklar
      * Course kullanicisi email kutusuna gecerli email adresini girer
      * Course kullanicisi password kutusuna minimum 8 karakterden olusan gecerli password bilgisini girer

    @CR004RegisterCheckTC10
    Scenario: Signup sayfasindan Login sayfasina gecis yapilabilmeli.

      * Course kullanicisi "BASE_URL" sayfasina giris yapar
      * Course kullanicisi "Register" butonuna tiklar
      * Course kullanicisi signup formunun alt kisminda Login sayfasina gecis yapabilecegi login butonunu goruntuler ve tiklar

