---
sidebar_position: 2
title: Randevulu ürün
description: Bir WooCommerce ürününü randevulu yap; süresini, siparişteki saat sayısını, kapasitesini, fiyatlamasını, çalışma saatlerini ve randevu aralığını belirle.
---

# Randevulu ürün

Her **basit** ya da **değişken** WooCommerce ürünü randevu olarak satılabilir. Kurulum sihirbazı senin için bir ürün oluşturur ya
da hazırlar; başka ürünler için ya da birini ince ayarlamak için ürünü aç ve **Ürün verileri → Temzilo**'ya git.

![Ürün verilerindeki Temzilo sekmesi](/img/docs/admin/product-tab-tr.webp)

## Alanlar

| Alan | Ne yapar |
|---|---|
| **Randevulu ürün** | Bu ürün için randevuyu açar. Ürün sepetteyken ödeme sayfasında saat seçici görünür. |
| **Saat süresi (dk)** | Bir randevunun ne kadar sürdüğü. 15'in katı, 15 ile 480 (8 saat) arası. |
| **En az saat** / **En çok saat** | Müşterinin bir siparişte kaç saat alabileceği, 1 ile 10 arası (en az ≤ en çok). 2–3 saatlik seanslar için en çoğu 3 yap ve *Saat başına* fiyatlamayı kullan. |
| **Kapasite (randevu saati başına kişi)** | Aynı saate kaç müşterinin randevu alabileceği, 1 ile 50 arası. Boş bırakılırsa 1. Bkz. [Kapasite](#capacity). |
| **Fiyatlama** | **Saat başına** — ürün fiyatı bir saatin fiyatıdır; sepetteki adet seçilen saat sayısına eşitlenir. **Sabit (tek saat)** — bir randevu için tek fiyat. |
| **Yer** | İsteğe bağlı. Randevuyla birlikte gösterilir (örneğin bir adres ya da "Online"). |
| **En erken randevu (saat sonrası)** | İsteğe bağlı. Boş bırakırsan Temzilo → Çalışma saatleri'ndeki genel kural geçerli olur. |
| **En geç randevu (gün ileri)** | İsteğe bağlı, 1 ile 62 arası. Boş bırakırsan genel kural geçerli olur. |
| **Çalışma saatleri** | **Genel çalışma saatleri** (varsayılan) ya da **Bu hizmete özel saatler**. Bkz. [Kendi saatleri olan hizmetler](./working-hours.md#service-hours). |
| **Müşteri değişiklikleri** | İsteğe bağlı. Bu hizmet için çevrim içi değişikliğe izin ver ya da verme ve kendi kesim saatlerini belirle. Bkz. [Müşteri değişiklikleri](./customer-changes.md). |
| **Müşteriye sorular** | İsteğe bağlı. Ödeme sayfasında en fazla 10 kısa soru. Bkz. [Randevu soruları](./booking-questions.md). |
| **İptal ve değişiklik politikası** | İsteğe bağlı. Boş bırakırsan Temzilo → Ayarlar'daki genel politika kullanılır. |

Bir değer geçerli değilse (örneğin 50 ya da 600 dakikalık bir süre) WooCommerce ürün sayfasının üstünde bir hata gösterir — süre
için: *Temzilo: randevu süresi 15 dakikanın katı olmalı (15–480).* — ve Temzilo alanlarının hiçbiri kaydedilmez; ürün önceki
ayarlarını korur.

## Kapasite {#capacity}

Varsayılan olarak bir saat tek müşterinindir: randevu alındıktan sonra başka kimse o saati seçemez. Grup dersi, sınıf ya da
atölye için **Kapasite (randevu saati başına kişi)** alanına aynı saate randevu alabilecek müşteri sayısını yaz — en çok 50.

![Temzilo sekmesindeki kapasite alanı, 3 olarak ayarlı](/img/docs/admin/product-capacity-tr.webp)

Birden fazla yer olduğunda:

- ödeme sayfasındaki saat seçici her saatin altında kaç yer kaldığını gösterir (örneğin **2 yer kaldı**). Bütün yerleri dolan saat
  artık sunulmaz. Bkz. [Müşterinin gördükleri](../03-daily-use/customer-checkout.md#seats).
- **Temzilo → Randevular** her saatin dolu ve toplam yerini gösteren bir **Doluluk** sütunu gösterir (örneğin **1 / 3**). Bkz.
  [Randevuları yönetmek](../03-daily-use/appointments.md#seats).

**Kapasiteyi sonradan değiştirmek:**

- **Düşürmek mevcut randevuları asla iptal etmez.** Yaklaşan bir saatte yeni kapasiteden fazla randevu varsa, kaydettikten sonra
  ürün sayfasındaki bir uyarı bunu söyler: mevcut randevular korunur ve o saat yer açılana kadar yeni randevu almaz.
- **Artırılan kapasite yalnız henüz randevusu olmayan saatlere uygulanır.** Randevusu olan bir saat, randevuların alındığı andaki
  yer sayısını korur.

1 ile 50 arasında olmayan (ya da tam sayı olmayan) bir kapasite kaydedilmez: WooCommerce *Temzilo: kapasite 1 ile 50 arasında bir
tam sayı olmalıdır.* der ve Temzilo alanlarının hiçbiri kaydedilmez.

## Fiyat

Fiyat, ürünün olağan WooCommerce fiyatıdır. **Saat başına** fiyatlamada bu bir saatin fiyatıdır: üç saat alan müşteri fiyatın üç
katını öder. 0 fiyat kabul edilir (örneğin ücretsiz ilk görüşme).

## Tüm randevulu ürünler tek bakışta

**Temzilo → Ayarlar → Randevulu ürünler**, her randevulu ürünü süresi, siparişteki saat sayısı ve fiyatlamasıyla listeler ve her
ürünün Temzilo sekmesine bağlantı verir.
