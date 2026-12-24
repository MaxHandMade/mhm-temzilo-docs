---
sidebar_position: 7
title: "Geliştiriciler için"
description: "Başka eklentilerin MHM Temzilo ile kullanabileceği kancalar, işlevler ve tarayıcı olayı."
---

# Geliştiriciler için

Bu sayfa eklenti geliştiricileri içindir. Mağaza sahibi olarak buna ihtiyacın yok.

1.6.0 sürümünden beri kodun Temzilo'ya şu noktalardan bağlanabilir:

- **Kendi takvimlerin:** bir randevuyu hangi takvimlerin karşılayabileceğini söyle (`mhmtemzilo_calendars`).
- **Haftalık saatler:** bir hizmetin açık saatlerini değiştir (`mhmtemzilo_weekly_hours`).
- **Tarih istisnaları:** tek tarihlere kapalı ya da ek açık zaman ekle (`mhmtemzilo_date_exceptions`).
- **Dolu zamanlar:** bir takvimin başka yerde ne zaman dolu olduğunu bildir (`mhmtemzilo_busy_times`).
- **Hatırlatma anı:** bir randevunun hatırlatma zamanı geldiğinde kendi işini çalıştır (`mhmtemzilo_reminder_due`).
- **Randevuları okuma:** tek bir randevuyu ya da bir listeyi al (`mhmtemzilo_get_appointment()`, `mhmtemzilo_get_appointments()`). Kişisel veri döndürürler ve kimin sorduğunu denetlemezler.
- **Tarayıcı olayı:** ödeme sayfasındaki boş saatleri yeniden yükle (`mhmtemzilo-refresh-times`).

İmzalar, kurallar ve örnekler için [GitHub'daki kanca başvurusuna](https://github.com/MaxHandMade/mhm-temzilo/blob/main/docs/hooks.md) bak (İngilizce). Diğer eylem ve filtreler de oradadır.
