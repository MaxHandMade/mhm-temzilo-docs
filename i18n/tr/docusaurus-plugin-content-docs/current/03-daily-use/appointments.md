---
sidebar_position: 2
title: Randevuları yönetmek
description: Randevu listesi, randevu ayrıntısı, elle randevu eklemek, saati değiştirmek, iptal etmek ve dışa aktarmak.
---

# Randevuları yönetmek

## Randevu listesi

**Temzilo → Randevular** dört sayaçla açılır — **Bugün**, **Bu hafta**, **Havale bekleniyor** ve **İşletmede ödenecek** — ve liste dört
sekmededir: **Bugün**, **Yaklaşan**, **Geçmiş** ve **İptal edildi**.

![Temzilo → Randevular](/img/docs/admin/appointments-tr.webp)

Her satırda tarih ve saat, müşteri ve telefonu, hizmet, randevu durumu, ödeme durumu ve sipariş görünür. Satırdan randevuyu **Aç**,
**Saati değiştir** ya da **İptal** edebilirsin. Tüm saatler sitenin saat dilimindedir (listenin altında yazar).

### Dolu yerler {#seats}

[Kapasitesi](../02-configuration/bookable-product.md#capacity) birden fazla yer olan ürünlerde liste bir **Doluluk** sütunu
gösterir: o saatin dolu ve toplam yeri, örneğin **1 / 3**. Sütun, listelenen randevulardan biri birden fazla yeri olan bir saate
ait olduğu anda görünür; her yerde kapasite birse liste yukarıdaki gibi görünür. Bir yer alan her müşterinin kendi randevu satırı vardır.

![Randevu listesindeki Doluluk sütunu](/img/docs/admin/appointments-capacity-tr.webp)

### Durumlar

- **Tutuluyor** — müşteri ödüyor; saat (ya da onun yeri) onun için tutuluyor.
- **Onaylı** — randevu alındı.
- **Tamamlandı** / **Gelmedi** — randevudan sonra senin işaretlediğin.
- **İptal edildi**.
- **Süresi doldu** — ödeme tutma süresi içinde gelmedi; saat yeniden açıldı.
- **Çakışma** — geç bir ödeme geldi ama saat başkası tarafından alınmıştı (bkz. [aşağısı](#conflicts)).

## Randevu ayrıntısı

Müşteriyi, hizmeti, yeri, siparişi, kullanılan değişiklik sayısını ve randevunun tüm **Geçmiş**'ini görmek için **Aç**'a tıkla.

![Bir randevunun ayrıntısı](/img/docs/admin/appointment-detail-tr.webp)

Buradan şunları yapabilirsin:

- **Saati değiştir** — yeni bir gün ve saat seç. Önce yeni saat kilitlenir, sonra eskisi bırakılır; arada kimse alamaz. *Randevu
  saati değişti* e-postasını göndermek için **Müşteriye yeni saati e-postayla bildir**'i, değişikliği müşteri istediyse **Değişiklik
  hakkından düş (müşteri istedi)**'yi işaretle: müşterinin çevrim içi değişiklik hakkından bir tane düşer.
- Hizmetin [randevu soruları](../02-configuration/booking-questions.md) varsa **Müşteri yanıtları**nı görmek.
- Randevudan sonra **Tamamlandı işaretle** ya da **Gelmedi işaretle**.
- **Randevuyu iptal et…** — saat yeniden açılır (*Çakışma* durumundaki bir randevu hiç saat tutmadığı için açılan bir şey olmaz).
- Ödeme bekleyen bir havale siparişinde **ödeme süresini uzat**.

Bir müşteri kendi randevusunu taşıdığında ya da iptal ettiğinde (bkz. [Müşteri değişiklikleri](../02-configuration/customer-changes.md))
geçmişte *müşteri tarafından* yazar ve sana e-posta gelir. Müşterinin iptali WooCommerce siparişini değiştirmez.

İptalden sonra sipariş notu ödemenin durumunu söyler: müşteri ödeme yapmıştı, işletmede ödeyecekti ya da hiç ödeme alınmadı. İptali müşteri yaptıysa mağazaya gelen e-posta da aynısını yazar. Ödenmiş randevuda, hesaplanabiliyorsa randevunun sipariş içindeki payı da yazılır (indirim sonrası, vergi dahil); randevunun sayfası sen iade edene kadar bu metni **Siparişi aç** bağlantısıyla gösterir. Temzilo para hareketi yapmaz: iadeyi WooCommerce siparişindeki iade düğmesiyle yaparsın. Siparişin tamamını iade etmek o siparişin bütün randevularını iptal eder.

## Elle randevu eklemek

Telefonla ya da gelerek alınan randevular için **+ Randevu ekle**'ye tıkla, hizmeti ve boş bir saati seç, müşterinin adını
(zorunlu), telefonunu ve e-postasını gir. Randevu WooCommerce siparişi olmadan oluşturulur ve **Elle eklendi** olarak işaretlenir.

## Dışa aktarmak

**CSV dışa aktar** listeyi indirir; randevu sorularının yanıtları **Yanıtlar** sütunundadır. Dosya Türkçe ayarlı Excel'de doğru açılır (UTF-8, `;` ayırıcı) ve hücreler elektronik tablo
formüllerine karşı güvenli hâle getirilir.

## CSV dosyasından içe aktarmak {#import}

Başka bir randevu programından ya da bir tablodan mı geçiyorsun? **CSV dışa aktar** düğmesinin yanındaki **CSV içe aktar** düğmesine bas, gelecek randevularını üç adımda getir.

1. **Dosya ve eşleştirme.** Bir CSV dosyası seç (en çok 2 MB ve 2.000 satır, ilk satırda sütun adları). Excel dosyan varsa önce CSV olarak kaydet. Dosyada tarih, başlangıç saati, hizmet ve müşteri adı olmalı; telefon, e-posta, bitiş saati ve durum isteğe bağlı. Hangi sütunun ne olduğuna, dosyadaki adların hangi hizmetin olduğuna ve Temzilo'nun tanımadığı durumların ne olacağına bak.
2. **Kontrol.** Henüz hiçbir şey eklenmez. Kaç satırın ekleneceğini, öteki satırların da nedenini görürsün: çalışma saatlerinin dışında, bu saat dolu, tarih okunamadı gibi.
3. **Sonuç.** Eklenmeyen satırları indir, gerekenleri düzelt ve o dosyayı yeniden yükle. Takvimde olan randevular ikinci kez eklenmez.

Bilmen iyi olur:

- Yalnız gelecek randevular eklenir, geçmiş olanlar atlanır.
- Onay e-postası gitmez. Müşterilere hatırlatma ve sonraki değişikliklerin e-postası gidip gitmeyeceğini ikinci adımdaki kutu belirler.
- Müşteri yalnız randevusuyla gelir: hesap ya da müşteri listesi oluşturulmaz.
- Dosya tarayıcında okunur, sunucuda saklanmaz.

**İçe aktarmayı geri al** eklenen randevuları siler ve saatlerini yeniden açar. Sonradan değiştirilen ya da saati gelen randevular kalır. Son içe aktarmayı, onu yapan kişi 30 gün içinde geri alabilir.

## Geç ödemeler ve çakışmalar {#conflicts}

Bazen bir ödeme, tutma süresi bittikten sonra gelir. Saat hâlâ boşsa Temzilo onu yeniden ayırır. Bu arada başkası almışsa randevu
çakışma olarak işaretlenir ve mağazaya **Randevu çakışması** e-postası gider: siparişi iade et ya da elle yeni bir saat ver.

Tamamı iade edilmiş bir sipariş yeniden etkinleşince de aynısı olur: saat kendiliğinden yeniden alınmaz. Müşteri yeniden ödediyse saat ver; ödemediyse randevuyu iptal et. Kısmi iadeden sonra Temzilo yalnız müşterinin hangi saatleri koruduğu belli değilse sana sorar.
