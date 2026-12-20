(function () {
  if (!Array.isArray(window.AKARWORKS_APPS)) {
    window.AKARWORKS_APPS = [];
  }

  var email = (window.AKARWORKS_SITE && window.AKARWORKS_SITE.email) || 'akarbilisimteknolojileri@gmail.com';
  var hakimApp = {
    slug: 'hakim',
    shortName: 'HÂKİM',
    name: 'HÂKİM: Okul Yönetim Sistemi',
    subtitle: 'İlkokul ve Kurumlar İçin İş Takibi, Personel, Ders Programı, Devam Defteri ve Kurs Yönetimi',
    category: 'Eğitim • Okul Yönetimi (Windows)',
    icon: 'hakim.png',
    brandLogo: 'assets/images/hakim/logo-yatay.png',
    accent: '#1d4ed8',
    overallStatus: 'desktop',
    overallLabel: 'Windows Masaüstü',
    shortDesc: 'Okul yönetiminin günlük akışını tek ekranda toplayan Windows masaüstü sistemi: İşlem Merkezi, personel özlük, haftalık ders programı, aylık devam defteri (PDF) ve destek eğitim/İYEP kurs takibi.',
    about: 'HÂKİM (v0.4.15 R2), okul idarecilerinin günlük iş takibi, personel yönetimi, haftalık ders programı, aylık devam defteri ve destek eğitim/İYEP görevlendirmelerini tek merkezden yönetmesi için Akarworks tarafından geliştirilen Windows masaüstü Okul Yönetim Sistemidir. Ana sayfa panelinde faturalar, izinli ve raporlu personel, RAM randevuları, kadro dağılımı (Kadrolu, Sözleşmeli, Ücretli, PİKTES), kurs sayıları ve nöbet görünümünü anlık olarak sunar. Okul içi yerel sunucu-istemci yapısıyla çalışır, onaylı PDF çıktı üretir ve şifreli okul yedeği ile kurumsal veri güvenliğini korur.',
    badges: ['Windows x64 Masaüstü', 'v0.4.15 R2', 'Yerel Ağ & PDF Çıktı'],
    cta: {
      statusText: 'Windows x64 • v0.4.15 R2',
      primaryLabel: 'Kurulum & Demo Talebi',
      primaryHref: 'mailto:' + email + '?subject=' + encodeURIComponent('HÂKİM Okul Yönetim Sistemi — Kurulum ve Demo Talebi')
    },
    platforms: [
      {
        name: 'Windows Masaüstü (x64)',
        status: 'desktop',
        label: 'v0.4.15 R2 • Kurumsal',
        packageId: 'HÂKİM Sunucu & İstemci (Windows x64)',
        updatedAt: '20 Ara 2026'
      },
      {
        name: 'Kurulum & Yedekleme',
        status: 'desktop',
        label: 'Okul İçi Yerel Ağ',
        packageId: 'Şifreli Otomatik Yedek & PDF',
        updatedAt: 'Okullara Özel Kurulum'
      }
    ],
    features: [
      {
        title: 'Okul Ana Sayfası & Anlık Panel',
        desc: 'Faturalar, izinli/raporlu personel, RAM randevuları, Kadro Dağılımı (Kadrolu, Sözleşmeli, Ücretli, PİKTES), Kurs Sayıları (Destek Eğitim, İYEP, Belletmenlik), bugünkü nöbetçiler, derste uygun öğretmenler ve Dahili Telefon tek ekranda.'
      },
      {
        title: 'İşlem Merkezi & Görev Takibi',
        desc: 'Bekleyen okul işlerini, ek ders çizelgesi kontrollerini, nöbet çakışmalarını ve mutemet bildirimlerini Yaklaşan, Tümü, Atananlar ve Arşiv görünümleri ile adım adım ayrıntı kartlarından yönetin.'
      },
      {
        title: 'Personel Yönetimi & Özlük',
        desc: 'Aktif/arşiv filtreleme ve hızlı arama (Ctrl+K) ile personel listesi, sınıf/şube ve sabahçı-öğlenci devre takibi, izin/rapor ekleme, kurs, nöbet, ders programı ve maskeli T.C. kimlik görünümü.'
      },
      {
        title: 'Haftalık Ders Programı & Kotası',
        desc: 'Şube ve öğretmen görünümünde renkli haftalık ders çizelgesi ve otomatik haftalık ders kotası kontrolü (Türkçe, Matematik, Hayat Bilgisi, Serbest Etkinlikler, Beden Eğitimi, Görsel Sanatlar, Müzik).'
      },
      {
        title: 'Aylık Devam Defteri & PDF Onayı',
        desc: 'Tüm personelin aylık devam çizelgesini (G, ders saati, R rapor, MZ mazeret) otomatik hesaplayın; toplu düzenleme, kontrol uyarıları, tam ay görünümü ve defter onayı sonrası imzaya hazır PDF dışa aktarım alın.'
      },
      {
        title: 'Destek Eğitim & İYEP Görevlendirme',
        desc: 'Destek Eğitim Kursu, İYEP ve Belletmenlik görevlendirme kayıtlarını tarih aralıklarıyla takip edin, hızlıca yeni kayıt ekleyin ve puantaj akışıyla uyumlu yönetin.'
      }
    ],
    screenshots: {
      heading: 'Uygulama Ekranları (HÂKİM 0.4.15 R2)',
      note: 'Aynı Örnek İlkokul oturumunda alınmış gerçek HÂKİM uygulama ekranlarıdır. Personel ve okul kayıtları kurgusaldır.',
      items: [
        {
          num: '01',
          title: 'Ana Sayfa',
          caption: 'HÂKİM ana sayfasında okulun iş takibi, kadro dağılımı, kurs sayıları ve günlük nöbet/ders durumu.',
          src: 'assets/images/hakim/01-ana-sayfa.png'
        },
        {
          num: '02',
          title: 'İşlem Merkezi',
          caption: 'HÂKİM İşlem Merkezi’nde bekleyen okul işleri, hatırlatmalar ve seçili görevin ayrıntıları.',
          src: 'assets/images/hakim/02-islem-merkezi.png'
        },
        {
          num: '03',
          title: 'Personel',
          caption: 'HÂKİM personel ekranında 37 örnek personel listesi ve bir çalışanın görev, devre ve özlük bilgileri.',
          src: 'assets/images/hakim/03-personel.png'
        },
        {
          num: '04',
          title: 'Ders Programı',
          caption: 'HÂKİM ders programında 1-A şubesinin haftalık ders çizelgesi ve ders kotası özeti.',
          src: 'assets/images/hakim/04-ders-programi.png'
        },
        {
          num: '05',
          title: 'Devam Defteri',
          caption: 'HÂKİM devam defterinde örnek personelin otomatik hesaplanan aylık devam çizelgesi ve PDF onayı.',
          src: 'assets/images/hakim/05-devam-defteri.png'
        },
        {
          num: '06',
          title: 'Destek Eğitim',
          caption: 'HÂKİM destek eğitim ekranında görevlendirme kayıtları ve tarih aralığı yönetimi.',
          src: 'assets/images/hakim/06-destek-egitim.png'
        }
      ]
    },
    faq: [
      {
        q: 'HÂKİM hangi platformlarda çalışır?',
        a: 'HÂKİM, Windows x64 bilgisayarlar için geliştirilmiş kurumsal bir masaüstü okul yönetim sistemidir. Okul içi yerel ağda sunucu-istemci yapısıyla çalışarak birden fazla idareci bilgisayarından güvenli erişim sağlar.'
      },
      {
        q: 'Tanıtım ekranlarındaki okul ve personel bilgileri gerçek mi?',
        a: 'Hayır. Sayfadaki 6 ekran görüntüsü aynı Örnek İlkokul tanıtım oturumunda alınmış gerçek HÂKİM arayüzleridir; okul, personel ve görev kayıtlarının tamamı kurgusaldır.'
      },
      {
        q: 'Okulumuz için kurulum veya demo nasıl talep edebiliriz?',
        a: 'Kurulum, yerel ağ planlaması ve canlı tanıtım talepleriniz için sayfadaki "Kurulum & Demo Talebi" düğmesi üzerinden veya ' + email + ' adresinden bize ulaşabilirsiniz.'
      }
    ]
  };

  window.AKARWORKS_APPS.splice(3, 0, hakimApp);
})();
