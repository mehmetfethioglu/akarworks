"""Static legal page builders for Akarworks GitHub Pages."""

import os


def write_sendio_legal_pages(root_dir: str, site_url: str, email: str) -> None:
    out_dir = os.path.join(root_dir, "sendio")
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
  <link rel="canonical" href="{site_url}sendio/privacy.html">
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
      <p><strong>Son Güncelleme:</strong> 16 Aralık 2026 • <strong>Geliştirici:</strong> Akar Bilişim Teknolojileri (Akarworks) • <strong>İletişim:</strong> <a href="mailto:{email}">{email}</a></p>
      <h2>1. Sıfır Şifre İlkesi &amp; OAuth 2.0 + PKCE</h2>
      <p>Sendio (<code>com.akarworks.sendio</code>), kullanıcıların Instagram, Facebook, YouTube, TikTok, Google Drive, LinkedIn veya X şifrelerini asla istemez ve saklamaz. Tüm bağlantılar resmi platformların OAuth 2.0 + PKCE yetkilendirme akışlarıyla gerçekleştirilir.</p>
      <h2>2. Şifreli Erişim Anahtarları ve Medya İşleme</h2>
      <p>OAuth erişim ve yenileme anahtarları sunucuda AES-256-GCM algoritmasıyla şifrelenerek saklanır ve yalnızca kullanıcının açıkça başlattığı veya zamanladığı gönderileri hedef platformlara iletmek amacıyla kullanılır. Medya dosyaları kullanıcının kendi Google Drive <code>Sendio/</code> klasöründe kalır; zamanlanmış yayın anında imzalı geçici Cloudflare R2 nesnesine aktarılıp yayın sonrasında silinir.</p>
      <h2>3. Google API Services User Data Policy (Limited Use)</h2>
      <p>Sendio'nun Google Drive ve YouTube API'lerinden aldığı verilerin kullanımı ve başka bir uygulamaya aktarımı, Sınırlı Kullanım (Limited Use) gereksinimleri dahilinde Google API Hizmetleri Kullanıcı Veri Politikası'na tam uyum içinde yürütülür.</p>
      <h2>4. Reklamlar (AdMob) ve iOS ATT İzni</h2>
      <p>30 günlük ücretsiz reklamlı deneme katmanında mobil uygulamalarda her paylaşım öncesi 1 tam ekran geçiş reklamı gösterilebilir. iOS üzerinde Apple App Tracking Transparency (ATT) izni verilmediği sürece kişiselleştirilmiş reklam tanımlayıcısı (IDFA) kullanılmaz.</p>
      <h2>5. Veri Silme ve KVKK Madde 11 Hakları</h2>
      <p>Hesabınıza bağlı tüm OAuth anahtarlarını ve verileri uygulama içinden <strong>Hesaplar → Bağlantıyı Kes</strong> adımıyla veya <a href="https://sendio-api.kilerce.workers.dev/legal/data-deletion">Veri Silme</a> sayfasından anında silebilir, <a href="mailto:{email}">{email}</a> adresinden her zaman bilgi talep edebilirsiniz.</p>
      <hr/>
      <h2>Privacy Policy (English Summary)</h2>
      <p>Sendio uses official OAuth 2.0 + PKCE flows and never collects social account passwords. Tokens are encrypted with AES-256-GCM. Use and transfer of information received from Google APIs adhere to the Google API Services User Data Policy, including the Limited Use requirements. Free-tier ad-supported publishing respects iOS ATT consent. Users can revoke access and delete stored tokens anytime in-app or via the Data Deletion endpoint.</p>
    </article>
  </main>
</body>
</html>
"""
    terms_html = common_head + f"""  <title>Sendio Kullanım Koşulları &amp; Abonelik | Akarworks</title>
  <link rel="canonical" href="{site_url}sendio/terms.html">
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
        <li><strong>Sendio Pro:</strong> Aylık veya 7 gün ücretsiz denemeli Yıllık abonelik ile 15 hesap, sınırsız gönderi, X desteği ve reklamsız deneyim sunar.</li>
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
