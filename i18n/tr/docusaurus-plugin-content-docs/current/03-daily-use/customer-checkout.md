---
sidebar_position: 1
title: Müşterinin gördükleri
description: WooCommerce ödeme sayfasındaki saat seçici, ödeme sürerken saatin tutulması, randevu kartı ve e-postalar.
---

# Müşterinin gördükleri

Temzilo'nun ayrı bir randevu sayfası yoktur: müşterin **WooCommerce ödeme sayfasında**, ödemeyle aynı adımda randevu alır.

## Ödeme sayfasında saat seçmek

Sepette randevulu bir ürün varsa ödeme sayfası **Saatlerini seç** bölümünü gösterir (ürün siparişte tek saate izin veriyorsa
**Saatini seç**):

- her günde kaç saatin boş olduğunu gösteren bir **gün şeridi** — kapalı günler işaretlidir;
- seçilen günün **boş saatleri**;
- fiyatla birlikte **Seçtiklerin** ve her saati kaldırmak için bir düğme.

Saatler sitenin saat biçiminde görünür; biçimi **Ayarlar → Genel**'den değiştirirsin (örneğin *14:00* ya da *2:00 pm*).

![Ödeme sayfasındaki saat seçici, henüz seçim yok](/img/docs/checkout/picker-empty-tr.webp)

Müşteri ürünün izin verdiği en fazla sayıya kadar bir ya da birkaç saat, **farklı günlerde** de seçebilir. Saat başına fiyatlamada
sepetteki adet seçilen saat sayısına eşitlenir — müşteri adedi kendisi değiştirmez.

![İki saat seçilmiş](/img/docs/checkout/picker-two-hours-tr.webp)

Müşteri saat seçmeden **Sipariş Ver**'e basarsa seçici **Randevun için bir gün ve saat seç.** iletisini gösterir, görünür alana
kayar ve odağı alır.

![Saat seçilmediğinde gösterilen ileti](/img/docs/checkout/picker-error-tr.webp)

### Kalan yerler {#seats}

Ürünün [kapasitesi](../02-configuration/bookable-product.md#capacity) birden fazla yerse her saat kaç yerin hâlâ boş olduğunu
gösterir, örneğin **2 yer kaldı**. Bütün yerleri dolan saat artık sunulmaz. Varsayılan kapasite olan birde seçici yukarıda
anlatıldığı gibi görünür.

![2 yer kalan bir saat, yanında 3 yer kalan saatler](/img/docs/checkout/picker-seats-tr.webp)

### Bu arada saat alınırsa

İki müşteri aynı boş saate (ya da bir saatin son boş yerine) bakıyor olabilir. Siparişi önce veren saati alır; ikincisi
saatlerinden birinin az önce alındığını görür, boş saatler yenilenir ve **bilgileri doldurulmuş kalır**, yalnız yeniden seçer.

### Sorular

Hizmetin [randevu soruları](../02-configuration/booking-questions.md) varsa saat seçicinin altında **Birkaç soru** adlı bir bölüm çıkar.
Gerekli sorular yanıtlanmadan sipariş verilemez.

## Müşteri öderken {#while-paying}

| Ödeme | Saate ne olur |
|---|---|
| Kart (örneğin PayTR) | Kart ödemesi süresince tutulur (Temzilo → Çalışma saatleri, varsayılan 45 dakika). Başarısız bir ödeme tutmayı korur; müşteri siparişin ödeme sayfasından yeniden deneyebilir. Kartlı siparişler asla kendiliğinden iptal edilmez. |
| Havale | Havale son tarihine kadar tutulur (varsayılan 24 saat). Para gelmezse sipariş iptal edilir ve saat yeniden açılır. |
| İşletmede ödeme, ücretsiz siparişler | Hemen onaylanır. |

Ödeme bekleyen birkaç siparişi olan müşteriden, daha fazla randevu almadan önce onları tamamlaması istenir.

## Siparişten sonra

Sipariş onay sayfası ve **Hesabım → Siparişler**, alınan her saat için tarih, saat, saat dilimi, hizmet ve durumuyla (örneğin
*Ödeme bekleniyor; saatin senin için tutuluyor.*) bir **randevu kartı** gösterir. Onaylı randevularda bir **takvim dosyası
(.ics)** ve bir **Google Takvim** bağlantısı bulunur.

![Sipariş onay sayfasındaki randevu kartları](/img/docs/checkout/order-received-tr.webp)

[Müşteri değişikliklerine](../02-configuration/customer-changes.md) izin verirsen kart, kesim anına kadar **Saati değiştir** ve
**Randevuyu iptal et** düğmelerini de sunar; misafirler önce **Bana bağlantı gönder**'e basar.

Müşteriye ayrıca e-postalar gider: randevu onaylandı, randevudan önce hatırlatma, saat değişti ve randevu iptal edildi — bkz.
[Ayarlar ve e-postalar](../02-configuration/settings.md#emails).
