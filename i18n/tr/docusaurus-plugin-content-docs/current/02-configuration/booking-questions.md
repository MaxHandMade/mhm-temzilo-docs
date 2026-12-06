---
sidebar_position: 5
title: Randevu soruları
description: Ödeme sayfasında hizmet başına en fazla 10 kısa soru sor; yanıtların nasıl gösterildiği, dışa aktarıldığı, silindiği ve saklandığı.
---

# Randevu soruları

Bazı hizmetler baştan biraz bilgi ister: *Hangi oda?*, *Asansör var mı?*, *Bilmemiz gereken bir şey var mı?* **Randevu soruları**,
hizmet başına en fazla **10 kısa soru** sormanı sağlar. Müşteri bunları ödeme sayfasında, saat seçicinin hemen altındaki **Birkaç
soru** bölümünde yanıtlar.

## Bir hizmete soru ekle

Randevulu ürünü aç ve **Temzilo** sekmesine git. **Müşteriye sorular** bölümünde **Soru ekle**'ye bas ve bir tür seç:

| Tür | Müşterinin gördüğü | Sınırlar |
|---|---|---|
| **Kısa metin** | Tek satırlık alan | En fazla 1000 karakter (varsayılan 500). |
| **Uzun metin** | Çok satırlı alan | En fazla 2000 karakter (varsayılan 1000). |
| **Seçim** | Bir yanıt seçilecek liste | 2 ile 20 seçenek, her satıra bir tane, her biri en fazla 100 karakter. |
| **Onay kutusu** | Tek bir işaret kutusu | *Gerekli* ise işaretlenmelidir (örneğin bir koşulu onaylamak için). |

Her sorunun soru metni (en fazla 190 karakter), isteğe bağlı bir **Yardım metni** (en fazla 300 karakter) ve bir **Gerekli**
işareti vardır. Sıralamak için okları, silmek için **Kaldır**'ı kullan. Ürünü her zamanki gibi kaydet.

Unutma:

- Bir hizmetin en fazla **10** sorusu olur; metin sorularının **En fazla karakter** değerlerinin toplamı en çok 8000 olabilir.
- Geçersiz ayarlar ürünü kaydederken reddedilir ve hiçbir şey değişmez.
- Gerekli bir soruyu boş bırakan ya da çok uzun yanıt gönderen müşteri, ödeme sayfasında bir iletiyle durdurulur.
- Sorular, siparişte birkaç saat olsa da sipariş başına bir kez sorulur. Müşteri siparişi sonradan ödeme sayfasından öderse verdiği
  yanıtlar kullanılır.
- Bir soru sonradan değişirse verilmiş yanıtlar değişmez: her yanıt, müşterinin gördüğü soru metniyle birlikte saklanır.

## Hassas bilgi sorma

Yanıtlar **kişisel veridir**. Yalnız hizmeti sunmak için gerekeni sor. Özellikle **sağlık bilgisi ya da diğer özel nitelikli veriler**
(örneğin alerjiler, hastalıklar, din ya da siyasi görüş) sorma; ödeme bilgisi ya da kimlik numarası da sorma. Randevu soruları pratik
ayrıntılar içindir. Hizmetin gerçekten hassas bilgi gerektiriyorsa onu, bunun için tasarlanmış ve kullanmana izin verilen bir
kanaldan topla.

## Yanıtlar nerede görünür

- **Temzilo → Randevular**'da randevu ayrıntısında **Müşteri yanıtları** altında.
- **Sipariş** ekranındaki Temzilo kutusunda.
- Mağazaya ve müşteriye giden randevu e-postalarında (WooCommerce'in kendi sipariş e-postalarında ya da faturalarda değil).
- Müşterinin **randevu kartında**, **Yanıtların** altında.
- **CSV dışa aktar** dosyasında, sonda **Yanıtlar** sütununda, `Soru: yanıt | Soru: yanıt` biçiminde.

:::note
Temanda e-posta şablonlarını değiştirdiysen `mhmtemzilo-booking-details.php` kopyanın yanıtları göstermesi için güncellenmesi gerekir.
Değiştirilmiş şablonlar çalışmaya devam eder, ama eklentinin güncel dosyasını yeniden kopyalayıp değişikliklerini tekrar uygulayana
kadar yeni satırları yazmazlar.
:::

## Gizlilik: saklama, dışa aktarma, silme ve tutma süresi {#privacy}

- **Saklama:** siparişte ve siparişin her randevusuyla birlikte, aynı biçimde. Hiçbir önbelleğe girmezler.
- **Dışa aktarma:** WordPress'in kişisel veri dışa aktarmasıyla (**Araçlar → Kişisel verileri dışa aktar**). Randevusu olmayan
  siparişlerin yanıtları da buna dahildir.
- **Silme:** WordPress'in silme aracıyla (**Araçlar → Kişisel verileri sil**) ve bir sipariş WooCommerce'in kendi gizlilik
  araçlarıyla silindiğinde. İkisi de yanıtları hem randevudan hem siparişten kaldırır.
- **Tutma süresi:** randevunun kişisel bilgileriyle aynı süre. **Kişisel bilgileri saklama süresi** (**Temzilo → Ayarlar**,
  varsayılan 24 ay) dolunca yanıtlar ad, e-posta ve telefonla birlikte kaldırılır. Tarih, hizmet ve durum istatistik için kalır.
- **Eklenti silinince tüm Temzilo verilerini sil** seçeneği siparişlerde saklanan yanıtları da kaldırır. Siparişteki randevu satırı
  (tarih ve saat) sipariş geçmişi olarak kalır. Yanıtların WooCommerce üzerinden kaldırılabilmesi için eklentiyi WooCommerce etkinken
  sil.

:::caution
24 aylık varsayılan eklentinin varsayılanıdır, hukuki tavsiye değildir. **Ülkendeki saklama yükümlülüklerini kontrol et** (örneğin
mesafeli satış ya da vergi kayıtları için) ve süreyi bunlara göre ayarla. Temzilo senin yerine hukuki bir metin eklemez.
:::
