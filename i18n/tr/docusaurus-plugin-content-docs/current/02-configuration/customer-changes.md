---
sidebar_position: 4
title: Müşteri değişiklikleri
description: Müşterilerin onaylı bir randevunun saatini sipariş sayfasında değiştirmesine ya da iptal etmesine izin ver; misafirler için tek kullanımlık e-posta bağlantısı.
---

# Müşteri değişiklikleri

Varsayılan olarak başka bir saate ihtiyacı olan müşteri seninle iletişime geçmek zorundadır. **Müşteri değişiklikleri** açıkken müşteri,
belirlediğin kurallar içinde onaylı bir randevunun **saatini değiştirebilir** ya da randevuyu kendi sipariş sayfasında **iptal
edebilir**. Her seferinde e-postayla haberin olur.

Varsayılan olarak **kapalıdır**; yani önceki bir sürümden güncellediğinde sen açana kadar hiçbir şey değişmez.

## Aç

**Temzilo → Ayarlar**'ı aç. **Müşteri değişiklikleri** kartında:

| Ayar | Varsayılan | Ne yapar |
|---|---|---|
| **Müşteriler randevularını çevrim içi değiştirebilsin ya da iptal edebilsin** | Kapalı | Ana anahtar. |
| **Çevrim içi iptale izin ver** | Açık | Müşteriler yalnız randevularını taşıyabilsin istiyorsan işareti kaldır. |
| **İptal en geç** | Randevudan 24 saat önce | Bu andan sonra müşteri çevrim içi iptal edemez. |
| **Saat değişikliği en geç** | Randevudan 24 saat önce | Bu andan sonra müşteri randevuyu çevrim içi taşıyamaz. |
| **Randevu başına değişiklik** | 1 | Müşteri bir randevuyu en çok kaç kez taşıyabilir. **0** ise müşteriler yalnız iptal edebilir. |

Saatler 0 ile 720 arasında tam sayıdır. Değişiklik hakkını bitirmiş ya da kesim anını geçmiş bir müşteri *Değişiklikler artık
çevrim içi yapılamıyor. Lütfen mağazayla iletişime geç.* iletisini görür.

### Tek bir hizmet için farklı kurallar

Ürünün **Temzilo** sekmesindeki **Müşteri değişiklikleri** bölümünde **Çevrim içi değişiklikler** seçeneği vardır: genel ayarı kullan,
**Bu hizmet için izinli** ya da **Bu hizmet için izinli değil**; ayrıca o hizmete özel **İptal en geç (saat önce)** ve **Saat değişikliği
en geç (saat önce)**. Boş alanlar genel ayarı kullanır. Ürünün seçimi iki yönde de baskındır: genel ayar kapalıyken bir hizmete izin
verebilir, ya da tersini yapabilirsin.

## Müşteri ne görür

Yalnız iptal edilmemiş, iade edilmemiş ve başarısız olmamış bir siparişin **onaylı** randevusu değiştirilebilir. Sipariş sayfasında, **Hesabım → Siparişler**'den açtığın sipariş görünümü dahil, randevu kartı son tarihle birlikte *Bu randevuyu … tarihine kadar değiştirebilir ya da iptal
edebilirsin.* der ve **Saati değiştir** ile **Randevuyu iptal et** düğmelerini sunar.

- **Saati değiştir**, ödeme sayfasındaki gibi gün şeridini ve boş saatleri açar. Yeni saat önce kilitlenir, eskisi sonra bırakılır;
  müşteri hiçbir zaman saatsiz kalmaz. Bu arada başkası tarafından alınmış bir saat reddedilir ve müşteri yeniden seçer. Bir
  siparişte birkaç saat varsa her randevu ayrı taşınır.
  Seçici bugüne değil, ilk randevu alınabilir güne (çalışma saatlerin ve en erken randevu süren) açılır.
- **Randevuyu iptal et**, son tarihi, iptal ve değişiklik politikanı ve **iptalin ödemeyi kendiliğinden iade etmediği** notunu
  gösteren bir onay ister. Saat başka müşteriler için yeniden açılır.

Müşteri hâlâ değişiklik yapabiliyorsa randevu e-postaları *Randevunu görüntüle* yerine *Randevunu görüntüle ya da değiştir* der.

### Üyeler ve misafirler

| | Randevuyu nasıl değiştirir |
|---|---|
| **Oturum açmış müşteri** | Hesabındaki sipariş sayfasının düğmelerini kullanır. Başka bir şey gerekmez. |
| **Misafir** (hesapsız sipariş verdi) | Sipariş sayfasında **Bana bağlantı gönder**'e basar. **Siparişin fatura e-posta adresine** bir bağlantı göndeririz; bağlantı **bir kez** ve **30 dakika** boyunca çalışır. Bağlantı sipariş sayfasını düğmelerle birlikte açar. |

