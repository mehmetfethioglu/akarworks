(function () {
  if (!Array.isArray(window.AKARWORKS_APPS)) {
    window.AKARWORKS_APPS = [];
  }

  var email = (window.AKARWORKS_SITE && window.AKARWORKS_SITE.email) || 'akarbilisimteknolojileri@gmail.com';
  var hakimApp = {
    slug: 'hakim',
    shortName: 'HÂKİM',
    name: 'HÂKİM: Okul Yönetim Sistemi',
    subtitle: 'İdare, öğretmenler ve rehberlik servisi için macOS & Windows masaüstü okul yönetim programı',
    category: 'Eğitim • Masaüstü Okul Yönetimi (macOS & Windows)',
    icon: 'hakim.png',
    brandLogo: 'assets/images/hakim/logo-yatay.png',
    accent: '#1d4ed8',
    overallStatus: 'desktop',
    overallLabel: 'macOS & Windows',
    shortDesc: 'İdare, öğretmen ve rehberlik servisinin günlük işlerini tek masaüstü programında toplar: personel, ders programı, nöbet, devam, puantaj, rehberlik/BEP, okul öncesi ve Pardus/Windows akıllı tahta kilidi.',
    about: 'HÂKİM, okul idaresinin, öğretmenlerin ve rehberlik servisinin günlük işlerini tek bir masaüstü programında toplayan, macOS ve Windows destekli kurumsal Okul Yönetim Sistemidir. Bir öğretmenin ders programını nöbet, devam veya puantaj için yeniden yazmak yerine aynı ortak kayıtları kullanır; müdür, müdür yardımcısı, öğretmen ve rehberlik hesaplarına görev ve yetkisine uygun ekranlar sunar. Okul içi yerel ağda çalışır, şifreli yedekleme sağlar ve Pardus (ETAP) ile Windows akıllı tahtalarda çalışan kilit sistemi desteği sunar.',
    badges: ['Masaüstü Programı', 'macOS & Windows', 'Pardus & Windows Akıllı Tahta Kilidi', 'v0.4.15 R2'],
    cta: {
      statusText: 'macOS & Windows Masaüstü • v0.4.15 R2',
      primaryLabel: 'Kurulum & Demo Talebi',
      primaryHref: 'mailto:' + email + '?subject=' + encodeURIComponent('HÂKİM Okul Yönetim Sistemi — Kurulum ve Demo Talebi')
    },
    platforms: [
      { name: 'Masaüstü Uygulama', status: 'desktop', label: 'macOS & Windows (v0.4.15 R2)', packageId: 'macOS & Windows Masaüstü Programı', updatedAt: 'Okul İçi Yerel Ağ' },
      { name: 'Akıllı Tahta Kilit Sistemi', status: 'soon', label: 'Pilot • Pardus & Windows', packageId: 'Pardus (ETAP) & Windows Akıllı Tahtalar', updatedAt: 'Kilit Ekranı, EBA Karekod & Zil' },
      { name: 'Güvenlik & Dağıtım', status: 'desktop', label: 'Kurumsal Kurulum', packageId: 'Rol Bazlı Yetki, Şifreli Yedek & PDF', updatedAt: '20 Ara 2026' }
    ],
    features: [
      { title: 'Personel, Ders Programı & Puantaj', desc: 'Personel kayıtları, PDF’den aktarımlı haftalık ders programı, çakışma kontrollü nöbet planı, onaylı PDF devam defteri, izin/rapor, Destek Eğitim/İYEP/belletmenlik, ek ders puantajı ve sürekli görev yolluğu aynı kayıtlardan yönetilir.' },
      { title: 'Kurum İşlemleri, Evraklar & Dahili Telefon', desc: 'Bina, kat, şube ve nöbet yeri tanımları; tek tıklamayla öğretmen ve idare evrakları (zümre, veli toplantısı, kurul tutanakları, risk/tahliye planları); faturalar, Okul Aile Birliği, İşlem Merkezi ve okul ağı içi sesli Dahili Telefon.' },
      { title: 'Rehberlik Servisi, BEP & RAM Takibi', desc: 'Yetki kontrollü öğrenci dosyaları ve görüşme notları, e-Okul PDF’den özel eğitim listesi aktarımı, BEP planlama ve izleme, otomatik sınıf/okul risk haritaları, onay akışlı RAM takibi ve RİBA anket sonuç çizelgeleri.' },
      { title: 'Evrak, Etkinlik Havuzu & Okul Arşivi', desc: 'Sınıf ve derse göre aranabilir Etkinlik Havuzu ile PDF çıktı; Excel’den aktarılan eski okul arşivi kayıtlarında hızlı arama, EBYS’ye kopyalanabilir belge metni ve öğrenciye özgü BEP belgelerine tek yerden erişim.' },
      { title: 'Okul Öncesi Kayıt & Sınıf Dağıtımı', desc: 'Tekil veya Excel’den toplu öğrenci kaydı, şube/öğretmen/devre bazlı taslak sınıf dağıtımı, kayıt belgeleri ile sözleşmeler ve e-Okul girişinde kullanılmak üzere kesinleştirilmiş Excel yerleştirme listesi.' },
      { title: 'Pardus & Windows Akıllı Tahta Kilidi (Pilot)', desc: 'Pardus ETAP ve Windows akıllı tahtaları şube ve çift devre yapısına göre yönetir; kilit ekranı, EBA karekoduyla öğretmen oturumuna dönüş, ders/zil bilgisi ve okul duyurularını tek merkezde birleştirir.' },
      { title: 'Yetki, Şifreli Yedekleme & Güncelleme', desc: 'Müdür, müdür yardımcısı, öğretmen ve rehberlik için görev bazlı erişim; ilk kurulum ve yıl geçişi rehberi; zil, bildirim ve açık/koyu tema seçenekleri; yetkili bilgisayarlarda şifreli yedekleme ve Güncelleme Merkezi.' }
    ],
    screenshots: {
      heading: 'Uygulama Ekranları (HÂKİM 0.4.15 R2)',
      note: 'Aynı Örnek İlkokul oturumunda alınmış gerçek HÂKİM uygulama ekranlarıdır. Personel ve okul kayıtları kurgusaldır.',
      items: [
        { num: '01', title: 'Ana Sayfa', caption: 'HÂKİM ana sayfasında okulun iş takibi, kadro dağılımı, kurs sayıları ve günlük nöbet/ders durumu.', src: 'assets/images/hakim/01-ana-sayfa.png' },
        { num: '02', title: 'İşlem Merkezi', caption: 'HÂKİM İşlem Merkezi’nde bekleyen okul işleri, hatırlatmalar ve seçili görevin ayrıntıları.', src: 'assets/images/hakim/02-islem-merkezi.png' },
        { num: '03', title: 'Personel', caption: 'HÂKİM personel ekranında 37 örnek personel listesi ve bir çalışanın görev, devre ve özlük bilgileri.', src: 'assets/images/hakim/03-personel.png' },
        { num: '04', title: 'Ders Programı', caption: 'HÂKİM ders programında 1-A şubesinin haftalık ders çizelgesi ve ders kotası özeti.', src: 'assets/images/hakim/04-ders-programi.png' },
        { num: '05', title: 'Devam Defteri', caption: 'HÂKİM devam defterinde örnek personelin otomatik hesaplanan aylık devam çizelgesi ve PDF onayı.', src: 'assets/images/hakim/05-devam-defteri.png' },
        { num: '06', title: 'Destek Eğitim', caption: 'HÂKİM destek eğitim ekranında görevlendirme kayıtları ve tarih aralığı yönetimi.', src: 'assets/images/hakim/06-destek-egitim.png' }
      ]
    },
    faq: [
      {
        q: 'HÂKİM hangi platformları destekler?',
        a: 'HÂKİM, hem macOS hem de Windows bilgisayarlarda çalışan bir masaüstü programıdır. Akıllı tahta kilit sistemi ise Pardus (ETAP) ve Windows akıllı tahtalarda çalışacak şekilde geliştirilmektedir.'
      },
      {
        q: 'Tanıtım ekranlarındaki okul ve personel bilgileri gerçek mi?',
        a: 'Hayır. Sayfadaki 6 ekran görüntüsü aynı Örnek İlkokul tanıtım oturumunda alınmış gerçek HÂKİM 0.4.15 R2 arayüzleridir; okul, personel ve görev kayıtlarının tamamı kurgusaldır.'
      },
      {
        q: 'Okulumuz için kurulum veya demo nasıl talep edebiliriz?',
        a: 'Kurulum, yerel ağ planlaması ve canlı tanıtım talepleriniz için "Kurulum & Demo Talebi" düğmesi üzerinden veya ' + email + ' adresinden bize ulaşabilirsiniz.'
      }
    ]
  };

  window.AKARWORKS_APPS.splice(3, 0, hakimApp);
})();
