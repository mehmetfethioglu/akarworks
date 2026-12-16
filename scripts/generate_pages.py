"""Generate static HTML entry pages, 404.html, sitemap.xml, llms.txt, and llms-full.txt."""

import html
import json
import os

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE_URL = "https://mehmetfethioglu.github.io/akarworks/"
EMAIL = "akarbilisimteknolojileri@gmail.com"
TODAY = "2026-12-13"

APPS = [
    {
        "slug": "zikirce",
        "name": "Zikirce: Zikir, Namaz, Kur'an",
        "title": "Zikirce — %100 Reklamsız Zikirmatik, Namaz, 3B Kıble & Kur'an",
        "desc": "İbadet ortasında reklam çıkmayan akıllı zikirmatik, Diyanet namaz vakitleri, Üç Aylar & Ramazan imsakiyesi, 3B kıble, Zikirce TV mukabele ve 40 eserlik Külliyat.",
        "category": "LifestyleApplication",
        "os": "Android, iOS",
        "version": "2.6.0",
        "icon": "assets/icons/zikirce.png",
        "android_live": True,
        "ios_live": True,
        "android_url": "https://play.google.com/store/apps/details?id=com.akarworks.zikirce",
        "ios_url": "https://apps.apple.com/tr/app/zikirce/id6816684666",
        "android_pkg": "com.akarworks.zikirce",
        "ios_id": "6816684666",
        "status_summary": "Google Play: Yayında (Üretim) | App Store: Yayında (v2.6.0)",
    },
    {
        "slug": "kasif",
        "name": "Kaşif: Okuma Yazma Öğren",
        "title": "Kaşif: Okuma Yazma Öğren — Seslerden Kelimelere Keşif",
        "desc": "Çocuklar için Türkçe ses, harf, hece ve kelime etkinlikleri, macera bölümleri, yardımcı karakterler, haftalık ligler ve veli gelişim raporları.",
        "category": "EducationalApplication",
        "os": "Android, iOS",
        "version": "1.4.2",
        "icon": "assets/icons/kasif.png",
        "android_live": True,
        "ios_live": True,
        "android_url": "https://play.google.com/store/apps/details?id=com.akarbilisimteknolojileri.kasif",
        "ios_url": "https://apps.apple.com/tr/app/id6817041997",
        "android_pkg": "com.akarbilisimteknolojileri.kasif",
        "ios_id": "6817041997",
        "status_summary": "Google Play: Yayında (Üretim) | App Store: Yayında (v1.4.2)",
    },
    {
        "slug": "hasibu",
        "name": "Hasibu: PDKS, Vardiya ve İK",
        "title": "Hasibu: PDKS, Vardiya ve İK — Yakında",
        "desc": "Çok şubeli personel devam takip (PDKS), QR/GPS & yüz terminali yoklama, vardiya, izin ve SQLCipher AES-256 şifreli dijital İK özlük yönetimi.",
        "category": "BusinessApplication",
        "os": "Android, iOS",
        "version": "1.0.20",
        "icon": "assets/icons/hasibu.png",
        "android_live": False,
        "ios_live": False,
        "android_pkg": "com.akarworks.hasibu",
        "ios_id": "6837657191",
        "status_summary": "Google Play: Kapalı Test (Yakında) | App Store: TestFlight AlfaHasibu (Yakında)",
    },
    {
        "slug": "cuhela",
        "name": "Cühela",
        "title": "Cühela — Türkçe ve Osmanlıca Kelime & Lügat Oyunu (Yakında)",
        "desc": "Türkçe ve Osmanlıca kelimelerin anlamlarını keşfedebileceğiniz eğitici kelime ve lügat oyunu.",
        "category": "GameApplication",
        "os": "Android, iOS",
        "version": "4.9.6",
        "icon": "assets/icons/cuhela.png",
        "android_live": False,
        "ios_live": False,
        "android_pkg": "com.akarworks.cuhela",
        "ios_id": "6840713877",
        "status_summary": "Google Play: Kapalı Test (Yakında) | App Store: TestFlight AlfaCuhela (Yakında)",
    },
    {
        "slug": "kilerce",
        "name": "Kilerce: Barkod, Dolap & Tarif",
        "title": "Kilerce: Barkod, Dolap & Tarif — Yakında",
        "desc": "Barkod & fiş OCR ile mutfak envanteri, Helal/E-kodu içerik analizi ve 7 bölgeden 100 geleneksel Türk ev yemeği tarifi.",
        "category": "LifestyleApplication",
        "os": "Android, iOS",
        "version": "3.6.0",
        "icon": "assets/icons/kilerce.png",
        "android_live": False,
        "ios_live": False,
        "android_pkg": "com.akarworks.organicscore",
        "ios_id": "6838241065",
        "status_summary": "Google Play: Kapalı Test (Yakında) | App Store: TestFlight AlfaKilerce (Yakında)",
    },
    {
        "slug": "tahrir",
        "name": "Tahrir: Akıllı PDF & E-Kitap",
        "title": "Tahrir: Akıllı PDF & E-Kitap — OCR, Lügat & Haşiye (Yakında)",
        "desc": "%100 çevrimdışı akıllı okuyucu: çift sütun PDF reflow, 300 DPI OCR + 34.795 köklü Zemberek düzeltme, Lügat, Kıraat ve Obsidian Haşiye.",
        "category": "EducationalApplication",
        "os": "Android, iOS",
        "version": "1.16.0",
        "icon": "assets/icons/tahrir.png",
        "android_live": False,
        "ios_live": False,
        "android_pkg": "com.akarworks.tahrir",
        "ios_id": "6838746102",
        "status_summary": "Google Play: Kapalı Test (Yakında) | App Store: TestFlight Beta (Yakında)",
    },
    {
        "slug": "cuedeck",
        "name": "CueDeck: Evrensel TV Kumanda",
        "title": "CueDeck: Evrensel TV Kumanda — Wake-on-LAN & Touchpad (Yakında)",
        "desc": "IR gerektirmeyen Wake-on-LAN TV açma ile Samsung, LG, Android TV, Philips, Hisense, Roku, Sony ve Arçelik/Vestel evrensel TV kumandası.",
        "category": "UtilitiesApplication",
        "os": "Android, iOS",
        "version": "2.3.0",
        "icon": "assets/icons/cuedeck.png",
        "android_live": False,
        "ios_live": False,
        "android_pkg": "com.akarworks.cuedeck",
        "ios_id": "6828038357",
        "status_summary": "Google Play: Kapalı Test (Yakında) | App Store: TestFlight AlfaCuedeck (Yakında)",
    },
    {
        "slug": "zamera",
        "name": "Zamera: Pro Kamera, RAW, Renk",
        "title": "Zamera: Pro Kamera, RAW, Renk — ΔE00 Sanat Modu (Yakında)",
        "desc": "24-yama ColorChecker + Rust çekirdeğiyle ΔE00 <= 1.0 TrueColor Sanat Modu, 14-bit RAW DSLR, 10-bit sinema video ve PNG sticker.",
        "category": "PhotoApplication",
        "os": "Android, iOS",
        "version": "0.1.5",
        "icon": "assets/icons/zamera.png",
        "android_live": False,
        "ios_live": False,
        "android_pkg": "com.akarworks.zamera",
        "ios_id": "6831500147",
        "status_summary": "Google Play: Dahili Test (Yakında) | App Store: TestFlight AlfaZamera (Yakında)",
    },
    {
        "slug": "sendio",
        "name": "Sendio: Çoklu Sosyal Yayın",
        "title": "Sendio: Çoklu Sosyal Yayın — Instagram, YouTube, TikTok & Facebook",
        "desc": "Google Drive standart paketleri, OAuth 2.0 + PKCE şifreli kasa, platform bazlı otomatik zamanlama ve 1 aylık reklamlı ücretsiz deneme.",
        "category": "ProductivityApplication",
        "os": "iOS, Android, Windows",
        "version": "1.0.0",
        "icon": "assets/icons/sendio.png",
        "android_live": False,
        "ios_live": False,
        "android_pkg": "com.akarworks.sendio",
        "ios_id": "",
        "status_summary": "App Store: Yayına Hazır (v1.0.0) | Google Play: Kapalı Test",
    },
]