Misafire eklenen bu adım bilerek konmuştur: sipariş sayfasının adresi tarayıcı geçmişinde ya da iletilmiş bir e-postada kalabilir; bu
yüzden misafir, siparişteki posta kutusunu *şu anda* okuyabildiğini kanıtlar. Bağlantının süresi dolmuşsa sayfa bunu söyler ve misafir
yenisini isteyebilir. Bir bağlantı o siparişin tüm randevularını açar.

:::note
WooCommerce, 10 dakikadan eski bir siparişi göstermeden önce misafirden fatura e-postasını doğrulamasını ister. **Bana bağlantı
gönder** düğmesi, WooCommerce sipariş sayfasını gösterdiği her durumda görünür: siparişin hemen ardından ya da misafir adresi
WooCommerce'in kendi formunda doğruladıktan sonra. Temzilo bu denetimi zayıflatmaz.
:::

### "Randevu yönetim bağlantısı" e-postası kapalıysa

Bağlantıyı **Randevu yönetim bağlantısı** adlı bir WooCommerce e-postası gönderir (**WooCommerce → Ayarlar → E-postalar**). Kapatırsan
**misafirler çevrim içi değişiklik ya da iptal yapamaz**: kartlarında bunun yerine *Lütfen mağazayla iletişime geç* yazar ve
Temzilo → Ayarlar'daki Müşteri değişiklikleri kartında bir uyarı çıkar. Oturum açmış müşteriler etkilenmez. Misafirlerin müşteri
değişikliklerini kullanmasını istiyorsan e-postayı açık tut.

## Kesim anı ve en erken randevu

Müşteri randevuyu taşırken iki kural geçerlidir ve farklı şeyleri korurlar:

- **Saat değişikliği en geç**, müşterinin randevuyu hâlâ taşıyıp taşıyamayacağına karar verir.
- **En erken** (Temzilo → Çalışma saatleri, varsayılan 24 saat) *hangi yeni saatlerin* sunulacağına karar verir. Yeni saat, yeni bir
  randevuyla aynı kurala uyar.

Örneğin 48 saatlik değişiklik penceresi ve 24 saatlik en erken randevu ile randevuya 50 saat kala müşteri randevuyu hâlâ taşıyabilir,
ama yeni saat en az şimdiden 24 saat sonra başlayan bir saat olabilir. Randevuya 47 saat kala müşteri artık hiç taşıyamaz.

## İptal siparişe dokunmaz {#cancelling-does-not-touch-the-order}

Müşterinin iptali saati açar, başka bir şey yapmaz. **WooCommerce siparişi olduğu gibi kalır ve hiçbir şey kendiliğinden iade
edilmez.** Müşteriye, onayda ve iptal e-postasında, iade için mağazayla iletişime geçmesi söylenir.

Sana eski ve yeni saati ya da iptali içeren bir e-posta (**Müşteri randevuyu değiştirdi**) gelir ve siparişe bir not düşülür.
Sipariş ödenmişse istediğinde iadeyi WooCommerce'te kendin yaparsın; tam iade randevuyu da kapatır
(bkz. [Kuponlar, vergiler ve faturalar](./coupons-taxes-invoices.md#refunds)). **Temzilo → Randevular**'da randevunun geçmişinde
*müşteri tarafından* yazar ve kullanılan değişiklik sayısına müşterinin taşımaları da dahildir.

## Siteniz bir vekil sunucunun arkasındaysa

Tahmin yürütmeyi ve kötüye kullanımı önlemek için Temzilo; yanlış anahtar ya da oturumla bir randevuyu açmaya yönelik başarısız denemeleri (bir ziyaretçi adresi için 10 dakikada 20), bağlantı isteklerini (sipariş başına saatte 3 ve bir ziyaretçi adresi için saatte 10) ve saat değiştirirken boş saatlerin yüklenmesini (bir ziyaretçi adresi için dakikada 60) sınırlar. Temzilo ziyaretçinin adresini sunucudan okur; iletilmiş (forwarded) başlıklara güvenmez.

Gerçek adresi sunucuya iletmeyen bir ters vekil ya da CDN arkasındaki sitede bütün ziyaretçiler tek adres gibi görünebilir. O zaman herhangi birinden gelen bir yığın istek, bu sınırları bir süre herkes için tüketebilir: pencere geçene kadar yeni başarısız denemeler, bağlantı istekleri ve saat sorguları reddedilir. Bunu görürsen barındırma sağlayıcından gerçek ziyaretçi adresini WordPress'e iletmesini iste.
