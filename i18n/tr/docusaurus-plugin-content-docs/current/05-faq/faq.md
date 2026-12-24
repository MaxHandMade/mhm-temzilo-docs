---
sidebar_position: 1
title: Sık sorulan sorular
description: Klasik ödeme sayfası, saat dilimi uyarıları, ödeme yöntemleri, kapasite, saat tutma, e-postalar ve kaldırma.
---

# Sık sorulan sorular

## Saat seçici ödeme sayfasında görünmüyor {#picker-missing}

İki şeyi kontrol et:

1. **Ödeme sayfası Ödeme (Checkout) bloğunu kullanıyor.** Klasik ödeme sayfası (`[woocommerce_checkout]` kısa kodu) randevulu hizmet
   satamaz; kullanılıyorsa Temzilo yönetim panelinde bir uyarı gösterir. Ödeme sayfasını düzenleyicide aç, Klasik Ödeme bloğunu seç
   ve “Bloklara dönüştür”ü seç.
2. **Sepetteki ürün randevulu:** Temzilo sekmesinde **Randevulu ürün** işaretli.

## Müşteri hiç boş saat görmüyor {#no-free-times}

Seçici yalnız hizmetin çalışma saatlerinin içinde kalan, o tarih için kapatılmamış, tamamen dolmamış ve randevu aralığındaki saatleri gösterir:
**En erken** (varsayılan 24 saat sonrası) ile **En geç** (varsayılan 14 gün ileri) arası. Uzun bir ürün süresi, ona sığacak kadar
uzun bir aralık da ister. **Temzilo → Çalışma saatleri**'ni ve ürünün Temzilo sekmesini kontrol et (hizmetin [kendi saatleri](../02-configuration/working-hours.md#service-hours) olabilir).

## Aynı saate birden fazla müşteri randevu alabilir mi? {#capacity}