def build_shell_html(*, initial_slug, title, desc, canonical, og_image, json_ld_obj, prefix, early_redirect_js, noscript_html):
    e = html.escape
    json_ld_str = json.dumps(json_ld_obj, ensure_ascii=False, indent=2)
    return f"""<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{e(title)}</title>
  <meta name="description" content="{e(desc)}">
  <link rel="canonical" href="{e(canonical)}">
  <link rel="alternate" hreflang="tr" href="{e(canonical)}">

  <meta property="og:title" content="{e(title)}">
  <meta property="og:description" content="{e(desc)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="{e(canonical)}">
  <meta property="og:image" content="{e(og_image)}">
  <meta property="og:locale" content="tr_TR">

  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="{e(title)}">
  <meta name="twitter:description" content="{e(desc)}">
  <meta name="twitter:image" content="{e(og_image)}">

  <link rel="icon" type="image/png" href="{e(prefix)}icon.png">
  <link rel="apple-touch-icon" href="{e(prefix)}icon.png">
  <link rel="stylesheet" href="{e(prefix)}assets/css/styles.css">

  <script>
    window.__INITIAL_APP__ = {json.dumps(initial_slug)};
{early_redirect_js}
  </script>

  <script type="application/ld+json">
{json_ld_str}
  </script>
</head>
<body>
  <div class="wrap">
    <header class="topbar">
      <a class="brand" href="{e(prefix)}" data-nav="home">
        <img src="{e(prefix)}assets/icons/akarworks-mark.png" alt="Akarworks Logo">
        <span>Akarworks<span class="brand-sub">Akar Bilişim Teknolojileri</span></span>
      </a>
      <span class="pill">{len(APPS)} Uygulama • 2 Yayında • {len(APPS) - 2} Test / Hazır</span>
    </header>

    <nav class="tabbar-wrap" aria-label="Uygulama Sekmeleri">
      <div id="hub-tabs" class="tabbar" role="tablist"></div>
    </nav>

    <main id="hub-content" aria-live="polite">
      <noscript>{noscript_html}</noscript>
    </main>

    <footer>
      <p>Akar Bilişim Teknolojileri (Akarworks) • <a href="mailto:{EMAIL}">{EMAIL}</a> | <a href="{e(prefix)}llms.txt">llms.txt</a> • <a href="{e(prefix)}robots.txt">robots.txt</a> • <a href="{e(prefix)}sitemap.xml">sitemap.xml</a></p>
    </footer>
  </div>

  <div id="hub-toast" class="toast" role="status" aria-live="polite"></div>
  <script src="{e(prefix)}assets/js/apps-data.js"></script>
  <script src="{e(prefix)}assets/js/hub-renderer.js"></script>
  <script src="{e(prefix)}assets/js/hub-router.js"></script>
</body>
</html>
"""


