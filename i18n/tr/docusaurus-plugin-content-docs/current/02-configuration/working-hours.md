---
sidebar_position: 1
title: Çalışma saatleri ve randevu kuralları
description: Haftalık saatler, kapalı günler ve ek saatler, müşterinin hangi saatleri alabileceğini belirleyen kurallar.
---

# Çalışma saatleri ve randevu kuralları

Bu sayfadaki her şey **Temzilo → Çalışma saatleri**'ndedir. **Değişiklikleri kaydet**'e tıkladığın anda yeni randevular için
geçerli olur; mevcut randevular kaydırılmaz.

Bir istisna var: tek bir hizmetin kendi saatleri olabilir. Onları üründe belirlersin, bkz. [Kendi saatleri olan hizmetler](#service-hours).

![Temzilo → Çalışma saatleri](/img/docs/admin/working-hours-tr.webp)

## Haftalık düzen

Çalıştığın günleri işaretle ve saatleri gir. Bir günde **birden fazla aralık** olabilir — eklemek için **+ aralık**'a tıkla. İki
aralık arasındaki boşluk bir aradır (örneğin öğle arası: 09:00–12:00 ve 13:00–18:00). İşaretlenmeyen günler kapalıdır.

Müşteri yalnız bir aralığa tamamen sığan saatleri seçebilir.

Bunlar **genel çalışma saatleri**dir. Kendine özel saat vermediğin her hizmet bunlara uyar.

## Kapalı günler ve ek saatler

Tek bir tarih için **+ Kapalı ya da ek açık zaman ekle**'yi kullan:

- **Kapalı** — tatil, izin günü ya da yalnız birkaç saat.
- **Ek açık zaman** — normalde çalışmadığın bir günde ya da saatlerde aç.

Her kayda kendin için kısa bir not ekleyebilirsin. Kayıtlar bir **Sil** bağlantısıyla listelenir.

Kapalı günler bütün hizmetlere uygulanır. Ek açık zaman, kendi saatleri olan hizmetlere uygulanmaz.

## Kendi saatleri olan hizmetler {#service-hours}

Bazı hizmetler yalnız belirli günlerde ya da saatlerde verilir. Böyle bir hizmete kendi haftalık saatlerini verebilirsin:

1. Ürünü aç ve **Ürün verileri → Temzilo**'ya git.
2. **Çalışma saatleri** altında **Bu hizmete özel saatler**'i seç. Başlangıçta genel saatlerinin bir kopyasıdır. Genel saatler boşsa Pazartesi–Cuma 09:00–17:00 ile başlar.
3. Günleri ve saatleri değiştir. En az bir gün açık olmalı.
4. Ürünü kaydet.

**Genel çalışma saatleri** seçiliyken (varsayılan) hizmet bu sayfaya uymaya devam eder.

Kendi saatleri olan bir hizmette:

- Kendi saatleri haftalık düzenin **yerine** geçer. Haftalık düzeni değiştirmek bu hizmeti etkilemez.
- Kapalı günler yine geçerlidir. Ek açık zaman geçerli değildir.
- Aşağıdaki randevu kuralları aynı kalır.

Değişken bir ürünün bütün varyasyonları bu saatleri paylaşır. İki farklı hizmet aynı ana alınamaz; her birinin kendi saatleri olsa da.

En az bir hizmetin kendi saatleri olduğunda **Temzilo → Çalışma saatleri** sayfasında **Kendi saatleri olan hizmetler** listesi görünür; her birinin açık günleri yazar. Bir ada tıklayınca o ürünün Temzilo sekmesi açılır.

**Yeni saatlerin dışında kalan randevular.** Bir hizmetin yeni saatlerini kaydettiğinde alınmış randevularından bazıları artık sığmıyorsa, ürün sayfasındaki bir uyarı kaç tane olduğunu söyler ve ilk birkaç saati gösterir. Hiçbiri iptal edilmez. **Randevuları aç**'a tıkla ve her biri için ne yapacağına karar ver.

Geri dönmek için Temzilo sekmesinde **Genel çalışma saatleri**'ni seç ve ürünü kaydet.

## Randevu kuralları

| Kural | Varsayılan | Ne yapar |
|---|---|---|
| Randevu süresi | 30 dakika | Bir randevunun varsayılan süresi. Bir ürün kendi süresini Temzilo sekmesinde belirleyebilir. 15 dakikanın katı, en fazla 480 (8 saat). |
| En erken | 24 saat sonrası | Müşterinin en erken ne zamana randevu alabileceği. 24 iken müşteri önümüzdeki 24 saat içinde başlayan bir saati alamaz. |
| En geç | 14 gün ileri | Müşterinin ne kadar ileriye randevu alabileceği (1 ile 62 gün arası). |
| Randevular arası ara | 0 dakika | Her randevudan sonra boş bırakılan süre. Bir siparişteki arka arkaya saatlerde yalnız sonuncudan sonra bırakılır. |
| Havale için ödeme süresi | 24 saat | Havale siparişinde saat bu kadar tutulur. Süre dolunca sipariş iptal edilir ve saat yeniden açılır. |
| Kart ödemesinde saati tutma süresi | 45 dakika | Kart ödemesi tamamlanırken saat bu kadar tutulur (en az 15). Ödeme gelmezse saat yeniden açılır; siparişin kendisi iptal edilmez. PayTR'de Temzilo bu değer ile PayTR'nin kendi süre sınırı + 15 dakikadan büyük olanı kendiliğinden kullanır; başka kart sağlayıcılarında bu süreyi sağlayıcının süre sınırından uzun tut. |
| Hatırlatma e-postası | Açık, 24 saat önce | Müşteriye randevudan önce hatırlatma gönderir. Yeni ayar, daha önce alınmış randevular için de geçerlidir. |

Ürünler **En erken** ve **En geç** kurallarını kendi Temzilo sekmelerinde değiştirebilir — bkz.
[Randevulu ürün](./bookable-product.md).

## Saat dilimi

Temzilo her saati sitenin **Ayarlar → Genel**'deki saat diliminde gösterir ve satar. UTC+3 gibi sabit bir ofset yerine bir
**şehir** seç (örneğin Europe/Istanbul): şehir yaz saati değişikliklerini izler, sabit ofset izlemez. Sabit ofset kullanılıyorsa
kurulum sihirbazı (4. adım) seni uyarır.

Süresi dolan tutmaları Temzilo kendisi bırakır; bunun için bir şey ayarlaman gerekmez.
