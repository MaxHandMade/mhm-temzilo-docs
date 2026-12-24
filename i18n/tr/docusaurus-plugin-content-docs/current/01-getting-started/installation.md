---
sidebar_position: 1
title: Kurulum
description: Gereksinimler, WordPress.org üzerinden (ya da ZIP ile) kurulum ve etkinleştirmede olanlar.
---

# Kurulum

## Gereksinimler

| | En az |
|---|---|
| WordPress | 7.0 |
| PHP | 8.2 |
| WooCommerce | 11.2 |
| Veritabanı | InnoDB ile MySQL ya da MariaDB |
| Ödeme sayfası | WooCommerce **Ödeme (Checkout) bloğu** kullanmalı |

Temzilo, WordPress 7.2 ve WooCommerce 11.4'e kadar test edildi.

Temzilo 1.6.0'dan beri PHP 8.2 ya da üstü gerekir. PHP 8.1 kullanan bir site güncellemeyi görür ama kuramaz; PHP güncellenene kadar 1.5.2'de kalır. PHP sürümünü nasıl değiştireceğini barındırma firman söyleyebilir.

:::warning Ödeme sayfası Ödeme (Checkout) bloğunu kullanmalı
Saat seçici WooCommerce **Ödeme bloğunun** içinde çalışır. Klasik ödeme sayfası (`[woocommerce_checkout]` kısa kodu) randevulu
hizmet satamaz. Ödeme sayfan hâlâ klasikse Temzilo yönetim panelinde bir uyarı gösterir; kurulum sihirbazı da sayfayı açıp bloğa
çevirmen için bir düğme sunar.
:::

## Eklentiyi kur

Temzilo, WordPress.org eklenti dizininden ücretsiz kurulan bir eklentidir. Önce WooCommerce'i kur ve etkinleştir, sonra:

1. WordPress'te **Eklentiler → Eklenti ekle**'ye git ve **MHM Temzilo** diye ara.
2. **Şimdi kur**'a, ardından **Etkinleştir**'e tıkla.

### ZIP dosyasından kur

Sitenden dizine erişemiyorsan (örneğin kısıtlı bir barındırmada) eklentinin ZIP'ini
[WordPress.org sayfasından](https://wordpress.org/plugins/mhm-temzilo/) indirip yükleyebilirsin:

1. **Eklentiler → Eklenti ekle → Eklenti yükle**'ye git, ZIP'i seç ve **Şimdi kur**'a tıkla.
2. **Etkinleştir**'e tıkla.

## Etkinleştirince ne olur

Etkinleştirir etkinleştirmez Temzilo **kurulum sihirbazını** açar. Sihirbaz hizmetin, çalışma saatlerin, randevulu ürünün ve
ödeme sayfan için bir kontrolden geçirir. [Kurulum sihirbazı](./setup-wizard.md) ile devam et.

**Şimdilik atla, sonra bitiririm** de diyebilirsin. Kurulum tamamlanana kadar **Temzilo → Randevular** sayfasındaki bir liste
eksik kalanları gösterir; sihirbazı istediğin zaman **Temzilo → Ayarlar**'dan yeniden açabilirsin.

## Güncelleme

Güncellemeler, dizindeki her eklenti gibi WordPress.org üzerinden gelir. Yeni sürüm çıktığında **Eklentiler** ekranı (ve
**Pano → Güncellemeler**) bunu gösterir: **Şimdi güncelle**'ye tıkla. Temzilo için otomatik güncellemeyi açtıysan WordPress bunu
senin yerine yapar.

Randevuların, çalışma saatlerin ve ayarların korunur. Güncelleme kurulum sihirbazını yeniden açmaz.

Temzilo'yu ZIP dosyasından kurduysan da aynı eklentidir; güncellemeler aynı şekilde gelir.

:::note Önceki bir sürümden geliyorsan
1.2.0'dan önceki sürümler başka bir adla özel olarak dağıtılıyordu. MHM Temzilo 1.2.0 sıfırdan kurulur: o sürümlerin verilerini
okumaz.
:::