def write_root_index():
    early_js = """    (function () {
      var params = new URLSearchParams(window.location.search);
      if (params.get('go') === 'store' || params.get('redirect') === '1') {
        var target = (params.get('app') || 'zikirce').toLowerCase();
        var liveStores = {
          zikirce: {
            ios: 'https://apps.apple.com/tr/app/zikirce/id6816684666',
            android: 'https://play.google.com/store/apps/details?id=com.akarworks.zikirce'
          },
          kasif: {
            ios: 'https://apps.apple.com/tr/app/id6817041997',
            android: 'https://play.google.com/store/apps/details?id=com.akarbilisimteknolojileri.kasif'
          }
        };
        if (liveStores[target]) {
          var ua = navigator.userAgent || navigator.vendor || window.opera || '';
          var isIOS = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
          window.location.replace(isIOS ? liveStores[target].ios : liveStores[target].android);
        }
      }
    })();"""

    items = []
    noscript_links = []
    for idx, app in enumerate(APPS, start=1):
        items.append({
            "@type": "ListItem",
            "position": idx,
            "name": app["name"],
            "url": f"{SITE_URL}{app['slug']}/",
        })
        noscript_links.append(
            f'<li><a href="{app["slug"]}/">{html.escape(app["name"])}</a> — {html.escape(app["status_summary"])}</li>'
        )

    json_ld = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Organization",
                "name": "Akarworks (Akar Bilişim Teknolojileri)",
                "url": SITE_URL,
                "email": EMAIL,
            },
            {
                "@type": "ItemList",
                "name": "Akarworks Uygulamaları",
                "itemListElement": items,
            },
        ],
    }

    content = build_shell_html(
        initial_slug="home",
        title="Akarworks Uygulamaları — Akar Bilişim Teknolojileri",
        desc="Akar Bilişim Teknolojileri (Akarworks) Google Play ve App Store uygulamaları: Zikirce, Kaşif, Hasibu, Cühela, Kilerce, Tahrir, CueDeck ve Zamera.",
        canonical=SITE_URL,
        og_image=f"{SITE_URL}icon.png",
        json_ld_obj=json_ld,
        prefix="",
        early_redirect_js=early_js,
        noscript_html="<h1>Akarworks Uygulamaları</h1><ul>" + "".join(noscript_links) + "</ul>",
    )
    with open(os.path.join(ROOT_DIR, "index.html"), "w", encoding="utf-8") as f:
        f.write(content)


