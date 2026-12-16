window.AkarworksRenderer = (function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function appShareUrl(siteRoot, slug) {
    var origin = window.location.origin;
    if (origin && origin !== 'null' && origin.indexOf('http') === 0) {
      return origin + (slug === 'home' ? siteRoot : siteRoot + slug + '/');
    }
    var base = window.AKARWORKS_SITE.rootUrl;
    return slug === 'home' ? base : base + slug + '/';
  }

  function renderTabs(activeSlug, siteRoot) {
    var apps = window.AKARWORKS_APPS || [];
    var homeActive = activeSlug === 'home' ? ' is-active' : '';
    var html = '<button type="button" class="tab-btn' + homeActive + '" role="tab" aria-selected="' + (activeSlug === 'home') + '" data-nav="home">' +
      '<span>🏠 Ana Sayfa</span>' +
      '</button>';

    for (var i = 0; i < apps.length; i++) {
      var app = apps[i];
      var isActive = app.slug === activeSlug;
      var dotClass = app.overallStatus === 'live' ? 'is-live' : 'is-soon';
      html += '<button type="button" class="tab-btn' + (isActive ? ' is-active' : '') + '" role="tab" aria-selected="' + isActive + '" data-nav="' + esc(app.slug) + '">' +
        '<img class="tab-icon" src="' + esc(siteRoot + 'assets/icons/' + app.icon) + '" alt="">' +
        '<span>' + esc(app.shortName) + '</span>' +
        '<span class="status-dot ' + dotClass + '" title="' + esc(app.overallLabel) + '"></span>' +
        '</button>';
    }
    return html;
  }

  function renderShareBar(label, shareUrl, smartRedirectUrl) {
    var html = '<div class="share-bar">' +
      '<div class="share-url"><strong>' + esc(label) + '</strong><span>' + esc(shareUrl) + '</span></div>' +
      '<div class="share-actions">' +
      '<button type="button" class="btn btn-secondary btn-sm" data-share-url="' + esc(shareUrl) + '" data-share-title="' + esc(label) + '">Paylaş / Link Kopyala</button>';
    if (smartRedirectUrl) {
      html += '<button type="button" class="btn btn-secondary btn-sm" data-copy-url="' + esc(smartRedirectUrl) + '">Akıllı Mağaza Linki</button>';
    }
    html += '</div></div>';
    return html;
  }

  function renderLiveShowcase(liveApps, activeIdx, siteRoot, osInfo) {
    if (!liveApps.length) return '';
    var idx = Math.max(0, Math.min(activeIdx || 0, liveApps.length - 1));
    var app = liveApps[idx];
    var andCls = !osInfo.isIOS ? 'btn btn-primary btn-sm is-highlighted' : 'btn btn-secondary btn-sm';
    var iosCls = osInfo.isIOS ? 'btn btn-primary btn-sm is-highlighted' : 'btn btn-secondary btn-sm';
    var tabUrl = appShareUrl(siteRoot, app.slug);

    var iconsHtml = '<div class="live-icons-row" role="tablist" aria-label="Yayındaki Uygulamalar">';
    for (var i = 0; i < liveApps.length; i++) {
      var la = liveApps[i];
      var isSel = i === idx;
      iconsHtml += '<button type="button" class="live-icon-btn' + (isSel ? ' is-active' : '') + '" role="tab" aria-selected="' + isSel + '" data-live-idx="' + i + '">' +
        '<span class="live-icon-thumb"><img src="' + esc(siteRoot + 'assets/icons/' + la.icon) + '" alt="' + esc(la.shortName) + '"><span class="status-dot is-live"></span></span>' +
        '<span>' + esc(la.shortName) + '</span>' +
        '</button>';
    }
    iconsHtml += '</div>';

    var badgesHtml = '';
    for (var b = 0; b < app.badges.length; b++) {
      badgesHtml += '<span class="pill">' + esc(app.badges[b]) + '</span>';
    }

    var dotsHtml = '<div class="showcase-dots"><span>' + (idx + 1) + ' / ' + liveApps.length + '</span>';
    for (var d = 0; d < liveApps.length; d++) {
      dotsHtml += '<button type="button" class="dot-btn' + (d === idx ? ' is-active' : '') + '" data-live-idx="' + d + '" aria-label="' + esc(liveApps[d].shortName) + '"></button>';
    }
    dotsHtml += '</div>';

    return '<section class="live-showcase" tabindex="0" aria-label="Yayındaki Uygulamalar Vitrini">' +
      iconsHtml +
      '<div class="showcase-stage">' +
      '<button type="button" class="carousel-arrow" data-live-step="-1" aria-label="Önceki yayındaki uygulama">‹</button>' +
      '<article class="showcase-panel">' +
      '<div class="showcase-meta"><span class="pill pill-live">Google Play &amp; App Store</span><span class="pill">' + esc(app.category) + '</span></div>' +
      '<h1>' + esc(app.name) + '</h1>' +
      '<p class="showcase-sub">' + esc(app.subtitle) + '</p>' +
      '<p class="showcase-desc">' + esc(app.shortDesc) + '</p>' +
      '<div class="badges">' + badgesHtml + '</div>' +
      '<div class="cta-row">' +
      '<a class="' + andCls + '" href="' + esc(app.stores.android.url) + '" target="_blank" rel="noopener">Google Play</a>' +
      '<a class="' + iosCls + '" href="' + esc(app.stores.ios.url) + '" target="_blank" rel="noopener">App Store</a>' +
      '<button type="button" class="btn btn-secondary btn-sm" data-nav="' + esc(app.slug) + '">Detayları Gör</button>' +
      '<button type="button" class="btn btn-secondary btn-sm" data-share-url="' + esc(tabUrl) + '" data-share-title="' + esc(app.name) + '">Paylaş</button>' +
      '</div></article>' +
      '<button type="button" class="carousel-arrow" data-live-step="1" aria-label="Sonraki yayındaki uygulama">›</button>' +
      '</div>' + dotsHtml + '</section>';
  }

  function renderHome(siteRoot, activeFilter, liveIdx, osInfo) {
    var apps = window.AKARWORKS_APPS || [];
    var liveApps = [];
    var soonCount = 0;
    for (var i = 0; i < apps.length; i++) {
      if (apps[i].overallStatus === 'live') liveApps.push(apps[i]);
      else soonCount++;
    }
    var filtered = apps.filter(function (a) {
      if (activeFilter === 'live') return a.overallStatus === 'live';
      if (activeFilter === 'soon') return a.overallStatus !== 'live';
      return true;
    });

    var hubShareUrl = appShareUrl(siteRoot, 'home');
    var html = renderLiveShowcase(liveApps, liveIdx, siteRoot, osInfo || { isIOS: false });

    html += '<div class="hub-strip">' +
      '<div class="hub-strip-info"><strong>Akar Bilişim Teknolojileri • Tüm Uygulamalar</strong>' +
      '<span>Toplam ' + apps.length + ' uygulama (' + liveApps.length + ' yayında, ' + soonCount + ' test aşamasında / yakında)</span></div>' +
      '<div class="share-actions"><button type="button" class="btn btn-secondary btn-sm" data-share-url="' + esc(hubShareUrl) + '" data-share-title="Akarworks Uygulamaları">Hub Linkini Paylaş</button></div>' +
      '</div>';

    html += '<div class="filter-row" role="group" aria-label="Durum filtresi">' +
      '<button type="button" class="chip' + (activeFilter === 'all' ? ' is-active' : '') + '" data-filter="all">Tümü (' + apps.length + ')</button>' +
      '<button type="button" class="chip' + (activeFilter === 'live' ? ' is-active' : '') + '" data-filter="live">Yayında (' + liveApps.length + ')</button>' +
      '<button type="button" class="chip' + (activeFilter === 'soon' ? ' is-active' : '') + '" data-filter="soon">Test / Yakında (' + soonCount + ')</button>' +
      '</div>';

    html += '<section class="apps-grid" aria-label="Uygulama Kartları">';
    for (var j = 0; j < filtered.length; j++) {
      var app = filtered[j];
      var isLive = app.overallStatus === 'live';
      var andLive = app.stores.android.status === 'live';
      var iosLive = app.stores.ios.status === 'live';
      var tabUrl = appShareUrl(siteRoot, app.slug);

      html += '<article class="app-card">' +
        '<div><div class="app-card-head">' +
        '<img class="app-card-icon" src="' + esc(siteRoot + 'assets/icons/' + app.icon) + '" alt="' + esc(app.name) + '">' +
        '<div class="app-card-meta">' +
        '<div class="app-card-title-row"><h2 class="app-card-title">' + esc(app.name) + '</h2>' +
        '<span class="pill ' + (isLive ? 'pill-live' : 'pill-soon') + '">' + esc(app.overallLabel) + '</span></div>' +
        '<div class="app-card-cat">' + esc(app.category) + '</div>' +
        '</div></div><p class="app-card-desc" style="margin-top:12px;">' + esc(app.shortDesc) + '</p></div>' +
        '<div class="store-strip">' +
        '<div class="store-row"><span class="store-name">Google Play</span><span class="store-badge ' + (andLive ? 'is-live' : 'is-soon') + '">' + esc(app.stores.android.label) + '</span></div>' +
        '<div class="store-row"><span class="store-name">App Store / iOS</span><span class="store-badge ' + (iosLive ? 'is-live' : 'is-soon') + '">' + esc(app.stores.ios.label) + '</span></div>' +
        '</div><div class="card-actions">' +
        '<button type="button" class="btn btn-primary btn-sm" data-nav="' + esc(app.slug) + '">Sekmeyi Aç &amp; Detaylar</button>' +
        '<button type="button" class="btn btn-secondary btn-sm" data-share-url="' + esc(tabUrl) + '" data-share-title="' + esc(app.name) + '">Paylaş</button>' +
        '</div></article>';
    }
    html += '</section>';
    return html;
  }

  function renderAppDetail(app, siteRoot, osInfo) {
    var andStore = app.stores.android;
    var iosStore = app.stores.ios;
    var andLive = andStore.status === 'live';
    var iosLive = iosStore.status === 'live';
    var tabUrl = appShareUrl(siteRoot, app.slug);
    var smartUrl = (andLive || iosLive) ? (tabUrl + '?go=store') : null;
    var isLive = app.overallStatus === 'live';

    var ctaHtml = andLive
      ? '<a class="' + (!osInfo.isIOS ? 'btn btn-primary is-highlighted' : 'btn btn-secondary') + '" href="' + esc(andStore.url) + '" target="_blank" rel="noopener">Google Play\'den İndir (Android)</a>'
      : '<span class="btn btn-soon">Google Play: ' + esc(andStore.label) + '</span>';
    ctaHtml += iosLive
      ? '<a class="' + (osInfo.isIOS ? 'btn btn-primary is-highlighted' : 'btn btn-secondary') + '" href="' + esc(iosStore.url) + '" target="_blank" rel="noopener">App Store\'dan İndir (iOS)</a>'
      : '<span class="btn btn-soon">App Store: ' + esc(iosStore.label) + '</span>';
    if (!andLive || !iosLive) {
      ctaHtml += '<a class="btn btn-secondary" href="mailto:' + esc(window.AKARWORKS_SITE.email) + '?subject=' + encodeURIComponent(app.name + ' Test Katılım Talebi') + '">Test Kullanıcısı Başvurusu</a>';
    }

    var badgesHtml = '<span class="pill ' + (isLive ? 'pill-live' : 'pill-soon') + '">' + esc(app.overallLabel) + '</span>';
    for (var b = 0; b < app.badges.length; b++) {
      badgesHtml += '<span class="pill">' + esc(app.badges[b]) + '</span>';
    }

    var html = '<section class="hero">' +
      '<img class="hero-logo" src="' + esc(siteRoot + 'assets/icons/' + app.icon) + '" alt="' + esc(app.name) + '">' +
      '<h1>' + esc(app.name) + '</h1><p class="lead">' + esc(app.subtitle) + '</p>' +
      '<div class="badges">' + badgesHtml + '</div><div class="cta-row">' + ctaHtml + '</div>' +
      renderShareBar(app.shortName + ' Paylaşım & Yönlendirme Linki', tabUrl, smartUrl) + '</section>';

    html += '<section class="section"><h2>Uygulama Hakkında</h2><div class="summary-box"><p>' + esc(app.about) + '</p></div></section>';
    html += '<section class="section"><h2>Öne Çıkan Özellikler</h2><div class="grid">';
    for (var f = 0; f < app.features.length; f++) {
      html += '<article class="card"><h3>' + esc(app.features[f].title) + '</h3><p>' + esc(app.features[f].desc) + '</p></article>';
    }
    html += '</div></section>';

    html += '<section class="section"><h2>Platform &amp; Mağaza Durumu</h2><div class="table-wrap"><table>' +
      '<thead><tr><th>Platform</th><th>Durum</th><th>Paket / Bundle ID</th><th>Son Güncelleme / Not</th></tr></thead><tbody>' +
      '<tr><td>Google Play (Android)</td><td><span class="store-badge ' + (andLive ? 'is-live' : 'is-soon') + '">' + esc(andStore.label) + '</span></td><td><code>' + esc(andStore.packageId) + '</code></td><td>' + esc(andStore.updatedAt) + '</td></tr>' +
      '<tr><td>App Store Connect (iOS)</td><td><span class="store-badge ' + (iosLive ? 'is-live' : 'is-soon') + '">' + esc(iosStore.label) + '</span></td><td><code>' + esc(iosStore.packageId) + '</code>' + (iosStore.appleId ? ' (ID: <code>' + esc(iosStore.appleId) + '</code>)' : '') + '</td><td>' + esc(iosStore.updatedAt) + '</td></tr>' +
      '</tbody></table></div></section>';

    if (app.calendar && app.calendar.length) {
      html += '<section class="section"><h2>2026–2027 Üç Aylar ve Kandil Takvimi (Diyanet Uyumlu)</h2><div class="table-wrap"><table>' +
        '<thead><tr><th>Mübarek Gün / Dönem</th><th>Hicri Tarih</th><th>Miladi Tarih</th></tr></thead><tbody>';
      for (var c = 0; c < app.calendar.length; c++) {
        html += '<tr><td>' + esc(app.calendar[c].event) + '</td><td>' + esc(app.calendar[c].hijri) + '</td><td>' + esc(app.calendar[c].gregorian) + '</td></tr>';
      }
      html += '</tbody></table></div></section>';
    }

    if (app.legal) {
      var legalUrlBase = siteRoot + app.slug + '/';
      html += '<section class="section" id="gizlilik"><h2>Gizlilik Politikası &amp; Yasal Bilgilendirme</h2><div class="summary-box"><ul>';
      var sum = app.legal.summary || [];
      for (var l = 0; l < sum.length; l++) {
        html += '<li>' + esc(sum[l]) + '</li>';
      }
      html += '</ul><div class="cta-row" style="margin-top:12px;">' +
        '<a class="btn btn-primary btn-sm" href="' + esc(legalUrlBase + app.legal.privacyUrl) + '">Tam Gizlilik Politikası (KVKK / GDPR)</a>' +
        '<a class="btn btn-secondary btn-sm" href="' + esc(legalUrlBase + app.legal.termsUrl) + '">Kullanım Koşulları &amp; Abonelik</a>' +
        (app.legal.dataDeletionUrl ? '<a class="btn btn-secondary btn-sm" href="' + esc(app.legal.dataDeletionUrl) + '" target="_blank" rel="noopener">Veri Silme Talebi</a>' : '') +
        '</div></div></section>';
    }

    if (app.faq && app.faq.length) {
      html += '<section class="section"><h2>Sık Sorulan Sorular</h2>';
      for (var q = 0; q < app.faq.length; q++) {
        html += '<details' + (q === 0 ? ' open' : '') + '><summary>' + esc(app.faq[q].q) + '</summary><p>' + esc(app.faq[q].a) + '</p></details>';
      }
      html += '</section>';
    }
    return html;
  }

  return { renderTabs: renderTabs, renderHome: renderHome, renderAppDetail: renderAppDetail };
})();