Evet. Varsayılan olarak bir saate bir müşteri randevu alır, ama 50'ye kadar izin verebilirsin: ürünün Temzilo sekmesinde
**Kapasite (randevu saati başına kişi)** alanını ayarla. Müşteriler kaç yer kaldığını görür, randevu listesi de dolu ve toplam yeri
gösterir. Bkz. [Kapasite](../02-configuration/bookable-product.md#capacity).

## İki hizmet aynı saate alınabilir mi? {#two-services}

Hayır. İki farklı hizmet aynı ana alınamaz; her birinin kendi çalışma saatleri olsa da.

## Bir hizmetin kendi çalışma saatleri olabilir mi? {#service-hours}

Evet. Ürünün Temzilo sekmesinde **Çalışma saatleri** altında **Bu hizmete özel saatler**'i seç. Bkz. [Kendi saatleri olan hizmetler](../02-configuration/working-hours.md#service-hours).

## Sihirbaz saat diliminin kontrol edilmesi gerektiğini söylüyor {#time-zone}

Siten şehir yerine sabit bir UTC ofseti (örneğin UTC+3) kullanıyor. Sabit ofset yaz saati değişikliklerini izlemez. Şehrini
**Ayarlar → Genel → Saat dilimi**'nden seç.

## Sihirbaz açık ödeme yöntemi olmadığını söylüyor {#no-payment-method}

Ödeme yöntemi olmadan müşteri ödeme yapamaz. **WooCommerce → Ayarlar → Ödemeler**'den en az bir ödeme yöntemini aç. Havale, kartla
ödeme ve işletmede ödeme Temzilo ile çalışır.

## "Tutuluyor" ile "Onaylı" arasındaki fark nedir? {#held-vs-confirmed}

**Tutuluyor**, müşterinin siparişi verdiği ve ödediği anlamına gelir: saati (kapasite birden fazlaysa onun yerini)
başkası alamaz ama randevu henüz kesinleşmedi. Ödeme
gelince **Onaylı** olur. Tutma süresi içinde gelmezse saat yeniden açılır. Bkz.
[Müşterinin gördükleri](../03-daily-use/customer-checkout.md#while-paying).

## Müşteri randevu alamadığını söylüyor: "ödeme bekleyen çok fazla randevun var" {#too-many-holds}

Bir ziyaretçinin ödemeden çok sayıda saati tutmasını önlemek için Temzilo, aynı anda bekleyebilecek ödenmemiş randevu sayısını
sınırlar. Müşteri önceki ödenmemiş siparişlerini tamamlamalı ya da o tutmaların süresi dolunca yeniden denemeli.

## Müşterilere e-postalar gelmiyor {#emails}

Temzilo'nun e-postaları WooCommerce e-postalarıdır. Her birinin **WooCommerce → Ayarlar → E-postalar**'da açık olduğunu ve sitenin
genel olarak e-posta gönderebildiğini (WooCommerce'in kendi sipariş e-postalarının geldiğini) kontrol et. Birçok barındırma
güvenilir teslim için bir SMTP eklentisi ister.

## Eklentiyi silersem verilerime ne olur? {#uninstall}

Varsayılan olarak **korunur**: randevular, çalışma saatleri ve ayarlar veritabanında kalır; Temzilo'yu sonra yeniden kurarsan onları
bulursun. Eklentiyi silerken her şeyi kaldırmak için önce **Temzilo → Ayarlar**'da **Eklenti silinince tüm Temzilo verilerini sil**'i
işaretle. WooCommerce siparişleri hiçbir zaman silinmez.

## Müşteriler randevularını değiştirebilir ya da iptal edebilir mi? {#customer-changes}

Yalnız sen izin verirsen. **Temzilo → Ayarlar**'dan müşteri değişikliklerini aç, sonra kesim saatlerini ve değişiklik sayısını belirle.
Oturum açmış müşteriler sipariş sayfasındaki düğmeleri kullanır; misafirler **Bana bağlantı gönder**'e basar ve e-postayla, 30 dakika
geçerli tek kullanımlık bir bağlantı alır. Müşterinin iptali saati açar ama WooCommerce siparişini hiçbir zaman değiştirmez ve hiçbir şey
iade etmez: istersen iadeyi WooCommerce'te kendin yaparsın. Bkz. [Müşteri değişiklikleri](../02-configuration/customer-changes.md).

## Temzilo kuponlarla çalışır mı? {#coupons}

Evet, [kuponlar sayfasında](../02-configuration/coupons-taxes-invoices.md) listelenen durumlar için: yüzde kuponları ve ürün başına sabit tutarlı kuponlar WooCommerce tarafından fiyatın üzerine uygulanır. Ürün başına sabit tutarlı kupon WooCommerce'in kuralını izler: indirim adetle çarpılır, burada adet seçilen saat sayısıdır; yani indirim sipariş başına bir kez değil, saat başına bir kez uygulanır. %100 kupon siparişi ücretsiz yapar ve randevu hemen onaylanır. Bkz. [Kuponlar, vergiler ve faturalar](../02-configuration/coupons-taxes-invoices.md).

## Temamda e-posta şablonlarını değiştirdim. Randevu yanıtları görünür mü? {#email-templates}

Yeni şablonu kopyalayana kadar hayır. Değiştirdiğin şablonlar çalışmaya devam eder, ama yanıtları eklentinin `templates/emails/`
klasöründeki güncel `mhmtemzilo-booking-details.php` dosyası (HTML ve düz metin) yazdırır. Onu yeniden temanın `woocommerce/emails/`
klasörüne kopyala ve değişikliklerini tekrar uygula.

## Yardımı nereden alırım? {#help}

WordPress.org'daki [MHM Temzilo destek forumundan](https://wordpress.org/support/plugin/mhm-temzilo/). Neleri yazman gerektiği
için [Yardım almak](../04-support/support.md) sayfasına bak.