def write_app_pages():
    for app in APPS:
        slug = app["slug"]
        canonical = f"{SITE_URL}{slug}/"
        if app["android_live"] and app["ios_live"]:
            early_js = f"""    (function () {{
      var params = new URLSearchParams(window.location.search);
      if (params.get('go') === 'store' || params.get('redirect') === '1') {{
        var ua = navigator.userAgent || navigator.vendor || window.opera || '';
        var isIOS = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
        window.location.replace(isIOS ? {json.dumps(app["ios_url"])} : {json.dumps(app["android_url"])});
      }}
    }})();"""
        else:
            early_js = ""

        json_ld = {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": app["name"],
            "applicationCategory": app["category"],
            "operatingSystem": app["os"],
            "softwareVersion": app["version"],
            "url": canonical,
            "description": app["desc"],
            "publisher": {"@type": "Organization", "name": "Akarworks"},
        }
        if app["android_live"] or app["ios_live"]:
            json_ld["downloadUrl"] = [u for u in (app.get("android_url"), app.get("ios_url")) if u]

        noscript = f'<h1>{html.escape(app["name"])}</h1><p>{html.escape(app["desc"])}</p><p>{html.escape(app["status_summary"])}</p>'
        content = build_shell_html(
            initial_slug=slug,
            title=app["title"],
            desc=app["desc"],
            canonical=canonical,
            og_image=f"{SITE_URL}{app['icon']}",
            json_ld_obj=json_ld,
            prefix="../",
            early_redirect_js=early_js,
            noscript_html=noscript,
        )
        out_dir = os.path.join(ROOT_DIR, slug)
        os.makedirs(out_dir, exist_ok=True)
        with open(os.path.join(out_dir, "index.html"), "w", encoding="utf-8") as f:
            f.write(content)


