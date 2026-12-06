---
sidebar_position: 6
title: Kuponlar, vergiler ve faturalar
description: WooCommerce kuponlarının randevularla nasıl çalıştığı ve bir siparişi iade ettiğinde ne olduğu.
---

# Kuponlar, vergiler ve faturalar

Temzilo saati sıradan bir WooCommerce ürünü olarak satar; fiyatlar, kuponlar ve iadeler WooCommerce'indir. Bu sayfa nelerin denendiğini ve
nasıl davrandığını listeler.

## Kuponlar

| Kupon | Ne olur |
|---|---|
| **Yüzde indirimi** (sepet) | Seçilen saatlerin fiyatına uygulanır. Saat başına fiyat 100, üç saat ve %20 kupon ile toplam 3 × 100 × 0,8 = 240 olur. Üç saat her zamanki gibi tutulur. |
| **Ürün başına sabit indirim** | WooCommerce bunu adetle çarpar. *Saat başına* fiyatlamada adet seçilen saat sayısıdır; yani indirim **sipariş başına bir kez değil, saat başına bir kez** uygulanır: üç saatte 10 indirim 30 indirim eder (fiyat 100 iken toplam 270). |
| **%100 indirim** | Sipariş ücretsiz olur ve randevu **hemen onaylanır**; ödeme durumu **Ücretsiz** görünür. |

Sepette kupon varken müşteri bir saat eklerse ya da çıkarırsa indirim yeniden hesaplanır ve önceden tutulan saat bırakılır.

## Vergiler ve faturalar

Temzilo vergi hesaplamaz ve fatura kesmez: fiyat, vergi ve fatura WooCommerce'ten ve kullandığın fatura eklentisinden gelir. Satışa
başlamadan önce deneme bir randevu al ve eklentinin ürettiği faturayı kontrol et.

## İadeler {#refunds}

WooCommerce'te bir siparişi **tamamen iade** ettiğinde randevu iptal edilir, saat yeniden açılır ve müşteri sipariş için tek bir iptal
e-postası alır. Müşterinin kendi iptali siparişi hiçbir zaman iade etmez ya da değiştirmez, bkz.
[Müşteri değişiklikleri](./customer-changes.md#cancelling-does-not-touch-the-order).