def write_404():
    slugs_js = json.dumps([a["slug"] for a in APPS])
    content = f"""<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Akarworks Uygulama Merkezi — Yönlendiriliyor</title>
  <script>
    (function () {{
      var slugs = {slugs_js};
      var path = (window.location.pathname || '').toLowerCase();
      var base = '/akarworks/';
      for (var i = 0; i < slugs.length; i++) {{
        if (path.indexOf('/' + slugs[i]) !== -1) {{
          window.location.replace(base + slugs[i] + '/' + window.location.search);
          return;
        }}
      }}
      window.location.replace(base + window.location.search);
    }})();
  </script>
</head>
<body style="background:#ecf3f0;color:#1e2b27;font-family:sans-serif;text-align:center;padding-top:15%;margin:0;">
  <p>Akarworks Uygulama Merkezi'ne yönlendiriliyorsunuz... <a href="{SITE_URL}" style="color:#236b56;font-weight:700;">Ana Sayfaya Git</a></p>
</body>
</html>
"""
    with open(os.path.join(ROOT_DIR, "404.html"), "w", encoding="utf-8") as f:
        f.write(content)


def write_sendio_legal_pages():
    out_dir = os.path.join(ROOT_DIR, "sendio")
    os.makedirs(out_dir, exist_ok=True)
    common_head = """<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/png" href="../icon.png">
  <link rel="stylesheet" href="../assets/css/styles.css">
  <style>
    .legal-wrap { max-width: 860px; margin: 32px auto; padding: 0 20px 48px; }
    .legal-card { background: #ffffff; border: 1px solid #d5e2dd; border-radius: 16px; padding: 24px; margin-top: 16px; }
    .legal-card h2 { margin-top: 20px; color: #0f766e; font-size: 1.15rem; }
    .legal-nav { display: flex; gap: 10px; flex-wrap: wrap; margin: 12px 0 20px; }
  </style>
"""
    privacy_html = common_head + f"""  <title>Sendio Gizlilik Politikası — KVKK &amp; GDPR | Akarworks</title>
  <link rel="canonical" href="{SITE_URL}sendio/privacy.html">
</head>
<body>
  <main class="legal-wrap">
    <div class="legal-nav">
      <a class="btn btn-secondary btn-sm" href="./">← Sendio Sekmesine Dön</a>
      <a class="btn btn-secondary btn-sm" href="terms.html">Kullanım Koşulları</a>
      <a class="btn btn-secondary btn-sm" href="https://sendio-api.kilerce.workers.dev/legal/data-deletion" target="_blank" rel="noopener">Veri Silme Talebi</a>
    </div>
    <article class="legal-card">
      <h1>Sendio Gizlilik Politikası (KVKK &amp; GDPR)</h1>
      <p><strong>Son Güncelleme:</strong> 16 Aralık 2026 • <strong>Geliştirici:</strong> Akar Bilişim Teknolojileri (Akarworks) • <strong>İletişim:</strong> <a href="mailto:{EMAIL}">{EMAIL}</a></p>
      <h2>1. Sıfır Şifre İlkesi &amp; OAuth 2.0 + PKCE</h2>
      <p>Sendio (<code>com.akarworks.sendio</code>), kullanıcıların Instagram, Facebook, YouTube, TikTok, Google Drive, LinkedIn veya X şifrelerini asla istemez ve saklamaz. Tüm bağlantılar resmi platformların OAuth 2.0 + PKCE yetkilendirme akışlarıyla gerçekleştirilir.</p>
      <h2>2. Şifreli Erişim Anahtarları ve Medya İşleme</h2>
      <p>OAuth erişim ve yenileme anahtarları sunucuda AES-256-GCM algoritmasıyla şifrelenerek saklanır ve yalnızca kullanıcının açıkça başlattığı veya zamanladığı gönderileri hedef platformlara iletmek amacıyla kullanılır. Medya dosyaları kullanıcının kendi Google Drive <code>Sendio/</code> klasöründe kalır; zamanlanmış yayın anında imzalı geçici Cloudflare R2 nesnesine aktarılıp yayın sonrasında silinir.</p>
      <h2>3. Google API Services User Data Policy (Limited Use)</h2>
      <p>Sendio'nun Google Drive ve YouTube API'lerinden aldığı verilerin kullanımı ve başka bir uygulamaya aktarımı, Sınırlı Kullanım (Limited Use) gereksinimleri dahilinde Google API Hizmetleri Kullanıcı Veri Politikası'na tam uyum içinde yürütülür.</p>
      <h2>4. Reklamlar (AdMob) ve iOS ATT İzni</h2>
      <p>30 günlük ücretsiz reklamlı deneme katmanında mobil uygulamalarda her paylaşım öncesi 1 tam ekran geçiş reklamı gösterilebilir. iOS üzerinde Apple App Tracking Transparency (ATT) izni verilmediği sürece kişiselleştirilmiş reklam tanımlayıcısı (IDFA) kullanılmaz.</p>
      <h2>5. Veri Silme ve KVKK Madde 11 Hakları</h2>
      <p>Hesabınıza bağlı tüm OAuth anahtarlarını ve verileri uygulama içinden <strong>Hesaplar → Bağlantıyı Kes</strong> adımıyla veya <a href="https://sendio-api.kilerce.workers.dev/legal/data-deletion">Veri Silme</a> sayfasından anında silebilir, <a href="mailto:{EMAIL}">{EMAIL}</a> adresinden her zaman bilgi talep edebilirsiniz.</p>
      <hr/>
      <h2>Privacy Policy (English Summary)</h2>
      <p>Sendio uses official OAuth 2.0 + PKCE flows and never collects social account passwords. Tokens are encrypted with AES-256-GCM. Use and transfer of information received from Google APIs adhere to the Google API Services User Data Policy, including the Limited Use requirements. Free-tier ad-supported publishing respects iOS ATT consent. Users can revoke access and delete stored tokens anytime in-app or via the Data Deletion endpoint.</p>
    </article>
  </main>
</body>
</html>
"""
    terms_html = common_head + f"""  <title>Sendio Kullanım Koşulları &amp; Abonelik | Akarworks</title>
  <link rel="canonical" href="{SITE_URL}sendio/terms.html">
</head>
<body>
  <main class="legal-wrap">
    <div class="legal-nav">
      <a class="btn btn-secondary btn-sm" href="./">← Sendio Sekmesine Dön</a>
      <a class="btn btn-secondary btn-sm" href="privacy.html">Gizlilik Politikası</a>
    </div>
    <article class="legal-card">
      <h1>Sendio Kullanım Koşulları ve Abonelik Şartları</h1>
      <p><strong>Son Güncelleme:</strong> 16 Aralık 2026 • <strong>Geliştirici:</strong> Akar Bilişim Teknolojileri (Akarworks)</p>
      <h2>1. Hizmet Kapsamı ve Platform Kuralları</h2>
      <p>Sendio (<code>com.akarworks.sendio</code>), yetkili sosyal medya hesaplarınıza içerik planlama ve yayınlama aracı sunar. Kullanıcılar paylaştıkları video, görsel ve metinlerin telif haklarından ve ilgili sosyal ağ kurallarından (TikTok Müzik Kullanım Onayı dahil) sorumludur.</p>
      <h2>2. 1 Aylık Reklamlı Deneme ve Abonelik Paketleri</h2>
      <ul>
        <li><strong>Free (30 Günlük Reklamlı Deneme):</strong> 3 bağlı hesap ve aylık 30 planlı gönderi içerir; her paylaşım öncesi 1 tam ekran geçiş reklamı gösterilir.</li>
        <li><strong>Sendio Pro:</strong> Aylık veya 7 gün ücretsiz denemeli Yıllık abonelik ile 15 hesap, sınırsız gönderi, AI uyarlama ve reklamsız deneyim sunar.</li>
        <li><strong>Sendio Studio:</strong> Aylık veya 7 gün ücretsiz denemeli Yıllık abonelik ile 50 hesap, ekip onay akışı ve reklamsız deneyim sunar.</li>
      </ul>
      <h2>3. Otomatik Yenileme ve İptal (Apple App Store &amp; Google Play)</h2>
      <p>Abonelik ödemesi satın alma onayında App Store / Google Play hesabınıza yansıtılır. Mevcut dönem bitiminden en az 24 saat önce iptal edilmediği sürece abonelik otomatik olarak yenilenir. Aboneliklerinizi cihazınızın mağaza hesap ayarlarından istediğiniz zaman yönetebilir ve iptal edebilirsiniz.</p>
    </article>
  </main>
</body>
</html>
"""
    with open(os.path.join(out_dir, "privacy.html"), "w", encoding="utf-8") as f:
        f.write(privacy_html)
    with open(os.path.join(out_dir, "terms.html"), "w", encoding="utf-8") as f:
        f.write(terms_html)


def write_sitemap():
    urls = [f"  <url>\n    <loc>{SITE_URL}</loc>\n    <lastmod>{TODAY}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>"]
    for app in APPS:
        prio = "0.95" if app["android_live"] else "0.8"
        urls.append(f"  <url>\n    <loc>{SITE_URL}{app['slug']}/</loc>\n    <lastmod>{TODAY}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>{prio}</priority>\n  </url>")
    for legal_path in ("sendio/privacy.html", "sendio/terms.html"):
        urls.append(f"  <url>\n    <loc>{SITE_URL}{legal_path}</loc>\n    <lastmod>{TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>")
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "\n".join(urls) + "\n</urlset>\n"
    with open(os.path.join(ROOT_DIR, "sitemap.xml"), "w", encoding="utf-8") as f:
        f.write(xml)


def write_llms():
    lines = [
        "# Akarworks (Akar Bilişim Teknolojileri) — App Hub",
        "",
        f"> Official landing hub for all mobile applications by Akarworks / Akar Bilişim Teknolojileri ({EMAIL}).",
        "",
        "## Live on Google Play & Apple App Store",
        f"- [Zikirce: Zikir, Namaz, Kur'an]({SITE_URL}zikirce/): Ad-free offline Islamic worship companion (`com.akarworks.zikirce`, Apple ID `6816684666`).",
        f"- [Kaşif: Okuma Yazma Öğren]({SITE_URL}kasif/): Turkish literacy educational adventure game (`com.akarbilisimteknolojileri.kasif`, Apple ID `6817041997`).",
        "",
        "## In Testing / Coming Soon (Yakında)",
    ]
    for app in APPS:
        if not app["android_live"]:
            lines.append(f"- [{app['name']}]({SITE_URL}{app['slug']}/): {app['desc']} ({app['status_summary']})")
    lines.extend([
        "",
        "## Full Documentation",
        f"- [Hub Root]({SITE_URL})",
        f"- [Full AI Context]({SITE_URL}llms-full.txt)",
    ])
    with open(os.path.join(ROOT_DIR, "llms.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")

    full_lines = [
        "# Akarworks (Akar Bilişim Teknolojileri) — Complete App Directory",
        "",
        f"Developer Account: AkarWorks / Akar Bilişim Teknolojileri ({EMAIL})",
        f"Hub URL: {SITE_URL}",
        "",
    ]
    for app in APPS:
        full_lines.extend([
            f"## {app['name']} ({SITE_URL}{app['slug']}/)",
            f"- Status: {app['status_summary']}",
            f"- Android Package: `{app['android_pkg']}`" + (f" — {app['android_url']}" if app["android_live"] else ""),
            f"- Apple App ID: `{app['ios_id']}`" + (f" — {app['ios_url']}" if app["ios_live"] else ""),
            f"- Summary: {app['desc']}",
            "",
        ])
    with open(os.path.join(ROOT_DIR, "llms-full.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(full_lines))


if __name__ == "__main__":
    write_root_index()
    write_app_pages()
    write_sendio_legal_pages()
    write_404()
    write_sitemap()
    write_llms()
    print("Generated hub pages for", len(APPS), "apps.")
